# Socrates

**Start with the problem, not a solution.**

Socrates is a host-independent method for understanding a problem, defining what it would mean to solve it, and only then choosing how. It investigates causes and evidence, challenges assumptions, and resolves consequential decisions. A valid outcome may be a new capability, an existing solution, further investigation, or **no change at all**.

A specification records accepted, falsifiable **requirements** (what must or must not hold) and consequential **decisions** (what was chosen and why) as peers. Socrates discovers which problem deserves those records—and may **write disposable code to investigate it**.

## Why not just OpenSpec?

[OpenSpec](https://openspec.dev/docs/concepts) already explores ambiguous ideas, questions assumptions, and maintains living specs. Its philosophy is fluid, iterative, lightweight, and brownfield-first. Socrates shares those values; **asking questions is not a unique capability**.

The distinction is one of **responsibility**, not exclusivity:

| | OpenSpec | Socrates |
| --- | --- | --- |
| Center of gravity | Describing and maintaining a change | Understanding and resolving a problem |
| Defining question | What should change, and how is it specified? | What is wrong, what would truly solve it, and how should we achieve that? |
| Useful outcome | A coherent change and maintained contract | A justified direction, including no intervention |

OpenSpec's [Explore skill](https://github.com/Fission-AI/OpenSpec/blob/main/skills/openspec-explore/SKILL.md) can also reach a no-build conclusion, but explicitly limits exploration to **read-only tools** and disallows code implementation. Socrates permits *isolated, disposable research writes* to test hypotheses; these are not product changes or commits. Socrates makes **decision quality the core contract**, rather than creating another artifact lifecycle, task runner, or OpenSpec replacement.

## The method

**One entry point: `/socrates`.** The agent drives a problem-solving conversation rather than a chain of manually invoked workflows:

**Problem → Meaning of success → Approach.**

First establish what is wrong, for whom, and why. Then define an observable resolution **without presuming a mechanism**. Only then compare interventions, including doing nothing. Revisit earlier understanding when new evidence contradicts it; these are not mandatory phases or question quotas.

An answer is not an endpoint. Neither is a draft, critique, or completed model turn. Socrates should ask the next consequential question immediately, without waiting for the operator to type "continue." Only an outstanding answer, a genuine blocker, an explicit pause, or a justified conclusion should suspend the interview.

Specification, independent critique, reconciliation, and planning may occur **inside** Socrates when useful; they are not separate commands needed to advance. Execution still requires its own approval. Hosts must implement continuation when a question response otherwise ends an agent turn; skill text alone cannot override a host's interaction lifecycle.

Read the [Socrates skill](SKILL.md), [interrogation method](references/interrogation.md), [disposable research contract](references/research.md), and [minimal publication contract](references/specification.md).

## Persistence and ownership

- **Working state:** filesystem-host sessions use `.socrates/`; Studio retains its own native discovery store.
- **Durable knowledge:** the target repository owns a concise, committed `spec/` (or its existing canonical spec location). A material decision not to build can be recorded without inventing a feature.
- **Boundaries:** Socrates owns the inquiry and its output semantics; hosts own presentation, session mechanics, approval, and execution.

See the [illustrative interrogation](examples/parcel-risk/interrogation.md) and its [published specification](examples/parcel-risk/spec/README.md). The [Socrates specification](spec/README.md) applies the same restraint to this project.

## Adoption status

This is the initial common contract, **not yet a replacement** for the live [dotfiles skill](https://github.com/lanej/dotfiles/tree/main/ai/skills/socrates) or [Studio integration](https://github.com/lanej/studio/tree/main/socrates). Host migration and publication integration are separate work; existing approved sessions must remain valid.

## Shared document program

Socrates parses YAML metadata and Markdown into structured document data before
validating the schema, normative requirements, record fields, and plan relationships.
Studio and dotfiles can consume the same JSON result; host adapters remain follow-up work.

```sh
bun install --frozen-lockfile
bun run build
./dist/socrates --help
./dist/socrates skill
./dist/socrates skill --topic validation
./dist/socrates check --spec path/to/spec.md --plan path/to/plan.md --format json
./dist/socrates template spec
./dist/socrates example
./dist/socrates schema
```

Use one `spec.md` and an optional `plan.md` per selected scope, updated in place.
No revision numbers or duplicate document snapshots. YAML holds metadata and
relationships; requirements and decisions remain readable Markdown records.
See the [document contract and worked examples](references/document-contract.md).
A structural pass does not establish semantic correctness or authorize execution.
