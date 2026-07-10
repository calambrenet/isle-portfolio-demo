## Context

`zelda-portfolio-demo` works but uses procedural placeholders. This change replaces
them with real **CC0 low-poly** models and adds a repeatable pipeline to fetch them.
Agreed with the user: source is **Quaternius + Kenney (CC0)**, delivered via a
**`npm run fetch-assets` script**. Constraint: I cannot download binaries here
(network commands are blocked), so the pipeline must be runnable by the user and must
degrade gracefully when assets are absent.

### Where the assets come from (verified sources)

**Poly Pizza** (https://poly.pizza) hosts Quaternius' and Kenney's CC0 packs as
individual `.glb` files and serves direct downloads from `https://static.poly.pizza/<UUID>.glb`.
Quaternius' page: https://poly.pizza/u/Quaternius (1400+ CC0 models).

Verified candidate model pages (CC0, Quaternius):
- Character (animated): https://poly.pizza/m/DgOCW9ZCRJ
- Animated Human: https://poly.pizza/m/c3Ibh9I3udk
- Animated Platformer Character: https://poly.pizza/m/kKtL4zvS3n
- House: https://poly.pizza/m/vZ1CLbWmSx
- Storage House: https://poly.pizza/m/d2ZQWcuhwR
- Fantasy House: https://poly.pizza/m/BH2XHWUNmF
- Tree: https://poly.pizza/m/aVOxaHRPWe
- Pine Tree: https://poly.pizza/m/gX8WmgkeEm
- Dead Tree: https://poly.pizza/m/n8FhMgMldD
- Ultimate Stylized Nature Pack (bundle): https://poly.pizza/bundle/Ultimate-Stylized-Nature-Pack-zyIyYd9yGr

Kenney (https://kenney.nl/assets) also offers CC0 kits (e.g. "Survival Kit",
"City Kit", "Nature Kit") as pack ZIPs; individual pieces can be exported to glTF.
Poly Pizza is preferred because it yields per-model `.glb` directly.

## Goals / Non-Goals

**Goals:**
- One command (`npm run fetch-assets`) that pulls the declared models into
  `public/assets/` and writes credits.
- Real animated character (idle/walk/run) driven by `AnimationMixer`.
- Real houses + trees instanced on the existing collider/positions.
- Imported models cel-shaded to match the current look.
- The demo remains playable with placeholders if assets are missing.

**Non-Goals:**
- Bundling a full 3D asset library or an in-app asset browser.
- Authoring/optimizing models in Blender (only light runtime processing).
- Changing movement, collision, camera, dialogue, or input behavior.
- Committing large binaries is optional — default is git-ignored + fetch on demand.

## Decisions

### Source & delivery: Poly Pizza per-model GLB, manifest-driven
Use a declarative `assets.manifest.json` as the single source of truth:
```json
{
  "assets": [
    {
      "file": "hero.glb",
      "name": "Character Animated",
      "author": "Quaternius",
      "license": "CC0",
      "page": "https://poly.pizza/m/DgOCW9ZCRJ",
      "url": "",            // direct static.poly.pizza/<uuid>.glb (fill or resolve)
      "polyPizzaId": "DgOCW9ZCRJ"
    }
  ]
}
```
Each entry carries provenance (name/author/license/page) plus a resolvable target.
This keeps URLs out of code and documents licensing in one place.

### Fetch script: two resolution modes + credits
`scripts/fetch-assets.mjs` (Node 22, ESM, no deps — uses global `fetch`):
- **Direct mode**: if `url` is set, download it.
- **API mode**: else if `polyPizzaId` is set and `process.env.POLY_PIZZA_KEY` exists,
  call the Poly Pizza API (v1.1, https://poly.pizza/docs/api/v1.1) to resolve the GLB
  URL, then download. (Free key; keeps the manifest portable without pasting UUIDs.)
- Writes each file to `public/assets/<file>`; on failure logs the asset and continues,
  exits non-zero.
- After all downloads, regenerates `public/assets/CREDITS.md` from the manifest.
- *Why a script over committing binaries*: keeps the repo light, makes swaps a
  one-line manifest edit, and documents sources. Committing the final `.glb` is still
  allowed (just run the script once and check them in).

*Alternative considered — pack ZIP download + extract*: Kenney/Quaternius ZIPs don't
have stable per-file URLs and need unzip/convert; rejected for scripting fragility.

### Loading: extend existing AssetLoader, keep the gate
`main.js` builds the manifest map (`{ hero: '/assets/hero.glb', house: '/assets/house.glb', ... }`)
and calls `loader.loadAll(map)`. AssetLoader already reports progress via
`LoadingManager` and supports Draco. Gameplay starts after load (unchanged gate).
Missing files resolve to "not loaded" so the game falls back to placeholders.

### Cel-shading imported models: material conversion helper
Add `toonify(object3d, { outline })` to `core/toon.js`: traverse the object, and for
every `Mesh` replace its material with a `MeshToonMaterial` that copies the source
`color` and `map` (texture), applying the shared gradient map; optionally add the
inverted-hull outline. This makes any imported PBR model match the toon look without
per-asset tweaking.

### Player: skinned model + AnimationMixer with fallback
`Player` gains an optional `model` param. When provided:
- Add the cloned/`toonify`-ed glTF scene instead of the capsule.
- Create `AnimationMixer`; map clips by fuzzy name (`/idle/i`, `/walk/i`, `/run/i`)
  from `gltf.animations`; crossfade idle ⇄ locomotion on the existing `moving` flag.
- `update()` advances the mixer with `dt`.
When no model is provided, keep the current capsule + bob (fallback path).
Movement, turning, speed, and collision are untouched.

### World: glTF instances on existing layout
`Village` and `Island` accept optional loaded models. When present, clone the house/
tree scene per placement (using `SkeletonUtils.clone` only if skinned; plain
`.clone()` otherwise), scale/orient to fit, `toonify`, and keep the SAME collider
boxes and positions already defined. When absent, build the current primitives.

### Character clip names
Quaternius animated characters embed multiple named clips. The mixer matches by
regex, and the manifest can note the exact clip names per model so tuning is data,
not code.

## Risks / Trade-offs

- **I can't fetch binaries here** → The script is user-run; the app falls back to
  placeholders so nothing blocks. Verified real source pages are listed above.
- **Direct `static.poly.pizza` UUIDs need resolving** → Two paths: paste the direct
  link (right-click the Download button) into `url`, or set `POLY_PIZZA_KEY` and let
  the script resolve by id. Manifest documents both.
- **Model scale/orientation/origin varies** → Normalize on load: recenter to feet at
  y=0, scale to a target height; expose per-asset scale in the manifest if needed.
- **Imported PBR materials look flat/dark under toon** → `toonify` copies base color
  + map and uses the shared gradient; tune light intensity if needed.
- **Animation clip names differ across models** → Fuzzy match + manifest-declared
  names; if none match, fall back to placeholder bob so the character still animates.
- **Skinned mesh cloning** → Use `three/addons/utils/SkeletonUtils.js` `clone()` for
  skinned models to avoid shared-skeleton bugs.
- **Bundle/download size** → Low-poly CC0 keeps files small; Draco already wired;
  loading screen covers latency.
- **License drift** → Only CC0 chosen; `CREDITS.md` records provenance even so.

## Migration Plan

1. Add `assets.manifest.json` with the character + a few houses/trees (CC0 pages
   above) and the `fetch-assets` npm script; generate `CREDITS.md`.
2. User runs `npm run fetch-assets` (direct URLs or `POLY_PIZZA_KEY`).
3. Add `toonify()`; wire `main.js` to load the manifest map with graceful-missing.
4. Swap `Player` to the skinned model + mixer behind the fallback.
5. Swap `Village`/`Island` to glTF instances behind the fallback.
6. Tune scale/orientation/lighting; verify placeholders still work when assets absent.
7. Decide whether to commit the `.glb` files or keep them fetched-on-demand.

Rollback: delete `public/assets/*.glb` (or the manifest) → app reverts to placeholders.

## Open Questions

- Commit the final `.glb` files to the repo, or keep them git-ignored and fetched?
- One character model for the player, and reuse recolored variants for NPCs, or
  distinct models per NPC?
- Which exact houses/trees to lock (the listed candidates) for a coherent village?
- Use the Poly Pizza **API key** flow, or paste **direct URLs** into the manifest?
