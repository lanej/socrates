# Risk change notifications

**Problem:** Subscribers act on stale parcel-risk classifications.

**Solved when:** Subscribers can respond to meaningful risk-category changes without polling or receiving irrelevant score updates.

## R1 - Report risk-category transitions

For a subscribed parcel, the notifier **MUST** publish a category-transition event containing the parcel ID, previous category, new category, and observation time whenever the actionable risk category changes.

**Acceptance:** A fixture that changes the parcel's category emits a notification with matching before/after categories. A missed transition, wrong category, or missing ID fails R1.

## R2 - Suppress score-only noise

The notifier **MUST NOT** publish a category-transition notification when only the underlying risk score changes and the actionable category stays the same.

**Acceptance:** A fixture that recalculates a score without changing its category emits no transition event. Any such event fails R2.

## D1 - Use category-transition webhooks

**Decision:** Publish category-transition webhooks instead of events for every score recalculation.

**Rationale:** The illustrative consumer action depends on risk-category transitions. A score-only event would create non-actionable notifications. This choice depends on confirming real consumers' behavior; revisit it if consumer actions, existing delivery, or required latency differ from the example's assumptions.
