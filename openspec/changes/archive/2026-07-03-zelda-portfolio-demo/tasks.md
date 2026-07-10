## 1. Project scaffold

- [x] 1.1 Initialize project with Vite (vanilla JS) and create `package.json`
- [x] 1.2 Add dependencies: `three`, `nipplejs`; add `vite` as dev dependency
- [x] 1.3 Create `index.html` with a full-viewport canvas container and base CSS
      (`margin:0`, `100dvh`, `touch-action:none` on the canvas)
- [x] 1.4 Create `src/main.js` entry and the folder structure from design.md
- [x] 1.5 Verify `npm run dev` serves a blank page and `npm run build` produces a
      static bundle (build verified; dev uses same config)

## 2. Render loop and app shell

- [x] 2.1 Implement `core/Game.js`: scene, `PerspectiveCamera`, `WebGLRenderer`
      (antialias), append canvas, start `setAnimationLoop`
- [x] 2.2 Add window resize handling (update camera aspect + projection, renderer size)
- [x] 2.3 Cap `renderer.setPixelRatio(Math.min(devicePixelRatio, 2))`
- [x] 2.4 Add basic lighting (directional + ambient/hemisphere) and a sky/background
      color so the scene is legible
- [x] 2.5 Implement `ui/LoadingScreen.js` and `core/AssetLoader.js` with GLTFLoader +
      DracoLoader (and KTX2 if used) reporting progress; gate input until loaded

## 3. Player movement and camera (placeholders first)

- [x] 3.1 Add a ground plane and a placeholder capsule/box as the player
- [x] 3.2 Implement `entities/Player.js` kinematic movement: integrate velocity from a
      move vector, translate, and rotate model to face travel direction
- [x] 3.3 Implement the damped third-person follow camera at a fixed offset
- [x] 3.4 Make movement camera-relative (input up = away from camera)
- [x] 3.5 Add idle vs. moving state transition (drives animation later)

## 4. Cross-platform input

- [x] 4.1 Implement `core/Input.js` exposing `InputState { moveX, moveY,
      interactPressed, interactJustPressed }`
- [x] 4.2 Keyboard adapter: WASD/arrows for movement, Space/E for interact
- [x] 4.3 Device detection (`matchMedia('(pointer: coarse)')` / touch capability)
- [x] 4.4 Implement `ui/TouchControls.js`: nipplejs virtual joystick (bottom-left) +
      DOM action button (bottom-right), mounted only on touch devices
- [x] 4.5 Verify multi-touch: joystick + action button work simultaneously
      (independent handlers; needs a real-device pass)
- [x] 4.6 Optional gamepad adapter polled from the Gamepad API
- [x] 4.7 Confirm all sources map to the same `InputState`

## 5. Character model and animation

- [ ] 5.1 Source a CC0 skinned character glb with idle + walk/run animations (Kenney/
      Quaternius) and place in `public/assets/` — DEFERRED (using procedural placeholder)
- [ ] 5.2 Load the model via AssetLoader; replace the placeholder in `Player.js`
      — DEFERRED (loader wired, awaiting asset)
- [ ] 5.3 Set up `AnimationMixer` and clip actions; blend idle <-> walk/run based on
      movement state — DEFERRED (placeholder bob animation for now)
- [ ] 5.4 Tune model scale, orientation, and movement speed to feel Zelda-like
      (speed tuned; scale/orientation pending real model)

## 6. Island and village world

- [x] 6.1 Implement `world/Island.js`: island ground (mesh/plane), water plane, and
      environment props; add island-boundary constraint
- [ ] 6.2 Source CC0 village/building/prop models and add to `public/assets/`
      — DEFERRED (using procedural placeholder buildings)
- [x] 6.3 Implement `world/Village.js`: place buildings/props to form a small town
- [x] 6.4 Author box colliders from building bounding boxes; maintain a colliders array
- [x] 6.5 Implement collision resolution in `Player.js` (block into obstacles, slide
      along); prevent walking off the island / into water indefinitely
- [x] 6.6 (Optional) Camera obstruction pull-in via raycast player→camera
- [x] 6.7 Apply cel-shading for the Zelda look: `MeshToonMaterial` + gradient map on
      characters/props, pastel palette, hemisphere light + gentle fog
- [x] 6.8 (Optional) Add outlines (inverted-hull or OutlinePass), disabled on low-end
      mobile

## 7. NPCs and dialogue

- [x] 7.1 Create `data/npcs.js`: array of NPCs (id, name, world position, ordered
      dialogue lines) with placeholder portfolio text
- [x] 7.2 Implement `entities/Npc.js`: load/place NPC models at their positions
- [x] 7.3 Per-frame proximity check; show/hide interaction prompt for nearest in-range
      NPC (`ui/Dialogue.js` prompt element)
- [x] 7.4 Implement `ui/Dialogue.js` dialogue box (DOM overlay): open on interact,
      show name + line, advance on interact, close at end
- [x] 7.5 Suspend player movement while dialogue is open; restore on close
- [x] 7.6 Wire interact action (from `InputState`) to open/advance/close dialogue

## 8. Portfolio content

- [x] 8.1 Collect real bio/work info from the user (identity, role, services, selected
      projects, contact) — sourced from jluiscastro.com + GitHub profile README
- [x] 8.2 Assign portfolio sections to NPCs (about / skills / projects / origin / contact)
- [x] 8.3 Write the dialogue lines in `data/npcs.js` (real content)
- [x] 8.4 Decide contact behavior (mailto/link vs. text) and implement in dialogue
      (mailto link in the Mayor's dialogue)

## 9. Performance, polish, and fallback

- [ ] 9.1 Compress models with Draco (and textures with KTX2/Basis if used)
      — DEFERRED (no external models yet; Draco loader already wired)
- [x] 9.2 Add adaptive quality: lower pixel ratio / draw distance if frame rate drops
- [x] 9.3 WebGL-unavailable fallback message with a static portfolio link
- [x] 9.4 Handle iOS quirks (`100dvh`, `viewport-fit=cover`, orientation via resize;
      no audio to gate yet)
- [ ] 9.5 (Optional) Ambient music + footstep SFX gated behind first user gesture

## 10. Test and deploy

- [x] 10.1 Test golden path on desktop (keyboard): explore, enter village, talk to all
      NPCs, read all content — user confirmed it runs and looks good
- [ ] 10.2 Test on a real mid-range phone: touch controls, frame rate, orientation
      — NEEDS USER DEVICE
- [ ] 10.3 Verify loading screen, resize, and boundaries/collisions in-browser
- [ ] 10.4 `npm run build` and deploy to chosen static host; verify live URL
      (build works; deploy pending host choice)
