# Risk change notifications

Notify subscribers when a parcel's risk category changes, not on each score recalculation.

## R1 - Publish category transitions

Publish a webhook with parcel ID, previous category, new category, and observation time when the category changes.

**Verification:** An unchanged category emits no event. A category transition emits one event with both categories.

## D1 - Category transitions rather than every score update

**Accepted (illustrative).** Consumers act on category changes, so per-score events add noise; polling adds delay and unnecessary requests. Revisit if consumers demonstrate a need for intermediate score updates.
