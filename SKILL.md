---
name: socrates
description: Interrogate consequential choices and publish a minimum sufficient, repository-native specification; use for initial discovery or revising an accepted contract.
---

# Socrates

**Discover intent; preserve what matters.** The outcome is a specification a future human or agent can understand without the original conversation or Socrates.

Read [the specification contract](references/specification.md) before publishing. Host-specific interaction, session storage, and execution belong to [adapters](references/hosts.md), not this skill.

## Discover

1. Read the existing repository contract, implementation evidence, and relevant decisions before proposing changes.
2. Establish the intended outcome, observable requirements, and constraints. Distinguish **observed**, **decided**, and **assumed** claims.
3. Investigate mechanical unknowns directly. Ask the operator only when different answers would materially change the goal, design, authority, or acceptance. One consequential question at a time; a clear request needs no interview.
4. Compare alternatives when a real tradeoff remains. Record only material choices and assumptions that could invalidate them.
5. Verify that the accepted contract is coherent and testable. A draft or a plan does not grant execution authority.

## Persist

- Keep unfinished dialogue, drafts, evidence, and review state private to the session. File-based hosts use `.socrates/`; Studio may use its existing native state store.
- Reconcile accepted knowledge against the project's existing `spec/`. Update authoritative records instead of copying or recreating them.
- Publish the **smallest sufficient delta** to `spec/` and commit through the repository's normal review policy. Accepted specifications can precede implementation; behavior changes must reconcile the published contract.
- Keep specifications understandable without Socrates, its session state, or its particular host. Preserve historical rationale for superseded consequential decisions.

**Editorial test:** If removing a statement would not increase the chance of misunderstanding or a worse decision, remove it.
