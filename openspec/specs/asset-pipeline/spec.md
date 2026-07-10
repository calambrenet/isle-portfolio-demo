# asset-pipeline Specification

## Purpose
TBD - created by archiving change integrate-real-assets. Update Purpose after archive.
## Requirements
### Requirement: Manifest-driven asset fetch script
The system SHALL provide a `npm run fetch-assets` script that downloads 3D model
files declared in a manifest into `public/assets/`.

#### Scenario: Fetch from direct URLs
- **WHEN** the manifest lists entries with a direct `.glb` URL and the script is run
- **THEN** each file is downloaded and saved under `public/assets/` with the declared
  filename

#### Scenario: Fetch via Poly Pizza API
- **WHEN** a manifest entry specifies a Poly Pizza model id and `POLY_PIZZA_KEY` is set
- **THEN** the script resolves the model's GLB download URL through the API and saves
  the file

#### Scenario: Missing source
- **WHEN** a download fails or an entry lacks a resolvable URL/key
- **THEN** the script reports which asset failed and continues with the rest, exiting
  non-zero, without corrupting already-downloaded files

### Requirement: License and credits tracking
The system SHALL record the author, source, and license of every fetched asset.

#### Scenario: Credits generated
- **WHEN** the fetch script completes
- **THEN** a `public/assets/CREDITS.md` is written listing each model's name, author,
  source URL, and license

### Requirement: Load real models with progress
The system SHALL load the fetched models through the existing loading screen before
gameplay starts, reporting progress.

#### Scenario: Assets present
- **WHEN** the declared model files exist and the page loads
- **THEN** the loading screen shows real progress and gameplay starts only after the
  models finish loading

### Requirement: Cel-shade imported models
The system SHALL convert imported model materials to the toon look so real assets
match the cel-shaded style.

#### Scenario: Material conversion
- **WHEN** a glTF model is loaded
- **THEN** its meshes are rendered with a toon/banded material derived from the
  original color/texture (and optional outline), consistent with the placeholder art

### Requirement: Animated character playback
The system SHALL drive the player character with its embedded animation clips.

#### Scenario: Movement-driven animation
- **WHEN** the character is moving versus idle
- **THEN** the corresponding walk/run and idle clips play and blend via an
  `AnimationMixer`, replacing the placeholder bob animation

### Requirement: Graceful fallback without assets
The system SHALL keep running with procedural placeholders when model files are absent.

#### Scenario: Assets not fetched
- **WHEN** the model files are missing (fetch not run or offline)
- **THEN** the demo still loads and is playable using the existing placeholder
  geometry, without runtime errors

