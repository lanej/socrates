import { expect, test } from "bun:test";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { checkSpec } from "../scripts/check-spec.ts";

const project = fileURLToPath(new URL("..", import.meta.url));

function withFixture(files: Record<string, string>, verify: (dir: string) => void): void {
  const dir = mkdtempSync(join(tmpdir(), "socrates-spec-"));
  try {
    for (const [path, content] of Object.entries(files)) {
      const fullPath = join(dir, path);
      mkdirSync(dirname(fullPath), { recursive: true });
      writeFileSync(fullPath, content);
    }
    verify(dir);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

test("validates the parcel-risk example", () => {
  expect(checkSpec(join(project, "examples/parcel-risk/spec"))).toEqual([]);
});

test("validates Socrates' own specification", () => {
  expect(checkSpec(join(project, "spec"))).toEqual([]);
});

test("accepts a single-file specification without mandatory sections", () => {
  withFixture({ "README.md": "# No change required\nCurrent behavior is sufficient.\n" }, (dir) => {
    expect(checkSpec(dir)).toEqual([]);
  });
});

test("reports broken local links", () => {
  withFixture({ "feature.md": "# Feature\n[requirement](R1-missing.md)\n" }, (dir) => {
    expect(checkSpec(dir).join(" ")).toContain("broken link");
  });
});

test("reports duplicate record identifiers", () => {
  withFixture({ "one.md": "# R1 - First\n", "two.md": "# R1 - Second\n" }, (dir) => {
    expect(checkSpec(dir).join(" ")).toContain("duplicate R1");
  });
});

test("also checks record IDs in nested headings", () => {
  withFixture({ "one.md": "# First\n## D1 - One\n", "two.md": "# Second\n### D1 - Two\n" }, (dir) => {
    expect(checkSpec(dir).join(" ")).toContain("duplicate D1");
  });
});

test("rejects a repository without a spec directory", () => {
  withFixture({ "README.md": "# Project\n" }, (dir) => {
    expect(checkSpec(join(dir, "spec")).join(" ")).toContain("not found");
  });
});

test("ignores links and identifiers inside fenced examples", () => {
  withFixture({ "feature.md": "# Feature\n" + "\x60\x60\x60md\n[example](missing.md)\n## R1 - Example\n\x60\x60\x60\n" }, (dir) => {
    expect(checkSpec(dir)).toEqual([]);
  });
});

test("ignores external links", () => {
  withFixture({ "feature.md": "# Feature\n[reference](https://example.com/spec)\n" }, (dir) => {
    expect(checkSpec(dir)).toEqual([]);
  });
});

for (const marker of ["`", "~"]) {
  test(`keeps shorter and non-closing ${marker} fences inside examples`, () => {
    const content = [marker.repeat(4) + "md", marker.repeat(3),
      "[example](missing.md)", marker.repeat(4) + "text",
      "## R1 - Example", marker.repeat(5), "## R1 - Actual",
      "[real](absent.md)"].join("\n");
    withFixture({ "README.md": content }, (dir) => {
      expect(checkSpec(dir)).toEqual([join(dir, "README.md") + ": broken link absent.md"]);
    });
  });
}

test("reports malformed URL escapes and continues checking links", () => {
  withFixture({ "README.md": "[bad](bad%ZZ.md)\n[missing](absent.md)" }, (dir) => {
    expect(checkSpec(dir)).toEqual([
      join(dir, "README.md") + ": invalid link encoding bad%ZZ.md",
      join(dir, "README.md") + ": broken link absent.md",
    ]);
  });
});
