## 1. Asset manifest and fetch script

- [x] 1.1 Create `assets.manifest.json` with entries (file, name, author, license,
      page, url, polyPizzaId) for: 1 animated character, 3 house variants, 2 tree
      variants — seeded from the CC0 Poly Pizza pages in design.md
- [x] 1.2 Implement `scripts/fetch-assets.mjs` (Node ESM, global fetch): direct-URL
      mode + Poly Pizza API mode (`POLY_PIZZA_KEY`); save to `public/assets/<file>`
- [x] 1.3 On failure, log the failing asset and continue; exit non-zero
- [x] 1.4 Generate `public/assets/CREDITS.md` from the manifest after fetching
- [x] 1.5 Add `"fetch-assets": "node scripts/fetch-assets.mjs"` to `package.json`
- [x] 1.6 Document in the script how to fill `url` (copy download link) or set
      `POLY_PIZZA_KEY`

## 2. Cel-shade conversion for imported models

- [x] 2.1 Add `toonify(object3d, { outline })` to `src/core/toon.js`: traverse meshes,
      swap material to `MeshToonMaterial` preserving `color` + `map`, shared gradient
- [x] 2.2 Optionally add inverted-hull outline per mesh (skipped on skinned meshes)
- [x] 2.3 Add a normalize helper (recenter feet to y=0, scale to target height)

## 3. Loading integration with graceful fallback

- [x] 3.1 In `main.js`, build the manifest map and call `loader.loadOptional(map)`
- [x] 3.2 Treat missing/failed model files as "not loaded" (null, no throw); pass
      loaded models into Game
- [ ] 3.3 Verify the loading screen shows real progress with assets present
      — NEEDS USER (run fetch-assets, then dev)

## 4. Animated character

- [x] 4.1 Extend `Player` to accept an optional loaded character glTF
- [x] 4.2 Clone with `SkeletonUtils.clone` (skinned), `toonify`, normalize scale/orient
- [x] 4.3 Create `AnimationMixer`; match clips by regex (idle/walk/run) from
      `gltf.animations`; crossfade on the `moving` flag; advance mixer in `update`
- [x] 4.4 Keep the capsule + bob path when no model is provided (fallback)
- [ ] 4.5 Tune scale/orientation/speed so it reads well (defaults set: MODEL_HEIGHT,
      MODEL_YAW — final tuning needs the real model in-browser)

## 5. Village and island models

- [x] 5.1 Extend `Village` to instance house glTF models on the existing positions;
      `toonify` each; keep the current collider boxes
- [x] 5.2 Extend `Island` to instance tree glTF models on the existing tree positions;
      keep tree colliders
- [x] 5.3 Keep the primitive houses/trees when models are absent (fallback)
- [ ] 5.4 Verify collisions still line up with the new visuals — NEEDS USER (in-browser)

## 6. Polish, verification, and decisions

- [ ] 6.1 Tune lighting so toon-converted models read well (not flat/dark)
      — NEEDS USER (in-browser, with assets)
- [x] 6.2 `npm run build` passes; placeholder fallback works when assets absent
- [ ] 6.3 User runs `npm run fetch-assets` then `npm run dev`; verify character
      animates and village/trees render in-browser — NEEDS USER
- [x] 6.4 Decision: keep `.glb` git-ignored + fetched on demand (CREDITS.md tracked);
      `.gitignore` updated
- [x] 6.5 NPC models: distinct CC0 Quaternius characters per villager (npc1..npc5),
      loaded with idle animation + capsule fallback; drop files in public/assets/
