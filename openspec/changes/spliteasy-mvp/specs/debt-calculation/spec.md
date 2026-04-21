## ADDED Requirements

### Requirement: System calculates net balances per participant
The system SHALL compute each participant's net balance as the total they paid minus their total share across all expenses.

#### Scenario: Positive balance means creditor
- **WHEN** a participant paid more than their share
- **THEN** their net balance SHALL be positive

#### Scenario: Negative balance means debtor
- **WHEN** a participant paid less than their share
- **THEN** their net balance SHALL be negative

#### Scenario: Zero expenses yields zero balances
- **WHEN** no expenses have been recorded
- **THEN** all balances SHALL be zero and the settlement list SHALL be empty

### Requirement: System simplifies debts using a greedy algorithm
The system SHALL reduce the settlement list to the minimum number of transactions by repeatedly pairing the largest creditor with the largest debtor.

#### Scenario: Simple two-person debt
- **WHEN** participant A paid $30 and participant B paid $0 in a two-person group
- **THEN** the settlement SHALL be "B owes A $15"

#### Scenario: Three-person simplification
- **WHEN** Alice paid $90, Bob paid $0, Carol paid $0 in a three-person group ($30 share each)
- **THEN** the settlements SHALL be "Bob owes Alice $30" and "Carol owes Alice $30"

#### Scenario: Already-settled group produces no transactions
- **WHEN** every participant's net balance is zero
- **THEN** the settlement list SHALL be empty

### Requirement: Settlement amounts are rounded to two decimal places
The system SHALL round each settlement amount to two decimal places to avoid floating-point display noise.

#### Scenario: Rounding applied
- **WHEN** a calculated settlement amount has more than two decimal places
- **THEN** the displayed and exported amount SHALL be rounded to two decimal places
