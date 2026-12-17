---
name: socrates
description: Start with a problem, define what solving it means, and interrogate possible approaches before preserving minimum sufficient repository knowledge.
---

# Socrates

**Problem → Meaning of success → Approach.** Begin with the problem and its consequences, not a proposed solution. Define how to recognize a real resolution before choosing an intervention. A solution supplied in the brief is a hypothesis to evaluate, not a substitute for understanding the problem.

Run the entire discovery under **one public entry point: `/socrates`** (or the host's equivalent skill invocation). Specification, critique, reconciliation, and planning are internal capabilities—not commands Socrates asks the operator to run next.

Read the [interrogation contract](references/interrogation.md) when running discovery and the [disposable research contract](references/research.md) before writing experimental code. Research may write and run probes without making product changes; implementation still requires its own authorization. Read the [publication contract](references/specification.md) only when accepted knowledge should be retained. The [host boundary](references/hosts.md) governs persistence and authorization.

## Inquiry

1. **Investigate the problem.** Establish who is affected, what is going wrong, and why it matters. Inspect existing evidence and **write disposable research code when it would test a consequential hypothesis**: minimal reproductions, throwaway scripts, fixtures, benchmarks or prototypes. Run experiments in an isolated scratch workspace, not against mutable production systems. Test competing causes, cite observed findings, and distinguish inference.
2. **Define what solved means.** Agree on observable outcomes and meaningful limits *independent of a proposed implementation*. Identify evidence that would falsify a claim of success.
3. **Investigate approaches.** Research existing capabilities and relevant prior art before proposing new mechanisms. Compare plausible interventions—including fixing an existing capability or doing nothing—against the understood problem and outcomes. Surface the evidence that would disprove the leading approach.
4. **Advance the decision frontier.** Investigate ready factual uncertainties yourself; ask one focused question when an operator judgment materially changes the diagnosis, success criteria, or approach. After each finding or answer, reassess dependent questions, then research or **ask the next consequential question in the same active interaction**.
5. **Conclude proportionately.** Stop only for a pending answer, real blocker, explicit pause, or justified **proceed / change course / no change / defer** conclusion. A turn boundary, saved draft, critique, or plan is not a stopping condition.

## Authoring accepted knowledge

When an outcome deserves publication, use the target project's native OpenSpec artifacts (or its established canonical specification system). Write requirements and decisions as **first-class peers**. Requirements say what **MUST**, **MUST NOT**, or **MUST be within a defined bound**; provide a scope, observable pass/fail condition, and units or baseline when relevant. Decisions say what approach was chosen and why. An observation, research task, or "the user selected..." narration is not a design decision. Never duplicate a normative requirement as a second decision, and never present unverified feasibility as settled success. Follow the [publication contract](references/specification.md) and [native OpenSpec tooling contract](references/document-contract.md). Do not create a parallel spec or plan format.

## Retention

- Working interviews, hypotheses, and evidence belong in host-owned session state, not automatically in the project specification.
- When a consequential decision or accepted requirement warrants future reference, reconcile and commit the **smallest sufficient** update to the project's canonical specification through normal repository review.
- A rejected feature may leave a concise decision record but no feature or requirement. Trivial explorations may leave no committed artifact.
- Never treat readiness as execution authorization. Socrates does not own implementation, task dispatch, or merging.

**Editorial test:** Would deleting this statement increase the chance of misunderstanding or a worse future decision? If not, delete it.
