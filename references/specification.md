# Minimal publication contract

The **inquiry** is the product; a specification is one possible durable result. When an outcome materially changes a project's accepted understanding, the **target repository** owns the record. By default use a visible, committed `spec/`; if the project already has an authoritative specification system (such as OpenSpec), reconcile there rather than creating a duplicate source of truth.

## What survives

- **Feature:** A capability and its purpose, only when something is being built or retained.
- **Requirement:** Observable behavior that must hold and could be contradicted by evidence.
- **Decision:** A consequential choice and the reason for it, including a decision **not** to build. Preserve a supersession when the prior reasoning would otherwise mislead.
- **Assumption:** An unverified premise that could reverse a meaningful choice; state the invalidating evidence.
- **Constraint:** A boundary whose violation matters.

These are concepts, **not mandatory files**. A small change or no-build decision may fit in one Markdown document. Use stable IDs when records are linked elsewhere; preserve existing IDs. Do not create empty records, pad templates, narrate the conversation, or reproduce implementation details readily discoverable in code.

## Example

A small capability should usually need only one document:

```text
spec/
  README.md    # Capability, requirement, and material decision in one place
```

See the [illustrative interrogation](../examples/parcel-risk/interrogation.md) and its [single-file published result](../examples/parcel-risk/spec/README.md). Split records into separate files only when independently useful to readers or maintainers.

## Rules

1. **Current contract:** Features and requirements describe accepted behavior. Distinguish planned from implemented behavior if confusion would matter.
2. **Historical rationale:** Preserve only decisions and assumptions costly to rediscover. Supersede consequential decisions instead of rewriting history.
3. **Grounded evidence:** Separate observed facts, explicit choices, and unverified inferences; do not promote provisional thinking into accepted policy.
4. **Reconciliation:** Read the existing specification first. Make the minimum delta rather than cloning a parallel set of documents.
5. **Independence:** Published knowledge must stand without Socrates, its session storage, or the original conversation.
6. **Authority:** Commit through the target's normal review policy; accepting a direction does not by itself authorize code execution or merging.

Disposable research scripts, temporary fixtures, raw experiment output, transcript archives, worker tasks, plans, scoring matrices, and exhaustive alternatives are **not** specification requirements. Preserve the *finding and necessary provenance*, not the experiment's files; promote an experiment to a maintained test only through an explicit reviewed change. The [structural checker](../scripts/check-spec.ts) validates file links and stable identifiers but cannot establish semantic sufficiency or authorization.

**Delete any sentence whose absence would not make a future misunderstanding or a worse decision more likely.**
