# cross-platform-controls Specification

## Purpose
TBD - created by archiving change zelda-portfolio-demo. Update Purpose after archive.
## Requirements
### Requirement: Unified input abstraction
The system SHALL expose game actions (move direction and an action/interact button)
through a single input layer so gameplay code is independent of the physical input
device.

#### Scenario: Same action from different devices
- **WHEN** the player triggers the interact action from a keyboard key, a gamepad
  button, or the on-screen action button
- **THEN** the game receives the same interact action regardless of source

### Requirement: Keyboard controls on desktop
The system SHALL support keyboard controls for movement and interaction on desktop.

#### Scenario: Move with keys
- **WHEN** the user presses the movement keys (e.g. WASD or arrow keys)
- **THEN** the character moves in the corresponding direction

#### Scenario: Interact key
- **WHEN** the user presses the designated action key (e.g. Space or E)
- **THEN** the interact action fires

### Requirement: On-screen touch controls
The system SHALL provide an on-screen virtual joystick and an action button on touch
devices, positioned for comfortable thumb reach and not obscuring key content.

#### Scenario: Virtual joystick movement
- **WHEN** the user drags the on-screen joystick on a touch device
- **THEN** the character moves in the dragged direction with magnitude proportional
  to the drag distance

#### Scenario: On-screen action button
- **WHEN** the user taps the on-screen action button
- **THEN** the interact action fires

#### Scenario: Multi-touch move and act
- **WHEN** the user holds the joystick with one thumb and taps the action button
  with the other
- **THEN** both inputs are registered simultaneously without one canceling the other

### Requirement: Optional gamepad support
The system SHALL accept input from a connected gamepad when available.

#### Scenario: Gamepad connected
- **WHEN** a gamepad is connected and its stick and buttons are used
- **THEN** the character moves and interacts accordingly

