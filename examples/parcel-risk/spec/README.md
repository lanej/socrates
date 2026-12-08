# Risk change notifications

**Problem:** Subscribers act on stale parcel-risk classifications.

**Solved when:** Subscribers can respond to meaningful risk-category changes without polling or receiving irrelevant score updates.

## R1 - Publish category transitions

Publish a webhook with parcel ID, previous category, new category, and observation time when the category changes.

**Verification:** An unchanged category emits no event. A category transition emits one event with both categories.

## D1 - Category transitions rather than every score update

**Accepted (illustrative).** Subscribers act on category changes, not every recalculated score. Category-transition notifications avoid unnecessary events; revisit if consumer behavior or required timeliness contradicts this.
