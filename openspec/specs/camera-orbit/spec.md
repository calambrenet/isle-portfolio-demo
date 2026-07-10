# camera-orbit Specification

## Purpose
TBD - created by archiving change camera-orbit. Update Purpose after archive.
## Requirements
### Requirement: Horizontal camera orbit with right-button drag
The system SHALL rotate the follow camera horizontally around the character while the
right mouse button is held and the pointer is dragged.

#### Scenario: Drag right
- **WHEN** the user holds the right mouse button and drags the pointer to the right
- **THEN** the camera orbits horizontally around the character in the corresponding
  direction

#### Scenario: Drag left
- **WHEN** the user holds the right mouse button and drags the pointer to the left
- **THEN** the camera orbits horizontally in the opposite direction

#### Scenario: Release
- **WHEN** the user releases the right mouse button
- **THEN** the camera stops orbiting and holds the current orientation

### Requirement: Horizontal only
The system SHALL ignore vertical drag while orbiting; only the horizontal component
changes the camera.

#### Scenario: Vertical drag ignored
- **WHEN** the user drags up or down with the right button held
- **THEN** the camera height/pitch does not change

### Requirement: Suppress context menu
The system SHALL prevent the browser context menu from appearing on the game canvas.

#### Scenario: Right-click on canvas
- **WHEN** the user right-clicks (or finishes a right-drag) on the game canvas
- **THEN** no browser context menu appears

### Requirement: Compatibility with zoom and occlusion
The system SHALL apply orbit together with the existing zoom and obstruction pull-in.

#### Scenario: Orbit while zoomed
- **WHEN** the user has zoomed in/out and orbits the camera
- **THEN** the camera keeps the chosen zoom distance, orbits around the character, and
  still pulls in when an obstacle blocks the view

#### Scenario: Movement follows orbit
- **WHEN** the user orbits the camera and then moves the character forward
- **THEN** "forward" is relative to the new camera orientation

