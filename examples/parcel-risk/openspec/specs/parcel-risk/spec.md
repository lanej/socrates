# Parcel risk

## Purpose

Expose parcel-risk classifications so subscribers can decide when to review a parcel and take an appropriate action.

## Requirements

### Requirement: Expose current classification
The classification interface MUST return the parcel identifier and its current risk category.

#### Scenario: Retrieve an assessed parcel
- **WHEN** a subscriber retrieves the classification for an assessed parcel
- **THEN** the result contains that parcel identifier and its current risk category
