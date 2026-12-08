# Socrates

**Interrogate the premise before defining the solution.**

Socrates is a host-independent method for testing whether a proposed change is justified. It investigates evidence, challenges consequential assumptions, and resolves decisions with the operator. A successful outcome may be a refined requirement, a different approach, further research, or **no change at all**.

A specification is an output of understanding, not the reason for the conversation.

## Why not just OpenSpec?

[OpenSpec](https://openspec.dev/docs/concepts) already explores ambiguous ideas, questions assumptions, and maintains living specs. Its philosophy is fluid, iterative, lightweight, and brownfield-first. Socrates shares those values; **asking questions is not a unique capability**.

The distinction is one of **responsibility**, not exclusivity:

| | OpenSpec | Socrates |
| --- | --- | --- |
| Primary responsibility | Manage change artifacts from proposal through implementation and archive | Test the premise and resolve consequential uncertainty before accepting a direction |
| Default work product | A maintained change/specification when the work warrants one | A justified decision, including not proceeding |
| Success criterion | A coherent change and its documented contract | Understanding robust enough to support or reject the proposed change |

OpenSpec's [Explore skill](https://github.com/Fission-AI/OpenSpec/blob/main/skills/openspec-explore/SKILL.md) can also reach a no-build conclusion. Socrates deliberately makes **decision quality the core contract**, rather than creating another artifact lifecycle, task runner, or OpenSpec replacement.

## The method

1. **Identify the claim.** Separate the desired outcome from the proposed solution.
2. **Seek contrary evidence.** Inspect reality, challenge assumptions, and test a cheaper or no-change alternative.
3. **Resolve only consequential decisions.** Ask one focused question when its answer changes the course; do not interrogate for ceremony.
4. **Stop when justified.** Accept, narrow, reject, or defer the proposal. Preserve uncertainty rather than manufacturing confidence.
5. **Retain what matters.** Commit only accepted knowledge that a future maintainer needs, not the transcript or process bookkeeping.

Read the [Socrates skill](SKILL.md), [interrogation method](references/interrogation.md), and [minimal publication contract](references/specification.md).

## Persistence and ownership

- **Working state:** filesystem-host sessions use `.socrates/`; Studio retains its own native discovery store.
- **Durable knowledge:** the target repository owns a concise, committed `spec/` (or its existing canonical spec location). A material decision not to build can be recorded without inventing a feature.
- **Boundaries:** Socrates owns the inquiry and its output semantics; hosts own presentation, session mechanics, approval, and execution.

See the [illustrative interrogation](examples/parcel-risk/interrogation.md) and its [published specification](examples/parcel-risk/spec/README.md). The [Socrates specification](spec/README.md) applies the same restraint to this project.

## Adoption status

This is the initial common contract, **not yet a replacement** for the live [dotfiles skill](https://github.com/lanej/dotfiles/tree/main/ai/skills/socrates) or [Studio integration](https://github.com/lanej/studio/tree/main/socrates). Host migration and publication integration are separate work; existing approved sessions must remain valid.
