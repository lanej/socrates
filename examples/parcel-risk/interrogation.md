# Example: solve a risk-visibility problem

*Illustrative conversation; operator answers are not independently observed customer evidence.*

**Problem:** Subscribers act on outdated parcel-risk classifications.

**Research question:** Do subscribers actually receive stale risk classifications, and where does freshness fail? Inspect existing event delivery, available consumer-action evidence, and latency or missed-event records before assuming a new webhook is necessary. A disposable Bun script could replay sanitized sample transitions to compare actionable category changes with score recalculations. The script and its generated fixtures stay in scratch and are **not committed**; the finding (including sample limits) informs the decision. None of these findings are established by this illustrative example.

**What would solved mean?** A subscriber learns about a meaningful change in time to act, without noise from updates that cannot affect its decision.

**Consequential question:** "Which risk changes actually cause a subscriber to act?"

**Operator's example answer:** "Consumers initiate review when the risk category changes, not when the underlying score is recalculated."

**Approach:** Inspect whether existing delivery already meets that outcome. If not, compare polling, per-score webhooks, and category-transition notifications against timeliness and actionability. The illustrative choice is a category-transition webhook.

**Continuation:** Incorporate the answer and investigate the next consequential gap in the same interview, without asking the operator to invoke another command.

**Durable result:** The [proposal](openspec/changes/add-risk-webhooks/proposal.md), [behavior delta](openspec/changes/add-risk-webhooks/specs/parcel-risk/spec.md), and [design decision](openspec/changes/add-risk-webhooks/design.md) preserve the problem, success criteria, proposed behavior and rationale—not this interview. The [current specification](openspec/specs/parcel-risk/spec.md) remains unchanged until the proposed change is accepted, implemented and reconciled.

**Revisit when:** Evidence shows consumers need intermediate score changes, category transitions arrive too late, or existing delivery already meets the outcome.

A valid alternative conclusion is **no new implementation**. Socrates succeeds when it clarifies the problem and response, even if no feature is created.
