# Example: challenge the event, not just its schema

*Illustrative scenario; the operator answer is an example, not an observed production fact.*

**Initial proposed solution:** "Publish a webhook every time a parcel's risk score is recalculated."

**Consequential question:** "What does the subscriber actually do with a score update? Would a category transition be sufficient?"

**Operator's example answer:** "Consumers only initiate review when the risk category changes."

**Continuation:** On receiving this answer, Socrates immediately tests whether the current system already emits actionable category transitions; it does not tell the operator to invoke `/specify` or `/shape`. If an unresolved consequential choice emerges, it asks it directly in the same interview.

**Finding:** The original request would produce notifications without a consumer action. The useful contract is narrower: notify on category transitions, not every recalculation. Treat the answer as **decided**, not as independently observed customer evidence.

**Falsifier / revisit condition:** If consumers need intermediate scores to make a decision, reassess the event boundary instead of treating category-only delivery as universally correct.

**Durable result:** One [short specification](spec/README.md) contains the capability, testable requirement, and consequential decision. The interview is **not** part of it.

**Other legitimate outcome:** If investigation showed the product already provides the needed change notifications, recommend **no new implementation**. Retain a decision note only if that conclusion is consequential enough to prevent repeated work.

OpenSpec Explore can also challenge the premise. Socrates' distinguishing obligation is to **evaluate the premise before treating artifact creation as success**.
