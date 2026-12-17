# Socrates

**Start with the problem, not a solution.**

Socrates is a host-independent method for understanding a problem, defining an observable resolution, and choosing an intervention. It investigates causes and evidence, challenges assumptions, and resolves consequential decisions. A valid result may be a new capability, an existing solution, further investigation, or **no change at all**.

Socrates builds on [OpenSpec](https://openspec.dev/) instead of inventing a specification format. OpenSpec owns artifacts, validation and the change lifecycle. Socrates owns the quality of the inquiry that produces those artifacts. Hosts own private state, presentation, approval and execution.

## Inquiry

**One entry point: `/socrates`.**

Problem → Meaning of success → Approach.

Establish what is wrong, for whom, and why. Define an observable resolution without presuming a mechanism. Compare interventions, including doing nothing. Revisit conclusions when evidence contradicts them. Socrates permits isolated, disposable research writes to investigate hypotheses; these are not product changes.

An answer, draft or completed model turn is not an endpoint. Advance the next consequential question until a justified conclusion, unanswered question, explicit pause or genuine blocker. Execution requires separate authorization.

Read the [skill](SKILL.md), [interrogation method](references/interrogation.md), [research contract](references/research.md) and [publication contract](references/specification.md).

## Artifacts

```text
openspec/
├── config.yaml
├── specs/<capability>/spec.md      # Current behavior
└── changes/
    ├── <change>/
    │   ├── .openspec.yaml
    │   ├── proposal.md
    │   ├── specs/<capability>/spec.md
    │   ├── design.md
    │   └── tasks.md
    └── archive/
```

Use the native OpenSpec schema; omit unneeded artifacts under its conventions. Requirements use falsifiable scenarios. Design decisions retain consequential rationale and assumptions. Tasks use native checkboxes. No parallel specification, custom plan, mandatory Socrates metadata or shadow progress file.

Host-private state (e.g. ignored `.socrates/` or Studio's store) remains separate. No-change outcomes do not require a fictitious OpenSpec change. Projects with an existing non-OpenSpec canonical system keep that system.

See the [illustrative inquiry](examples/parcel-risk/interrogation.md), [native change](examples/parcel-risk/openspec/changes/add-risk-webhooks/proposal.md), and [Socrates capability spec](openspec/specs/discovery/spec.md).

## CLI

The Bun CLI embeds the inquiry and quality guides. Validation delegates directly to OpenSpec; other lifecycle operations use its native commands.

```sh
bun install --frozen-lockfile
bun run check
bun run build

./dist/socrates skill
./dist/socrates skill --topic authoring
./dist/socrates skill --topic validation

# With OpenSpec on PATH, from the project root:
./dist/socrates check --spec discovery --format json
# In another project, with Socrates and OpenSpec installed on PATH:
# socrates check --change my-change --format json
```

OpenSpec 2.4.1 is pinned for conformance. For standalone use, install the compatible CLI (e.g. `npm install -g @fission-ai/openspec@2.4.1` with Node 22.20 or newer) and place both executables on PATH. Guides work offline. See the [native tooling contract](references/document-contract.md) for JSON integration and verification boundaries. Structural validation is not semantic approval or execution authority.

## Adoption

This is the common contract, not yet a replacement for the live dotfiles skill or Studio integration. Migrate adapters explicitly; preserve existing approved sessions. See the [host boundary](references/hosts.md).
