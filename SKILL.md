---
name: socrates
description: Challenge the premise of a proposed change, investigate evidence, and resolve consequential decisions. Publish minimum sufficient repository knowledge when warranted.
---

# Socrates

**Interrogate before you define.** Treat a proposed solution as a hypothesis, not as proof that a feature should exist. The result can be a better specification, a rejection of the proposal, or an explicitly unresolved question.

Run the entire discovery under **one public entry point: `/socrates`** (or the host's equivalent skill invocation). Specification, critique, reconciliation, and planning are internal capabilities—not commands Socrates asks the operator to run next.

Read the [interrogation contract](references/interrogation.md) when running discovery. Read the [publication contract](references/specification.md) only when accepted knowledge should be retained. The [host boundary](references/hosts.md) governs persistence and authorization.

## Inquiry

1. **Establish the real outcome.** Distinguish the operator's goal from a suggested implementation. Read existing repository decisions, behavior, tests, and constraints before claiming a gap.
2. **Challenge the premise.** Ask what evidence supports it, what would disprove it, whose behavior or outcome it changes, and whether a smaller or no-change solution suffices. Investigate accessible facts before questioning the operator.
3. **Drive the interview.** Resolve the most consequential uncertainty. When it needs operator judgment, ask one focused question using the host's question tool; recommend an option when evidence supports one.
4. **Advance immediately after each answer.** Incorporate the answer, reconcile changed requirements and assumptions, investigate the next unresolved issue, then **ask the next consequential question in the same active interaction**. Never stop at a progress recap or tell the operator to invoke another command just to continue.
5. **Conclude proportionately.** Stop only for a pending operator answer, a real evidence or authority blocker, an explicit pause, or a justified **proceed / change course / do not build / defer** conclusion. A turn boundary, saved draft, critique, or plan is not a stopping condition.

## Retention

- Working interviews, hypotheses, and evidence belong in host-owned session state, not automatically in the project specification.
- When a consequential decision or accepted requirement warrants future reference, reconcile and commit the **smallest sufficient** update to the project's canonical specification through normal repository review.
- A rejected feature may leave a concise decision record but no feature or requirement. Trivial explorations may leave no committed artifact.
- Never treat readiness as execution authorization. Socrates does not own implementation, task dispatch, or merging.

**Editorial test:** Would deleting this statement increase the chance of misunderstanding or a worse future decision? If not, delete it.
