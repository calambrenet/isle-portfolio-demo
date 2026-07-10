# camera-zoom Specification

## Purpose
TBD - created by archiving change camera-zoom. Update Purpose after archive.
## Requirements
### Requirement: Mouse-wheel zoom
The system SHALL adjust the follow-camera distance to the character in response to
mouse-wheel input.

#### Scenario: Zoom in
- **WHEN** the user scrolls the wheel up (negative delta) over the game
- **THEN** the camera moves closer to the character

#### Scenario: Zoom out
- **WHEN** the user scrolls the wheel down (positive delta) over the game
- **THEN** the camera moves farther from the character

### Requirement: Clamped zoom range
The system SHALL keep the zoom distance within a minimum and maximum bound.

#### Scenario: Minimum distance
- **WHEN** the user keeps zooming in past the closest allowed distance
- **THEN** the camera stops at the minimum distance and does not clip into or through
  the character

#### Scenario: Maximum distance
- **WHEN** the user keeps zooming out past the farthest allowed distance
- **THEN** the camera stops at the maximum distance

### Requirement: Smoothed zoom
The system SHALL transition between zoom levels smoothly rather than instantly.

#### Scenario: Fluid change
- **WHEN** the zoom target changes from a wheel event
- **THEN** the camera distance eases toward the new target over subsequent frames

### Requirement: Page does not scroll
The system SHALL prevent wheel input over the game canvas from scrolling the page.

#### Scenario: Wheel over canvas
- **WHEN** the user scrolls the wheel while the pointer is over the game canvas
- **THEN** the page does not scroll and only the camera zoom changes

### Requirement: Compatibility with follow and occlusion
The system SHALL apply zoom on top of the existing follow camera and obstruction
pull-in without breaking them.

#### Scenario: Zoom while moving
- **WHEN** the character moves and the user has zoomed in or out
- **THEN** the camera keeps following at the chosen zoom distance and still pulls in
  when an obstacle blocks the view

### Requirement: Optional pinch-to-zoom on touch
Where pinch-to-zoom is enabled, the system SHALL adjust zoom via a two-finger pinch on
touch devices. This capability is optional and MAY be deferred.

#### Scenario: Pinch gesture
- **WHEN** the user pinches with two fingers on a touch device
- **THEN** the camera zooms in or out according to the pinch direction, within the
  same clamped range

