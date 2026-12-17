# Native OpenSpec integration

Socrates uses the installed OpenSpec CLI and its public [agent contract](https://github.com/Fission-AI/OpenSpec/blob/v2.4.1/docs/agent-contract.md). The conformance tests pin OpenSpec **2.4.1**. A standalone Socrates executable requires a compatible `openspec` on PATH for validation; the offline skill guide does not.

There is no additional specification schema, parser, generated metadata file, snapshot version or custom plan format. A plain OpenSpec project is valid input. Hosts should consume the native CLI JSON and native artifacts rather than defining their own document contracts.

## Tooling

| Intent | Native command (from the selected project) |
| --- | --- |
| List capabilities | `openspec list --specs --json` |
| List changes and progress | `openspec list --json` |
| Read a capability | `openspec show <capability> --type spec --json` |
| Read a change and proposed deltas | `openspec show <change> --type change --json` |
| Inspect planning artifacts | `openspec status --change <change> --json` |
| Get current tasks and progress | `openspec instructions apply --change <change> --json` |
| Validate | `openspec validate <id> --type change --strict --json --no-interactive` (or `--type spec`) |

Follow native root and store selection. Respect the selected root rather than discovering or mutating unrelated directories. The host may choose the repository working directory or explicitly select a store using the native flag.

`socrates check --change <id> --format json` (or `--spec <capability>`) invokes strict, non-interactive native validation. Optional `--store <id>` selects an existing OpenSpec store. It passes native stdout, stderr and exit status through unchanged; command-line or spawn failures use stderr and exit 2. It does not read old Socrates file pairs. Agents can call OpenSpec directly; the wrapper is for convenience.

Use `socrates skill` and `socrates skill --topic authoring|validation|interrogation|research|hosts` for offline guidance. Use native `openspec instructions` and the project schema for artifact templates.

## Validation boundaries

Native validation is authoritative for document structure. Socrates supplements it through inquiry and semantic critique: whether scenarios can falsify the requirements, whether scope and units are meaningful, whether evidence supports the choices, whether tasks could realize the requirements, and whether verification could detect incorrect implementation. Do not claim these qualities from keyword checks.

The host owns any execution approval and progress UI. Planning status is not verification, task completion is not approval, and structural acceptance is not semantic approval.

## Compatibility tests

The included fixture is a vanilla OpenSpec project. CI verifies it with the pinned CLI, checks that an invalid delta is rejected, confirms native task progress, and archives a simulated completed change in a temporary copy using **only OpenSpec**. The resulting canonical requirements and archived reasoning must remain usable without Socrates. No test mutates the fixture or authorizes execution.

Host migration is separate: preserve already-approved sessions in their existing host stores and adopt OpenSpec only on an explicit migration or new session. Do not implicitly convert accepted requirements or reapprove an existing plan.
