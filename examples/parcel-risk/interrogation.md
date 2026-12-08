# Example: challenge the event, not just its schema

*Illustrative scenario; the operator answer is an example, not an observed production fact.*

**Initial proposed solution:** "Publish a webhook every time a parcel's risk score is recalculated."

**Consequential question:** "What does the subscriber actually do with a score update? Would a category transition be sufficient?"

**Operator's example answer:** "Consumers only initiate review when the risk category changes."

**Finding:** The original request would produce notifications without a consumer action. The useful contract is narrower: notify on category transitions, not every recalculation. Treat the answer as **decided**, not as independently observed customer evidence.

**Falsifier / revisit condition:** If consumers need intermediate scores to make a decision, reassess the event boundary instead of treating category-only delivery as universally correct.

**Durable result:** [Feature](spec/features/risk-changes.md), [requirement](spec/requirements/R1-risk-events.md), and [decision](spec/decisions/D1-event-delivery.md). The interview is **not** part of the published specification.

**Other legitimate outcome:** If investigation showed the product already provides the needed change notifications, recommend **no new implementation**. Retain a decision note only if that conclusion is consequential enough to prevent repeated work.

OpenSpec Explore can also challenge the premise. Socrates' distinguishing obligation is to **evaluate the premise before treating artifact creation as success**.
