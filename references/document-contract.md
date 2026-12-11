# Shared document contract

Socrates supplies a Bun program and one schema, consumed by Studio and dotfiles.
The schema describes document metadata, Markdown structure, record fields and
cross-document references. The program parses documents, checks that contract,
and generates templates or worked examples from it. Hosts do not maintain their
own copies of the validator or templates.

The shared CLI is implemented in `src/cli.ts`; `src/contract.ts` defines the
authoritative schema and `src/documents.ts` builds contract data from a Markdown
AST. The examples below illustrate the accepted metadata/Markdown split.
Studio and dotfiles adapters are follow-up integrations.

## Files and ownership

One `spec.md` and, only when needed, one `plan.md` per selected scope. Edit them in
place. No document revision field, frozen flag, numbered copies, per-record files,
or generated interview/critique archives. Existing canonical paths can be supplied
explicitly. Do not recursively discover or rewrite unrelated specs.

Git tracking follows the target project's policy; this proposal removes explicit
document versioning without deciding that all documents must be untracked.
Working sessions stay in host storage. Documents do not authorize implementation.

## Program boundary

| Command | Behavior |
| --- | --- |
| `socrates check --spec PATH [--plan PATH] --format json` | Read only; parse and validate the selected documents and their relationships |
| `socrates template spec` / `socrates template plan` | Write a schema-derived starter document to stdout; placeholders must fail publication checks |
| `socrates example` | Return a valid spec/plan pair as JSON strings for review; no files created |
| `socrates schema` | Return the authoritative contract for tooling and editors |

Human-readable diagnostics are the default; JSON is the host integration surface.
Exit codes: 0 valid, 1 document violations, 2 invocation/I/O failures. Diagnostics
include stable code, file, line, column, record ID when applicable, and a concrete
remedy. Invalid documents still return all safely recoverable diagnostics.

Studio calls the program on an explicit snapshot of its selected discovery's
documents; dotfiles calls it on explicit filesystem paths. Both consume the same
result. Neither may interpret a structural pass as semantic approval or execution
authority. No runtime, background service or host-specific state machine is added.

## Schema overview

The following summarizes the contract. `socrates schema` exports JSON Schema for
metadata and the parsed document model, together with section and field definitions.
The Markdown parser builds that model before schema and relationship validation.
Use a real YAML parser; reject duplicate keys, custom tags and unknown fields.
Parse Markdown headings, paragraphs, lists and links as nodes, never by scanning
raw document lines. Fenced examples cannot satisfy document requirements.

```yaml
spec:
  frontmatter:
    required:
      kind: {const: spec}
      title: {type: nonempty-string}
      outcome: {enum: [proceed, change-course, no-change, defer]}
    optional:
      assumptions:
        type: list
        items:
          required: [id, statement, invalidated_by]
          id: {pattern: '^A[1-9][0-9]*$'}
          statement: {type: nonempty-string}
          invalidated_by: {type: nonempty-string}
  body:
    required: [Problem, Success]
    conditional:
      proceed-or-change-course: [Requirements]
      no-change: [Decisions]
      defer: [Open questions]
    optional: [Requirements, Decisions, Open questions]
    records:
      Requirements:
        heading: 'R<number> - <title>'
        fields: [Statement, Failure]
        statement: {normative: [MUST, MUST NOT]}
      Decisions:
        heading: 'D<number> - <title>'
        fields: [Choice, Rationale, Reconsider when]
plan:
  frontmatter:
    required:
      kind: {const: plan}
      title: {type: nonempty-string}
      spec: {type: local-relative-path}
      steps:
        type: nonempty-list
        items:
          required: [id, requires]
          optional: [after]
          id: {pattern: '^S[1-9][0-9]*$'}
          requires: {type: nonempty-list, references: spec.Requirements}
          after: {type: nonempty-list, references: plan.steps}
  body:
    required: [Steps]
    records:
      Steps:
        heading: 'S<number> - <title>'
        fields: [Action, Verify]
relations:
  - record IDs are unique within their document
  - frontmatter step IDs and Markdown step IDs match exactly
  - dependencies exist, are not self-references, and form an acyclic graph
  - every requirement is covered by at least one step in a supplied plan
  - plans refer only to proceed or change-course specifications
  - the plan's spec path resolves to the explicitly selected spec
```

All record fields are nonempty paragraphs or lists introduced by a bold label.
Sections use level-two headings; records use level-three headings. Title lives
only in front matter; no duplicate H1. Empty optional sections and empty optional
lists are omitted. Required sections appear in the declared order; optional
sections follow Requirements, Decisions, Open questions order. Unknown sections
and fields produce diagnostics rather than disappearing silently.

Requirements and decisions stay peer Markdown records, not separate files.
Front matter carries typed metadata, assumptions and plan relationships; readable
prose stays in the Markdown body. Do not duplicate requirements in plan metadata.
Bounded requirements put units and the comparison baseline in their statement.

## Worked example: spec.md

Illustrative behavior for a deterministic risk-transition classifier, not a claim
about production delivery guarantees or real subscriber research.

```markdown
---
kind: spec
title: Risk transition classification
outcome: proceed
assumptions:
  - id: A1
    statement: Consumers act on category changes rather than score-only changes.
    invalidated_by: A consumer workflow requires an action on a score-only change.
---

## Problem

Consumers cannot distinguish actionable category transitions from score-only
recalculations in the current output.

## Success

Given previous and current risk assessments for one parcel, consumers can identify
category transitions without treating unchanged categories as actionable changes.

## Requirements

### R1 - Identify transitions

**Statement:** For two assessments of the same parcel with different categories,
the classifier MUST return a transition containing the parcel ID and both categories.

**Failure:** A low-to-high fixture produces no transition, an incorrect parcel ID,
or categories that differ from the input assessments.

### R2 - Suppress unchanged categories

**Statement:** For two assessments of the same parcel with the same category,
the classifier MUST NOT return a transition, even when the scores differ.

**Failure:** A same-category fixture with different scores produces a transition.

## Decisions

### D1 - Isolate classification from delivery

**Choice:** Implement classification as a pure function over two assessments.

**Rationale:** Consumers and delivery adapters can share the classification rule
without coupling it to queues or network retries.

**Reconsider when:** Classification requires additional historical state unavailable
in the two assessments.
```

## Worked example: plan.md

```markdown
---
kind: plan
title: Implement risk transition classification
spec: spec.md
steps:
  - id: S1
    requires: [R1, R2]
  - id: S2
    requires: [R1, R2]
    after: [S1]
---

## Steps

### S1 - Define classification fixtures

**Action:** Add cases for a category transition and an unchanged category with a
changed score. Assert the returned parcel ID and categories for transition cases.

**Verify:** A classifier that always returns nothing fails the transition case;
one that always emits a transition fails the unchanged-category case.

### S2 - Implement the classifier

**Action:** Implement the pure function selected in D1 against the fixtures.

**Verify:** Both fixtures pass, and the classifier leaves its input assessments unchanged.
```

## Reviewable failures

| Invalid change | Required diagnostic |
| --- | --- |
| Replace R1's MUST with SHOULD | `requirement.normative`: R1 Statement must contain MUST or MUST NOT |
| Remove R2's Failure | `record.field.missing`: R2 requires Failure |
| Put a complete R2 only inside a code fence | `plan.reference.missing`: S1/S2 refer to absent R2 |
| Add `after: [S2]` to S1 | `plan.dependency.cycle`: S1 → S2 → S1 |
| Change S2's body heading to S3 | `plan.step.mismatch`: metadata S2 has no body; body S3 has no metadata |
| Repeat `outcome` in YAML | `yaml.key.duplicate`: outcome is defined twice |
| Add `version: 2` | `metadata.unknown`: version is not a document field |
| Remove all plan references to R2 | `plan.coverage.missing`: R2 has no implementing step |

## Mechanical versus semantic review

The program enforces the presence and form of Statement/Failure, not their truth.
It checks normative tokens in the Statement's prose, excluding inline code,
quoted examples and fenced blocks. A MUST token alone is not proof of a meaningful
obligation. Exact placeholder values such as TODO fail publication validation.

A semantic reviewer still checks scope, units/baselines, whether Failure can
actually falsify Statement, whether decisions have substantive rationale, and
whether Action/Verify really implement the referenced requirements. Diagnostics
must never claim to establish those properties by keyword matching.

## Host adoption

Run `bun install --frozen-lockfile` and `bun src/cli.ts check --spec PATH --plan PATH
--format json` from this checkout (omit --plan when absent). JSON includes parsed
`documents`, `diagnostics`, and `valid`. Templates and examples write only to stdout.

Adapt Studio and dotfiles to call this entry point, removing duplicated contract
enforcement only after each adapter passes the same conformance examples. The old
`scripts/check-spec.ts` remains a legacy link/ID checker for existing documents; it
does not validate this contract. No approved host sessions are migrated implicitly.
