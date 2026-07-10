# collision-debug Specification

## Purpose
TBD - created by archiving change collision-debug. Update Purpose after archive.
## Requirements
### Requirement: Toggle collider overlay with a key combination
The system SHALL show or hide a collision-debug overlay when a designated key
combination is pressed, and SHALL keep it hidden by default.

#### Scenario: Enable overlay
- **WHEN** the developer presses the debug key combination while it is hidden
- **THEN** the collider wireframes become visible

#### Scenario: Disable overlay
- **WHEN** the developer presses the debug key combination while it is shown
- **THEN** the collider wireframes are hidden again

#### Scenario: Off by default
- **WHEN** the game loads
- **THEN** no collider wireframes are shown

### Requirement: Draw all map colliders
The system SHALL draw a wireframe box for every collision box used by movement
(buildings, trees, campfire, enemy).

#### Scenario: Boxes match colliders
- **WHEN** the overlay is visible
- **THEN** each collider box is drawn as a wireframe at the collider's position and size

### Requirement: Draw boundary and player radius
The system SHALL also draw the island boundary and the player's collision radius.

#### Scenario: Boundary and radius shown
- **WHEN** the overlay is visible
- **THEN** the island boundary circle and a circle for the player's collision radius
  are drawn

### Requirement: Live update
The system SHALL update the debug shapes so moving colliders are shown at their current
position while the overlay is visible.

#### Scenario: Enemy box follows
- **WHEN** the overlay is visible and the enemy moves
- **THEN** the enemy's wireframe box follows the enemy

