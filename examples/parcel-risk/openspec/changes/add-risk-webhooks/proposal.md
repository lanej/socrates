# Proposal

## Why

Subscribers may act on stale parcel-risk classifications. In this illustrative inquiry, the operator reports that actionable category changes trigger review, whereas score-only recalculations do not.

Success means a subscriber can learn about category changes without polling or receiving score-only notifications. Actual consumer behavior, existing delivery and required timeliness must be established before authorizing a production implementation.

## What Changes

Expose an event for an actionable category transition and suppress notifications for score-only recalculations.

## Capabilities

### New Capabilities

### Modified Capabilities

- `parcel-risk`: Add actionable category-transition notifications.

## Impact

Classification consumers and the notification interface. This is an illustrative change, not an approved production deployment.
