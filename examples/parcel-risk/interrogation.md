# Example: solve a risk-visibility problem

*Illustrative conversation; operator answers are not independently observed customer evidence.*

**Problem:** Subscribers act on outdated parcel-risk classifications.

**What would solved mean?** A subscriber learns about a meaningful change in time to act, without noise from updates that cannot affect its decision.

**Consequential question:** "Which risk changes actually cause a subscriber to act?"

**Operator's example answer:** "Consumers initiate review when the risk category changes, not when the underlying score is recalculated."

**Approach:** Inspect whether existing delivery already meets that outcome. If not, compare polling, per-score webhooks, and category-transition notifications against timeliness and actionability. The illustrative choice is a category-transition webhook.

**Continuation:** Incorporate the answer and investigate the next consequential gap in the same interview, without asking the operator to invoke another command.

**Durable result:** The [short specification](spec/README.md) records the problem, what success means, the chosen behavior, and its consequential rationale—not this interview.

**Revisit when:** Evidence shows consumers need intermediate score changes, category transitions arrive too late, or existing delivery already meets the outcome.

A valid alternative conclusion is **no new implementation**. Socrates succeeds when it clarifies the problem and response, even if no feature is created.
