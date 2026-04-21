## ADDED Requirements

### Requirement: User can record an expense
The system SHALL allow recording an expense with a description, a positive numeric amount, and the participant who paid.

#### Scenario: Add valid expense
- **WHEN** the user provides a non-empty description, a positive amount, and selects a payer, then confirms
- **THEN** the expense appears in the expense list and the form resets to empty

#### Scenario: Zero or negative amount rejected
- **WHEN** the user submits an amount ≤ 0
- **THEN** the system SHALL display an inline error and not add the expense

#### Scenario: Missing description rejected
- **WHEN** the user submits with an empty description
- **THEN** the system SHALL display an inline error and not add the expense

#### Scenario: No payer selected rejected
- **WHEN** the user submits without selecting a payer
- **THEN** the system SHALL display an inline error and not add the expense

### Requirement: Expenses are split equally among all participants
The system SHALL assume every expense is divided equally among all current participants.

#### Scenario: Equal split applied
- **WHEN** an expense of amount A is added with N participants
- **THEN** each participant's share SHALL equal A / N (rounded to two decimal places)

### Requirement: User can delete an expense
The system SHALL allow removing any previously recorded expense.

#### Scenario: Delete expense
- **WHEN** the user deletes an expense
- **THEN** the expense is removed from the list and the debt summary updates accordingly

### Requirement: Expense list is visible during entry
The system SHALL display all recorded expenses on the expense entry view.

#### Scenario: List reflects current state
- **WHEN** one or more expenses exist
- **THEN** each expense SHALL show its description, amount, and payer name
