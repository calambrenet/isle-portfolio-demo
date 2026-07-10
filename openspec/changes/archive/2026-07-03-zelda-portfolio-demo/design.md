## Context

The personal landing page will be a browser-based 3D game: a Zelda: Breath of the
Wild–inspired island where visitors control a character, walk into a village, and
talk to NPCs to learn about the freelance developer. The output of this planning is a
**demo** (vertical slice), and this document is the reference to build from.

Confirmed constraints (agreed with the user):
- **True 3D** (not 2D/isometric) with a free follow camera — the BotW feel is a hard
  requirement.
- Must run well in a **desktop browser and on mobile**. Mobile needs **on-screen
  visual controls** (virtual joystick + action button).
- Graphics from **free CC0 assets** (glTF models, textures) — no custom art for the
  demo.
- Static hosting, **no backend**.

Current state: greenfield. The repo has an `openspec/` planning area but no
application code yet.

## Goals / Non-Goals

**Goals:**
- A single explorable 3D island with a small village that loads fast and holds an
  interactive frame rate on mid-range phones.
- Zelda-style third-person movement with a follow camera and smooth idle/walk
  animation.
- One input abstraction that maps keyboard/gamepad (desktop) and a touch overlay
  (mobile) to the same game actions.
- Proximity-based NPC dialogue whose text is data-driven, delivering the portfolio
  content (identity, role, services, work, contact).
- Clean project scaffold (Vite + Three.js) that is easy to extend beyond the demo.

**Non-Goals:**
- Physics simulation beyond simple collision (no ragdoll, no rigid-body engine).
- Combat, inventory, quests, day/night cycle, weather, or save games.
- Multiplayer or any backend/database.
- Photorealistic graphics or a large open world — one island only.
- Level editor or in-browser content authoring UI (content is edited in source data).

## Decisions

### Rendering: Three.js + WebGL, bundled with Vite
Use **Three.js** (WebGL renderer) as the 3D engine and **Vite** as the dev
server/bundler. Three.js is the web's standard 3D library with the largest ecosystem,
first-class glTF support, and abundant examples; Vite gives fast HMR and simple static
builds.
- *Alternative — Babylon.js*: more batteries-included (physics, GUI), but heavier and
  the user explicitly chose Three.js.
- *Alternative — react-three-fiber*: ergonomic React wrapper, but adds React overhead
  and indirection not needed for a single-scene demo. Keep plain Three.js; revisit if
  UI complexity grows.
- Target **WebGLRenderer** (not WebGPU) for the broadest mobile compatibility today.

### Character controller: kinematic, not physics-engine
Move the character kinematically: integrate a velocity from input each frame, then
resolve collisions with simple volumes (bounding capsule vs. box/sphere colliders, or
raycasts down for ground and forward for walls). Rotate the model to face travel
direction. This is cheap, predictable, and enough for walking around a village.
- *Alternative — full physics (Rapier/cannon-es)*: overkill for the demo, larger
  bundle, harder to tune; deferred to Non-Goals.

### Camera: damped third-person follow
A follow camera at a fixed offset behind/above the character, smoothed with
`damping`/lerp so it eases toward the target. Optional simple obstruction handling via
a raycast from character to camera to pull in on clipping. Avoid `OrbitControls` for
gameplay (it's an editor-style control); OrbitControls may be used only during
development for debugging.

### Input abstraction: one InputState, three sources
Define a single `InputState { moveX, moveY, interactPressed, interactJustPressed }`
polled by the game loop. Feed it from three adapters:
- **Keyboard** (WASD/arrows + Space/E) via `keydown`/`keyup`.
- **Touch overlay** via **nipplejs** for the virtual joystick, plus a DOM action
  button. nipplejs is a small, mature, dependency-free virtual-joystick library with
  multi-touch support.
- **Gamepad** (optional) via the Gamepad API polled each frame.
Device detection (`matchMedia('(pointer: coarse)')` / touch capability) decides
whether to mount the touch overlay. Movement is camera-relative so "up" always means
"away from camera."

### Assets: CC0 glTF, compressed — "inspired by", never copied
Source models/textures from CC0 packs (e.g. **Kenney**, **Quaternius**, Poly Pizza,
itch.io CC0). Prefer low-poly stylized models that fit the Zelda-ish look and keep
draw calls/vertices low. Load with `GLTFLoader`; compress with **Draco** (geometry)
and optionally **KTX2/Basis** (textures) to shrink download size. A skinned,
animated character glb (idle + walk/run clips) drives the `AnimationMixer`.

**Legal/IP direction (hard rule):** the BotW *feel* is achieved through original,
CC0/own art and rendering style — **never** by copying or making recognizable
derivatives of Nintendo IP (Link, the HUD, Hyrule, monsters, logos, etc.). This is a
public site that is the developer's professional brand, so takedown/copyright risk is
unacceptable. The "Zelda look" comes mostly from the **render style**, not the models
(see cel-shading decision below). If custom art is ever needed, generate original
concept art/textures from *style* prompts (e.g. "low-poly stylized cel-shaded
island") and model in Blender — do not feed BotW screenshots as reference.

### Rendering style: cel-shading via custom shader/toon material
Most of the recognizable "Zelda" impression is the **rendering**, not the geometry:
soft cel-shading (flat/banded lighting) plus outlines and a pastel palette. Apply this
on top of any CC0 model with:
- **Toon shading** — Three.js `MeshToonMaterial` with a gradient map for banded
  lighting (cheap, mobile-friendly), or a custom shader for finer control.
- **Outlines** — inverted-hull outline (duplicated back-face mesh scaled slightly, or
  the `OutlinePass` from postprocessing). Keep it simple/optional on low-end mobile.
- **Palette & atmosphere** — pastel colors, hemisphere light, gentle fog for the
  open-air look.
This is programmable in Three.js regardless of the source assets and is where the
style is most convincing, so it is prioritized over sourcing "Zelda-like" models.

### Scene composition & collision authoring
Compose the island from a ground mesh (or heightmap plane) plus placed props/buildings.
Author collision cheaply: derive box colliders from building bounding boxes and an
island-boundary check (radius or invisible walls) rather than mesh-accurate collision.
Keep an explicit array of colliders the controller tests against.

### Dialogue: data-driven, DOM/HTML UI overlay
NPC conversations live in a plain data structure (e.g. `npcs.js`/JSON): each NPC has an
id, name, world position, and an ordered list of dialogue lines. The dialogue box and
interaction prompt are **HTML/CSS DOM overlays** on top of the canvas (simpler and more
accessible/readable than in-canvas text, and trivially responsive). Interaction uses a
distance check each frame between player and NPCs; the nearest in-range NPC is the
target. Opening dialogue suspends movement input; advancing/closing restores it.

### Project structure (proposed)
```
index.html
package.json
vite.config.js
public/assets/            # CC0 glTF models, textures, audio
src/
  main.js                 # boot: renderer, loop, wiring
  core/
    Game.js               # scene, camera, renderer, update loop
    AssetLoader.js        # GLTF/Draco/KTX2 + loading-screen progress
    Input.js              # InputState + keyboard/gamepad/touch adapters
  world/
    Island.js             # terrain, water, lighting, boundaries
    Village.js            # buildings/props placement + colliders
  entities/
    Player.js             # model, movement, animation, collision
    Npc.js                # NPC model + proximity + dialogue trigger
  ui/
    LoadingScreen.js
    TouchControls.js      # nipplejs joystick + action button
    Dialogue.js           # dialogue box + interaction prompt
  data/
    npcs.js               # portfolio content as dialogue
```

## Risks / Trade-offs

- **Mobile performance** → Cap `renderer.setPixelRatio` (≤2), use low-poly CC0
  assets, Draco/KTX2 compression, few dynamic lights, baked/simple lighting, and a
  small draw-distance/island. Add an adaptive quality step that lowers pixel ratio if
  frame rate drops.
- **Asset download size delays first interaction** → Compress models, show the
  loading screen with real progress, and keep the demo scene small; lazy-load
  non-critical props after first render if needed.
- **3D is more work than 2D** (user accepted this) → Contain scope to one island, one
  village, a handful of NPCs; reuse building/prop models; use placeholder primitives
  early to validate movement/camera/dialogue before final art.
- **Touch controls ergonomics / accidental multi-touch conflicts** → Use nipplejs
  (handles multi-touch), place joystick bottom-left and action bottom-right, size for
  thumbs, and set `touch-action: none` on the canvas to prevent browser gestures.
- **iOS Safari quirks** (audio autoplay, viewport `100vh`, pointer events) → Gate
  audio behind first user gesture, use `100dvh`/resize handling, test on real iOS.
- **WebGL not available / very old device** → Detect and show a friendly fallback
  message with a static portfolio link.
- **Camera clipping through walls** → Optional raycast pull-in; acceptable to keep
  simple for the demo and tune offsets so it rarely happens.

## Migration Plan

Greenfield, so "migration" = incremental build order (see tasks.md):
1. Scaffold Vite + Three.js, render an empty scene filling the viewport with resize
   handling and a loading screen.
2. Add a ground plane + lighting; add a placeholder capsule player with kinematic
   movement and the follow camera (validate feel first).
3. Add the input abstraction: keyboard, then nipplejs touch overlay, then optional
   gamepad.
4. Swap in the CC0 character model with idle/walk animation via AnimationMixer.
5. Build the island + village from CC0 props with box colliders and boundaries.
6. Add NPCs, proximity prompt, and the data-driven dialogue UI; author portfolio
   content.
7. Optimize (compression, pixel-ratio cap, adaptive quality) and test on desktop +
   real mobile; deploy to static hosting.

Rollback is trivial (static site); each step is independently demoable.

## Open Questions

- **Art direction (resolved)**: the look is **"inspired by" BotW, never copied** —
  original/CC0 art plus **cel-shading + outlines** for the Zelda feel; no Nintendo IP
  or BotW-referenced assets (see Decisions). Still open: which exact CC0 pack(s) for
  character + village to lock a consistent style (Kenney vs. Quaternius vs. mixed).
- **How many NPCs and what portfolio sections** each covers (e.g. Blacksmith = skills,
  Innkeeper = about, Merchant = projects, Mayor = contact)? Needs the real bio/work
  content from the user.
- **Audio**: include ambient music / footstep SFX in the demo, or defer?
- **Contact action**: should the "contact" NPC open a real mailto/link, or just show
  text in the demo?
- **Deployment target**: GitHub Pages, Netlify, Vercel, or other?
