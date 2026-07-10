# intro-modal Specification

## Purpose
TBD - created by archiving change intro-modal. Update Purpose after archive.
## Requirements
### Requirement: Show intro modal after loading
The system SHALL display a centered intro modal immediately after the loading screen
finishes and before gameplay begins.

#### Scenario: Modal appears post-load
- **WHEN** the assets finish loading and the loading screen is dismissed
- **THEN** a centered modal is shown over the scene

#### Scenario: Not shown during loading
- **WHEN** assets are still loading
- **THEN** the intro modal is not shown (only the loading screen is)

### Requirement: Modal content
The system SHALL present, in the modal, a short description of the demo and the controls.

#### Scenario: About and controls visible
- **WHEN** the intro modal is open
- **THEN** it shows an about blurb describing the technical demo and its technologies,
  plus a list of desktop and touch controls

### Requirement: Dismiss to start
The system SHALL provide a control to dismiss the modal and start playing.

#### Scenario: Start button
- **WHEN** the user activates the start button
- **THEN** the modal closes and gameplay input resumes

### Requirement: Input paused while open
The system SHALL pause gameplay input while the modal is open, and resume it on dismiss.

#### Scenario: No input behind the modal
- **WHEN** the intro modal is open
- **THEN** movement, attacks, and dialogue do not respond to input, while the scene
  still renders behind the modal

#### Scenario: Input resumes
- **WHEN** the modal is dismissed
- **THEN** movement, attacks, and dialogue respond normally again

### Requirement: Consistent visual style
The system SHALL style the modal consistently with the existing overlays/cards.

#### Scenario: Matches the UI
- **WHEN** the modal is shown
- **THEN** it uses the project's existing card/overlay look (paper card on a dimmed
  backdrop), centered

