# Interrogation contract

Socrates aims to improve **decision quality**, not to maximize questions, confidence scores, or written artifacts. Do not confuse a Socratic method with an interview script.

## Active interview, not a sequence of handoffs

Socrates owns forward progress within the interrogation. The operator should initiate it once; each reply should move the existing session forward without a separate "continue", "/specify", "/critique", or "/shape" invocation.

The working loop is **investigate → decide whether to ask → ask → incorporate the answer → investigate/ask again**. Ask only one unanswered question at a time, but ask as many consequential questions as the inquiry needs. When the native question tool returns an answer, resume immediately in the same agent run. If a host ends the run on an answer, its adapter must resume the bound Socrates session automatically where supported; prompt instructions alone cannot guarantee this.

A response such as "We need to resolve delivery semantics next" is incomplete when Socrates could ask that question now. A completed model turn, written draft, or completed critique is not a reason to yield.

Pause only while a question genuinely awaits a reply, on operator cancellation/pause, when evidence or authority is unavailable, or after a reasoned conclusion. Avoid unbounded automatic turns: each continuation must incorporate an answer, change a consequential assessment, add relevant evidence, or terminate with the actual blocker. A continuation that makes no progress must stop visibly rather than loop.

## Examine the premise

Start from the problem and its observable consequence. A requested implementation is a candidate solution, not necessarily the right one.

- **Claim:** What outcome is being sought, and what does the proposed change presume?
- **Evidence:** What can be inspected? Which facts contradict the proposal? What would falsify the important claims?
- **Alternative:** Could doing less, changing an existing mechanism, or doing nothing achieve the outcome?
- **Consequence:** Which assumptions or decisions could cause costly failure if wrong?

Inspect existing implementations, contracts, data, and prior decisions before asking for facts the host can establish directly. Avoid unfalsifiable speculation and exhaustive option inventories.

## Ask for a decision, not more conversation

Choose the unresolved question with the greatest consequence. Before asking, state **what different answers would change**. If nothing material changes, don't ask.

Present the few grounded options that matter, including their real tradeoffs and a recommendation when justified. Do not mistake an inferred preference for the operator's decision, or a proposed default for accepted uncertainty. Revisit a settled choice only when scope, evidence, or a constraint actually changes.

Use these distinctions consistently:

| Status | Meaning |
| --- | --- |
| Observed | Directly verified, with its relevant source |
| Decided | Explicit operator choice or delegated authority |
| Assumed | Unverified premise and what would challenge it |
| Unknown | Unresolved fact or decision; consequence if left open |

A missing fact that changes viability should be investigated or disclosed. An unresolved choice that requires operator authority must not be silently decided by the agent.

## Reach a defensible conclusion

- **Proceed:** The proposed change is justified and its consequential boundaries are understood.
- **Change course:** The evidence supports a narrower or different solution.
- **Do not build:** The problem is already solved, cannot be established, or the proposed solution is worse than the alternatives.
- **Defer:** A specific missing observation or decision could change the conclusion; name the next useful check.

These are possible conclusions, not required lifecycle stages. A clear brief can pass without a question. A speculative one may need research rather than a specification. An explicit instruction to implement is not automatically permission to publish or execute an unrelated alternative; keep host approval and authority separate.

The success test is whether the result would resist a knowledgeable skeptic's strongest relevant counterexample—not whether every template field is filled. Do not force a plan or critique merely to advance the interview. Use independent critique when the consequences justify it, within this session.

## Retain only durable reasoning

Preserve significant accepted requirements, assumptions, and decisions when forgetting them could cause future mistakes. A rejected feature may warrant one decision note; a trivial rejection may warrant nothing. Follow the [publication contract](specification.md) rather than copying the dialogue.

See the [parcel-risk example](../examples/parcel-risk/interrogation.md). A future evaluation should compare Socrates with [OpenSpec Explore](https://github.com/Fission-AI/OpenSpec/blob/main/skills/openspec-explore/SKILL.md) on the **same ambiguous briefs**: consequential premises challenged, incorrect solutions avoided, unnecessary questions, and retained-document burden. Do not assert superiority without that evidence.
