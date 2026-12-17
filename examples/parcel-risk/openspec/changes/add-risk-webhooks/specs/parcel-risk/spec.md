# Spec Delta

## ADDED Requirements

### Requirement: Report category transitions
For a subscribed parcel, the notifier MUST publish a category-transition event containing the parcel ID, previous category, new category and observation time whenever the actionable risk category changes.

#### Scenario: A category changes
- **WHEN** a subscribed parcel changes from low to high risk
- **THEN** the notification identifies that parcel, both risk categories and the observation time

### Requirement: Suppress score-only notifications
The notifier MUST NOT publish a category-transition notification when the risk score changes but the actionable category stays the same.

#### Scenario: A score changes within a category
- **WHEN** the risk score of a subscribed parcel changes without changing its category
- **THEN** no category-transition notification is published
