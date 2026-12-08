# Published specification contract

The target project repository owns the accepted contract in `spec/`. Socrates owns discovery, not the published knowledge. A specification must survive deletion of `.socrates/` and changes of agent host.

## What to preserve

- **Features:** capabilities and their purposes.
- **Requirements:** observable obligations and the conditions that would falsify them.
- **Decisions:** consequential choices and rationale; preserve replaced choices via explicit supersession.
- **Assumptions:** unverified premises that could change a meaningful decision, with their invalidation conditions.
- **Constraints:** boundaries whose violation matters.

These are *concepts*, not mandatory directories, documents, or headings. A small capability can fit in one file; separate a primitive when independent reuse, navigation, or revision makes it worthwhile. Do not manufacture empty records or repeat information readily available in code. Use stable IDs for requirements or decisions when referenced elsewhere; keep existing repository IDs when present.

## Example layout

```text
spec/
  README.md                     # Short orientation, only if useful
  features/risk-changes.md
  requirements/R1-risk-events.md
  decisions/D1-event-delivery.md
```

See the [small example](../examples/parcel-risk/spec/README.md). Add an `assumptions/` directory or a shared constraints file only when the project needs it.

## Rules

1. **Current truth:** Features and requirements describe the accepted contract. Distinguish proposed from implemented behavior when readers would otherwise confuse them.
2. **History:** Consequential decisions retain the reasons for choices. Supersede rather than erase historical rationale; Git keeps the rest of the edit history.
3. **Provenance:** Observations cite their source when consequential; explicit user decisions are not labeled as assumptions. An assumption names what could disprove it.
4. **Reconciliation:** Read the existing spec first. Prefer editing or linking existing knowledge to making a parallel specification.
5. **Independence:** Every necessary reference resolves in the target repository or to a durable external source. Session artifacts are never normative dependencies.
6. **Review:** Commit accepted changes alongside implementation or in an earlier, reviewed specification change. Never bypass the target's normal approval policy.

## Exclusions

No mandated word counts, field counts, empty templates, exhaustive alternatives, specification-per-task rule, or automatic preservation of interview transcripts. Plans, tasks, and verification logs are working records unless they contain knowledge that survives the change.

A structural checker can verify stable IDs and links; it cannot establish whether a requirement is meaningful or whether a decision was authorized.
