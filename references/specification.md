# Minimal publication contract

The **inquiry** is the product; a specification is one possible durable result. When an outcome materially changes a project's accepted understanding, the **target repository** owns the record. By default use a visible, committed `spec/`; if the project already has an authoritative specification system (such as OpenSpec), reconcile there rather than creating a duplicate source of truth.

## What survives

- **Feature:** A capability and its purpose, only when something is being built or retained.
- **Requirement:** A falsifiable obligation that states what **MUST** hold or **MUST NOT** occur, or an explicit bound that **MUST** be satisfied. It defines *what*, not the implementation.
- **Decision:** A consequential choice and the reason for it, including a decision **not** to build. It explains *how or why*, not a duplicate obligation. Preserve a supersession when prior reasoning would otherwise mislead.
- **Assumption:** An unverified premise that could reverse a meaningful choice; state the invalidating evidence.
- **Constraint:** A boundary whose violation matters.

These are concepts, **not mandatory files**. A small change or no-build decision may fit in one Markdown document. Use stable IDs when records are linked elsewhere; preserve existing IDs. Do not create empty records, pad templates, narrate the conversation, or reproduce implementation details readily discoverable in code.

## Requirements and decisions are peers

A **requirement** is a testable predicate over an identified subject and situation. Write it with normative language: **MUST** behave a certain way, **MUST NOT** allow a forbidden outcome, or **MUST** stay within a specific bound. State the applicability, observable property, and units or comparison baseline where they change meaning. Its acceptance check must be capable of **failing**; name a counterexample or observable failure, not merely "verify it works." Do not invent a threshold or promise feasibility before measuring it—record an unresolved hypothesis and the test when necessary.

A **decision** records a consequential alternative selected, the evidence or tradeoff behind the choice, and when to reconsider it. Record the choice as an autonomous statement (e.g. "Retain the current constructor as fallback"), **not** "the user selected X," "Socrates proposed Y," or an audit of prompts. A statement starting "Observed" is evidence, not a decision. A duplicated requirement is not a second decision. Attribution is relevant only where it establishes genuine authority; keep that provenance in evidence or approval records rather than making it the rationale.

**Requirements and decisions have equal authority as named records**, even if they are stored in different files. Neither contains nor replaces the other. Both can reference the same problem; cite relationships rather than repeating the same rule. An unknown observation or experiment belongs in research/progress evidence until it is established.

A concise example (the intended behavior is independent of its chosen mechanism):

- **R1 — Notify actionable changes:** For an eligible parcel, the notification mechanism **MUST** report a transition between risk categories with the previous and new categories. A synthetic transition that produces no notification falsifies R1.
- **R2 — Suppress irrelevant recalculations:** The mechanism **MUST NOT** notify a subscriber when its actionable category remains unchanged. An event emitted on a score-only update falsifies R2.
- **D1 — Use category-transition webhooks:** Prefer webhooks over per-score emissions because the assumed consumer action depends on category changes. Revisit if actual consumer behavior or delivery latency contradicts that assumption.

## Example

A small capability should usually need only one document:

```text
spec/
  README.md    # Capability, requirement, and material decision in one place
```

See the [illustrative interrogation](../examples/parcel-risk/interrogation.md) and its [single-file published result](../examples/parcel-risk/spec/README.md). Split records into separate files only when independently useful to readers or maintainers.

## Rules

1. **Current contract:** Requirements are normative, scoped, and falsifiable; implementation choices are not substituted for properties. Distinguish planned from implemented behavior where confusion would matter.
2. **Historical rationale:** Preserve only consequential choices and assumptions costly to rediscover. Decisions explain alternatives and rationale, never rephrase requirements or narrate who picked an option. Supersede consequential decisions rather than rewriting history.
3. **Grounded evidence:** Separate observed facts, explicit choices, and unverified inferences; do not promote provisional thinking into accepted policy.
4. **Reconciliation:** Read the existing specification first. Make the minimum delta rather than cloning a parallel set of documents.
5. **Independence:** Published knowledge must stand without Socrates, its session storage, or the original conversation.
6. **Authority:** Commit through the target's normal review policy; accepting a direction does not by itself authorize code execution or merging.

Disposable research scripts, temporary fixtures, raw experiment output, transcript archives, worker tasks, plans, scoring matrices, and exhaustive alternatives are **not** specification requirements. Preserve the *finding and necessary provenance*, not the experiment's files; promote an experiment to a maintained test only through an explicit reviewed change. The [structural checker](../scripts/check-spec.ts) validates file links and stable identifiers but cannot establish semantic sufficiency or authorization.

**Delete any sentence whose absence would not make a future misunderstanding or a worse decision more likely.**
