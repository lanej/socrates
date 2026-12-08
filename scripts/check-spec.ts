#!/usr/bin/env bun
/** Validate mechanical specification integrity; never score prose or template volume. */

import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { basename, dirname, join, resolve } from "node:path";

const LINK = /(?<!!)\[[^\]]+\]\(([^)\s]+)(?:\s+"[^"]*")?\)/g;
const RECORD = /^#{1,6}\s+([RDA]\d+)\s+[-—]\s+\S+/gm;
const FENCE = /^\s*(\x60{3,}|~{3,})/;

function withoutFences(content: string): string {
  let active: string | undefined;
  return content
    .split(/\r?\n/)
    .map((line) => {
      const marker = FENCE.exec(line)?.[1];
      if (marker) {
        if (active === undefined) active = marker[0];
        else if (active === marker[0]) active = undefined;
        return "";
      }
      return active === undefined ? line : "";
    })
    .join("\n");
}

function markdownFiles(directory: string): string[] {
  return readdirSync(directory, { withFileTypes: true })
    .flatMap((entry) => {
      const path = join(directory, entry.name);
      if (entry.isDirectory()) return markdownFiles(path);
      return entry.isFile() && entry.name.endsWith(".md") ? [path] : [];
    })
    .sort();
}

export function checkSpec(path: string): string[] {
  const spec = resolve(path);
  if (!existsSync(spec) || !statSync(spec).isDirectory()) {
    return [spec + ": specification directory not found"];
  }

  const files = markdownFiles(spec);
  if (files.length === 0) return [spec + ": no Markdown specification files"];

  const problems: string[] = [];
  const identifiers = new Map<string, string>();
  for (const file of files) {
    const content = withoutFences(readFileSync(file, "utf8"));
    for (const match of content.matchAll(RECORD)) {
      const id = match[1]!;
      const previous = identifiers.get(id);
      if (previous) problems.push(file + ": duplicate " + id + " (already in " + previous + ")");
      else identifiers.set(id, file);
    }
    for (const match of content.matchAll(LINK)) {
      const destination = match[1]!;
      if (/^(https?:\/\/|mailto:|#)/.test(destination)) continue;
      const targetPath = decodeURIComponent(destination.split("#")[0]!);
      if (!targetPath) continue;
      if (!existsSync(resolve(dirname(file), targetPath))) {
        problems.push(file + ": broken link " + destination);
      }
    }
  }
  return problems;
}

if (import.meta.main) {
  const root = resolve(process.argv[2] ?? ".");
  const spec = basename(root) === "spec" ? root : join(root, "spec");
  const problems = checkSpec(spec);
  if (problems.length) {
    for (const problem of problems) console.error(problem);
    process.exitCode = 1;
  } else {
    console.log("Valid specification: " + spec);
  }
}
