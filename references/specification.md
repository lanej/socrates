# Publication contract

**Socrates owns the inquiry. [OpenSpec](https://openspec.dev/) owns the document format and change lifecycle.** Use ordinary OpenSpec artifacts, not a Socrates-specific syntax. If a project already has another authoritative specification system, reconcile there rather than creating a duplicate one.

## Where knowledge belongs

| Native artifact | Socrates guidance |
| --- | --- |
| `openspec/changes/<change>/proposal.md` | Investigated problem, why now, observable success, scope and affected capabilities |
| `specs/<capability>/spec.md` inside a change | Proposed behavioral deltas, using native requirement and scenario headings |
| `design.md` | Consequential choices, rationale, alternatives, assumptions and reconsideration conditions; omit when none need retention |
| `tasks.md` | Executable checklist with a meaningful verification for each task; track completion in the native checkboxes |
| `openspec/specs/<capability>/spec.md` | Current accepted behavior, reconciled by OpenSpec |
| `openspec/changes/archive/` | Native archive of completed changes, including consequential design rationale |

Read the existing specification before writing a delta. Use the native change metadata, templates, capability paths and ADDED/MODIFIED/REMOVED/RENAMED sections. Preserve requirement names unless using OpenSpec's rename operation. Do not use unrelated IDs, new mandatory metadata, hidden markers or a second copy of the spec or task list.

## Requirements and decisions are peers

A **requirement** is a testable predicate about an identified subject and situation. Use MUST/MUST NOT (native SHALL/SHALL NOT is equivalent) and define applicability, units and comparison baseline when consequential. Write at least one native scenario with a WHEN or GIVEN trigger and THEN outcome; include negative or boundary cases when necessary. A meaningful scenario can fail. Do not turn a proposed mechanism into a behavioral obligation unless the mechanism is itself a required constraint.

A **decision** records a consequential choice, the evidence or tradeoff behind it, and when to reconsider it. In the native design's Decisions section, state the choice as an autonomous statement, not "the user selected X" or a transcript. A decision is not a restated requirement or an observation. Preserve supersession where earlier reasoning could mislead.

An **assumption** is an unverified premise that might reverse a meaningful choice. Record the evidence that would invalidate it, next to the dependent decision. A constraint belongs in a behavioral spec only when it is an obligation; implementation constraints belong in the design.

Requirements and decisions are independent first-class knowledge despite living in different artifacts. They can refer to the same problem without duplicating each other. Use ordinary Markdown links when a cross-reference earns its maintenance cost. Do not create a second mapping graph or require identifiers for unreferenced records.

## Proportional outcomes

- **Proceed / change course:** Use a native OpenSpec change. If externally observable behavior changes, write the affected capability deltas. For a refactor with no spec-level changes, use native `skip_specs: true`; don't invent requirements.
- **No change:** Do not manufacture a change, spec or tasks. If the decision is worth retaining, use the project's existing decision-record convention (or a concise, reviewed decision note when none exists). No mandatory Socrates decision directory.
- **Defer:** Keep the uncertainty and next evidence in working state unless a durable decision note is materially useful. Do not present a hypothesis as an accepted requirement.

An accepted proposal is not an implemented behavior. Reconcile and archive through OpenSpec after the work and verification, under the repository's normal review policy. Preserve existing archived rationale rather than overwriting history. Neither approval of a direction nor successful validation grants execution authority.

Disposable research scripts, temporary fixtures, transcripts, raw experiment output, and private execution state are not published knowledge. Preserve the necessary finding and provenance; promote an experiment to a maintained test only via an authorized change.

See the [worked OpenSpec change](../examples/parcel-risk/openspec/changes/add-risk-webhooks/proposal.md) and the [native tooling contract](document-contract.md).

**Editorial test:** Would deleting this statement materially increase the chance of misunderstanding or a worse decision? If not, delete it.
