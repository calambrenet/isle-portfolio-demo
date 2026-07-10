# pause-menu Specification

## Purpose
TBD - created by archiving change pause-menu. Update Purpose after archive.
## Requirements
### Requirement: Escape opens the modal and pauses
The system SHALL open the intro modal and pause gameplay when the Escape key is pressed
during play.

#### Scenario: Pause with Escape
- **WHEN** the player presses Escape while playing
- **THEN** the intro modal is shown and gameplay input is paused

#### Scenario: Ignored while already paused
- **WHEN** the modal is already open and the player presses Escape
- **THEN** nothing additional happens (no re-trigger)

### Requirement: Button label reflects context
The system SHALL label the modal button "Continuar" when opened as a pause menu, and
"Comenzar" when shown at initial boot.

#### Scenario: Pause label
- **WHEN** the modal is opened via Escape
- **THEN** the button reads "Continuar"

#### Scenario: Boot label
- **WHEN** the modal is shown right after loading at startup
- **THEN** the button reads "Comenzar"

### Requirement: Resume on dismiss
The system SHALL resume gameplay when the modal is dismissed from the pause menu.

#### Scenario: Continue
- **WHEN** the player activates the "Continuar" button
- **THEN** the modal closes and gameplay input resumes

