## Why

A standard portfolio page is easy to ignore. Presenting the freelance developer's
profile as an explorable 3D island — where visitors walk a character to a village
and talk to NPCs to learn who I am, what I do, and my work — turns the portfolio
into a memorable interactive experience that showcases technical skill by being
built with real-time 3D on the web.

This change plans a **demo**: a small but complete vertical slice (one island, one
village, a handful of NPCs) that runs smoothly in a desktop browser and on mobile,
with on-screen touch controls. The full plan is captured as reference documentation.

## What Changes

- New browser-based 3D game built with **Three.js** (WebGL), served as the personal
  landing page.
- A single explorable **island** scene with a small **village** area.
- A controllable **player character** using Zelda-style controls: move + camera
  follow, with an interaction/action button to talk.
- Several **NPCs** placed around the village. Approaching one and pressing the
  action button opens a **dialogue box**; the conversation delivers the portfolio
  content (identity, role, services, selected work, contact).
- **Cross-platform input**: keyboard (and optional gamepad) on desktop; an on-screen
  **virtual joystick + action button** overlay on touch devices, auto-detected.
- **Responsive app shell**: full-viewport canvas that adapts to desktop and mobile,
  a loading screen while 3D assets stream in, and graceful performance scaling.
- Graphics use **free CC0 assets** (glTF models, textures) to keep the demo fast to
  build and legally clean.

## Capabilities

### New Capabilities
- `app-shell`: Responsive full-viewport canvas, asset loading/progress screen,
  device detection, and the render/update game loop that boots the experience.
- `game-world`: The 3D island scene — terrain, water, environment props, and the
  village layout with collidable buildings and boundaries.
- `player-controller`: Player character model, movement, animation states, camera
  follow, and collision against the world.
- `cross-platform-controls`: Unified input abstraction mapping keyboard/gamepad and
  on-screen touch controls (virtual joystick + action button) to game actions.
- `npc-dialogue`: NPC entities, proximity-based interaction prompts, and a dialogue
  UI that presents the portfolio content authored as conversations.

### Modified Capabilities
<!-- None: this is a greenfield project. -->

## Impact

- **New project scaffold**: build tooling (Vite), `package.json`, Three.js and
  supporting libraries (e.g. a virtual-joystick library such as `nipplejs`).
- **New dependencies**: `three`, `vite`, a touch-control library, and glTF loaders
  (bundled with Three.js addons).
- **Assets directory**: CC0 models/textures/audio committed or referenced.
- **Deployment**: static hosting (any CDN/static host); no backend required for the
  demo.
- **Performance**: must hold interactive frame rates on mid-range phones — drives
  choices on asset budgets, draw calls, and quality scaling.
