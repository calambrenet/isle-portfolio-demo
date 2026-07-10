## Why

The `zelda-portfolio-demo` currently renders **procedural placeholder geometry**
(capsules, boxes, cones). It reads as a prototype. Swapping in real low-poly CC0
models — an animated character plus houses and trees — is the single biggest visual
upgrade and makes the island feel like an actual place, while keeping the cel-shaded
"inspired-by-BotW" look and a clean license (no Nintendo IP).

We also need this to be **repeatable and documented**: a scripted way to pull the
assets and a clear place to drop them, so the site can grow beyond the demo without
hand-managing binaries.

## What Changes

- Add an **asset pipeline**: a `npm run fetch-assets` script driven by a
  `assets.manifest.json` that downloads `.glb` models into `public/assets/` and
  writes a credits file. Supports both direct URLs and the Poly Pizza API.
- Source models from **Poly Pizza** (which hosts **Quaternius** and **Kenney** CC0
  packs): an animated humanoid character (idle/walk/run) and low-poly houses + trees.
- Extend `AssetLoader` usage so `main.js` loads the real models before starting.
- Replace the placeholder **player** with the skinned CC0 character driven by an
  `AnimationMixer` (idle ⇄ walk/run blending), keeping the existing kinematic
  movement and collision.
- Replace placeholder **houses and trees** in `Village`/`Island` with cloned glTF
  models, positioned on the existing collider layout.
- **Cel-shade imported models**: traverse loaded meshes and convert their materials to
  `MeshToonMaterial` (preserving color/texture) + optional outline, so real assets
  match the current toon look.
- **Graceful fallback**: if assets are missing (fetch not run / offline), the demo
  keeps working with the current procedural placeholders — nothing breaks.
- Add `public/assets/CREDITS.md` listing each model, author, source, and license.

## Capabilities

### New Capabilities
- `asset-pipeline`: sourcing, fetching, loading, cel-shade conversion, graceful
  placeholder fallback, and license/credits tracking for real 3D assets.

### Modified Capabilities
<!-- None archived yet: player-controller and game-world specs still live in the
     zelda-portfolio-demo change. This change adds asset-pipeline behavior on top and
     does not alter their normative requirements (movement, collision, dialogue are
     unchanged). -->

## Impact

- **New files**: `scripts/fetch-assets.mjs`, `assets.manifest.json`,
  `public/assets/*.glb` (downloaded, git-ignored or committed per size),
  `public/assets/CREDITS.md`.
- **Modified files**: `package.json` (script), `src/main.js` (load manifest),
  `src/entities/Player.js` (skinned model + mixer), `src/world/Village.js` &
  `src/world/Island.js` (glTF instances), `src/core/toon.js` (material conversion
  helper).
- **New env (optional)**: `POLY_PIZZA_KEY` for the API download mode.
- **Licensing**: all chosen assets are CC0; credits recorded regardless.
- **Bundle/runtime**: real models increase asset download size — mitigated by
  low-poly CC0 models, existing Draco support, and the loading screen.
