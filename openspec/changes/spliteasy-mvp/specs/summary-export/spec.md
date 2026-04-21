## ADDED Requirements

### Requirement: User can view the debt summary
The system SHALL display the full list of simplified settlements on the summary view.

#### Scenario: Settlements displayed
- **WHEN** the user navigates to the summary view
- **THEN** each settlement SHALL be shown as "X owes Y $amount"

#### Scenario: No debts message
- **WHEN** all balances are zero
- **THEN** the system SHALL display a message indicating that no payments are needed

### Requirement: User can export the summary as plain text
The system SHALL generate a downloadable `.txt` file containing the group name, participants, expense list, and settlement list.

#### Scenario: Text export download
- **WHEN** the user clicks "Export as Text"
- **THEN** the browser SHALL download a `.txt` file with the full summary

#### Scenario: Text content is human-readable
- **WHEN** the text file is opened
- **THEN** it SHALL list each expense (description, amount, payer) and each settlement ("X owes Y $amount"), one per line

### Requirement: User can export the summary as a PDF
The system SHALL generate a downloadable `.pdf` file with the same content as the text export, formatted for readability.

#### Scenario: PDF export download
- **WHEN** the user clicks "Export as PDF"
- **THEN** the browser SHALL download a `.pdf` file without requiring a server request

#### Scenario: PDF includes group header
- **WHEN** the PDF is opened
- **THEN** it SHALL include a title with the app name and the list of participants at the top

### Requirement: Export is available only when settlements exist or expenses exist
The system SHALL enable export controls only when there is content to export.

#### Scenario: Export disabled with no data
- **WHEN** no expenses have been recorded
- **THEN** export buttons SHALL be disabled
