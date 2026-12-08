# Host boundary

Socrates defines discovery and the published `spec/` contract. Its hosts implement interaction, persistence, and execution handoff.

| Host | Working state | Interface |
| --- | --- | --- |
| Filesystem skill (Claude, Codex, etc.) | `.socrates/<session>/` in the target project | Markdown and native user questions |
| Studio | Existing discovery/session store | Native Pi tools, approval and decision panels |

A Studio adapter must **not** copy session state into `.socrates/` merely to satisfy a path convention. Both hosts must produce the same readable `spec/` artifacts, with equivalent interpretation of requirements and decisions.

Migration starts with the common contract and an export/reconciliation path. The current [dotfiles skill](https://github.com/lanej/dotfiles/tree/main/ai/skills/socrates) and [Studio implementation](https://github.com/lanej/studio/tree/main/socrates) remain authoritative for their live sessions until integration is tested. Do not rewrite or silently migrate approved session history.
