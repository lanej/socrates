# Design

## Context

The illustrative consumer action depends on changes in risk category. The operator's statement is not independent customer evidence.

## Decisions

### Use category-transition webhooks

**Choice:** Deliver category-transition webhooks rather than per-score events or periodic polling.

**Rationale:** This matches the stated trigger for consumer review without producing notifications for irrelevant recalculations. Polling can introduce unnecessary traffic or stale views.

**Reconsider when:** Consumer workflows require intermediate score changes, existing delivery already meets the need, or measured transition delivery cannot meet the agreed timeliness.

## Risks / Trade-offs

Confirm the assumed consumer behavior and existing delivery before implementation; no delivery latency or production capability is guaranteed by this example.
