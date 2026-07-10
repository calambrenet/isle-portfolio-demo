# village-campfire Specification

## Purpose
TBD - created by archiving change village-campfire. Update Purpose after archive.
## Requirements
### Requirement: Campfire replaces the central placeholder
The system SHALL render a low-poly campfire at the village centre in place of the
previous grey cylinder.

#### Scenario: Village centre shows a campfire
- **WHEN** the village loads
- **THEN** a campfire (logs, ring of stones, flames) is shown at the centre and the
  grey cylinder is no longer present

### Requirement: Flickering flames
The system SHALL animate the flames so they flicker rather than staying static.

#### Scenario: Flames animate
- **WHEN** the scene is running
- **THEN** the flame meshes change subtly over time (scale/height/position) to read as
  fire

### Requirement: Warm light
The system SHALL emit a warm light from the campfire.

#### Scenario: Fire glow
- **WHEN** the campfire is present
- **THEN** a warm-colored light illuminates the area around it

### Requirement: Campfire collision
The system SHALL prevent the player from walking through the campfire.

#### Scenario: Player walks into the fire
- **WHEN** the player moves against the campfire
- **THEN** movement into it is blocked, consistent with other village obstacles

### Requirement: Consistent cel-shaded style
The system SHALL render the campfire in the project's toon style so it matches the rest
of the scene.

#### Scenario: Style matches
- **WHEN** the campfire is rendered
- **THEN** its solid parts use the toon material look consistent with the village and
  props

