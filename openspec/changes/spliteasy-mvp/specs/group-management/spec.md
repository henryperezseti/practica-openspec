## ADDED Requirements

### Requirement: User can create a group with participants
The system SHALL allow a user to name two or more participants before proceeding to expense entry.

#### Scenario: Add a participant
- **WHEN** the user types a name into the participant input and confirms
- **THEN** the participant appears in the participants list and the input is cleared

#### Scenario: Duplicate name rejected
- **WHEN** the user submits a name that already exists in the list (case-insensitive)
- **THEN** the system SHALL display an inline error and not add the duplicate

#### Scenario: Empty name rejected
- **WHEN** the user submits an empty or whitespace-only name
- **THEN** the system SHALL display an inline error and not add the entry

#### Scenario: Proceed to expenses
- **WHEN** the group has at least two participants
- **THEN** the "Next" button SHALL be enabled and navigate to the expense entry view

#### Scenario: Fewer than two participants blocks navigation
- **WHEN** the group has fewer than two participants
- **THEN** the "Next" button SHALL be disabled

### Requirement: User can remove a participant before expenses are recorded
The system SHALL allow removing a participant from the list while no expenses have been entered yet.

#### Scenario: Remove participant
- **WHEN** the user removes a participant and no expenses exist
- **THEN** the participant is removed from the list immediately

#### Scenario: Removal disabled once expenses exist
- **WHEN** at least one expense has been recorded
- **THEN** participant removal controls SHALL be hidden or disabled to prevent inconsistent state
