#!/usr/bin/env python3
"""Check mechanical integrity of a published spec; never grade prose volume."""

from __future__ import annotations

import re
import sys
from pathlib import Path
from urllib.parse import unquote

LINK = re.compile(r"(?<!!)\[[^\]]+\]\(([^)\s]+)(?:\s+\"[^\"]*\")?\)")
RECORD = re.compile(r"^#\s+([RDA]\d+)\s+[-—]\s+\S+", re.MULTILINE)


def non_code_lines(content: str) -> str:
    """Exclude fenced examples from link/record validation."""
    inside: str | None = None
    output = []
    for line in content.splitlines():
        fence = re.match(r"^\s*(`{3,}|~{3,})", line)
        if fence:
            token = fence.group(1)
            if inside is None:
                inside = token[0]
            elif inside == token[0]:
                inside = None
            output.append("")
        else:
            output.append("" if inside else line)
    return "\n".join(output)


def check_spec(spec: Path) -> list[str]:
    if not spec.is_dir():
        return [f"{spec}: specification directory not found"]
    files = sorted(spec.rglob("*.md"))
    if not files:
        return [f"{spec}: no Markdown specification files"]

    problems: list[str] = []
    identifiers: dict[str, Path] = {}
    for file in files:
        content = non_code_lines(file.read_text(encoding="utf-8"))
        for match in RECORD.finditer(content):
            record = match.group(1)
            if record in identifiers:
                problems.append(f"{file}: duplicate {record} (already in {identifiers[record]})")
            else:
                identifiers[record] = file
        for match in LINK.finditer(content):
            dest = match.group(1)
            if dest.startswith(("https://", "http://", "mailto:", "#")):
                continue
            target_path = unquote(dest.split("#", 1)[0])
            if not target_path:
                continue
            target = (file.parent / target_path).resolve()
            if not target.exists():
                problems.append(f"{file}: broken link {dest}")
    return problems


def main(argv: list[str]) -> int:
    root = Path(argv[1]) if len(argv) > 1 else Path.cwd()
    spec = root / "spec" if (root / "spec").is_dir() else root
    problems = check_spec(spec)
    for problem in problems:
        print(problem, file=sys.stderr)
    if problems:
        return 1
    print(f"Valid specification: {spec}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main(sys.argv))
