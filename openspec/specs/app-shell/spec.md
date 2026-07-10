# app-shell Specification

## Purpose
TBD - created by archiving change zelda-portfolio-demo. Update Purpose after archive.
## Requirements
### Requirement: Full-viewport responsive canvas
The system SHALL render the 3D experience into a canvas that fills the entire
browser viewport and adapts to any screen size or orientation on both desktop and
mobile devices.

#### Scenario: Desktop window resize
- **WHEN** the user resizes the desktop browser window
- **THEN** the canvas resizes to fill the viewport and the camera aspect ratio and
  projection matrix update so the scene is not stretched or distorted

#### Scenario: Mobile orientation change
- **WHEN** a mobile user rotates the device between portrait and landscape
- **THEN** the canvas and camera update to the new dimensions within one frame and
  the scene remains correctly framed

### Requirement: Asset loading screen with progress
The system SHALL display a loading screen while 3D assets are downloading and SHALL
only start the interactive experience once required assets are ready.

#### Scenario: Assets still loading
- **WHEN** the page is opened and models/textures have not finished downloading
- **THEN** a loading screen is shown with a visible progress indication and the game
  loop does not accept player input

#### Scenario: Assets finished loading
- **WHEN** all required assets have finished loading
- **THEN** the loading screen is dismissed and the player gains control of the
  character

### Requirement: Device-appropriate input mode
The system SHALL detect whether the device is touch-primary and select the matching
control scheme automatically.

#### Scenario: Touch device detected
- **WHEN** the experience boots on a touch-primary device
- **THEN** the on-screen touch controls overlay is displayed

#### Scenario: Desktop device detected
- **WHEN** the experience boots on a non-touch device with a keyboard
- **THEN** the on-screen touch controls are hidden and keyboard input is active

### Requirement: Performance scaling
The system SHALL target an interactive frame rate on mid-range mobile hardware by
constraining rendering cost.

#### Scenario: High device pixel ratio
- **WHEN** the device reports a pixel ratio greater than 2
- **THEN** the renderer caps the effective pixel ratio to preserve frame rate

#### Scenario: Sustained low frame rate
- **WHEN** rendering cannot sustain the interactive frame-rate target
- **THEN** the system reduces a quality parameter (e.g. pixel ratio or draw distance)
  to recover performance

