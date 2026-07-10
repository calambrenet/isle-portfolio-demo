# Isle — An Explorable 3D Portfolio Island

A small, self-contained **Three.js + Vite** demo: a *Breath of the Wild*–inspired
island you can walk around in the browser. Talk to the villagers, fight the
skeleton behind the town, and read a developer's portfolio delivered entirely
through in-game dialogue.

It's two things at once — a **playable portfolio** for José Luis Castro, and a
**tech demo** you're free to fork, reskin, and turn into your own. Everything
runs client-side with no build-time asset pipeline and no framework beyond
Three.js, so it's easy to read and easy to hack on.

---

## Highlights

- **Toon-shaded 3D world** — cel/toon materials, soft shadows, fog, and a warm
  BotW-style palette.
- **Third-person controls** — walk with WASD, orbit and zoom the camera, melee
  attack, and a cinematic two-shot camera that frames conversations (and pulls
  in when a house or tree is in the way).
- **NPC dialogue system** — five villagers whose lines *are* the portfolio.
  Dialogue is data-driven and can branch on game state (the mayor's lines change
  once the skeleton is defeated).
- **A little combat loop** — an enemy skeleton, an energy/health bar, a death
  cinematic, and respawn.
- **Works everywhere** — keyboard, mouse, gamepad, and on-screen touch controls
  (joystick + action button) on mobile.
- **Bilingual (EN/ES)** — a tiny i18n layer swaps UI and dialogue at runtime.
- **Graceful degradation** — missing 3D models fall back to procedural
  placeholders, adaptive quality lowers the pixel ratio if the frame rate drops,
  and browsers without WebGL get a plain-HTML fallback.

## Tech stack

| Area        | Choice                                    |
| ----------- | ----------------------------------------- |
| Rendering   | [Three.js](https://threejs.org)           |
| Build / dev | [Vite](https://vitejs.dev)                |
| Touch input | [nipplejs](https://github.com/yoannmoinet/nipplejs) |
| 3D models   | CC0 glTF (`.glb`) from Quaternius / Poly Pizza |
| Language    | Vanilla ES modules — no framework         |

---

## Getting started

Requires **Node 18+** (Node 22+ if you want to run the asset fetcher).

```bash
# install dependencies
npm install

# (optional) download the real CC0 3D models — see "Assets" below
npm run fetch-assets

# start the dev server
npm run dev
```

Then open the URL Vite prints (defaults to `http://localhost:5173`). The dev
server is exposed on your network too, so you can open it on a phone to try the
touch controls.

```bash
npm run build     # production build → dist/
npm run preview   # serve the production build locally
```

> **You don't need any assets to run it.** If the `.glb` files are missing, the
> game boots with procedural placeholder shapes. Fetch the real models when you
> want the finished look.

## Controls

**Desktop**

| Input                | Action        |
| -------------------- | ------------- |
| `WASD` / Arrow keys  | Move          |
| Mouse wheel          | Zoom camera   |
| Right mouse button   | Orbit camera  |
| Left click           | Attack        |
| `Space` / `E` / `Enter` | Talk / advance dialogue |
| `Esc`                | Pause menu    |
| `Shift` + `C`        | Toggle collision debug wireframes |

**Mobile** — on-screen joystick to move, **A** button to act/attack.

A gamepad works too: left stick to move, bottom face button to interact.

---

## Project layout

```
index.html              # markup, overlays, and i18n text hooks
assets.manifest.json    # which models to download and their credits
scripts/fetch-assets.mjs# downloads CC0 .glb models into public/assets/
public/assets/          # 3D models (.glb) and ambience audio
src/
  main.js               # boot: load assets → build game → show intro
  core/
    Game.js             # the main loop, camera, combat, interaction
    Input.js            # unified keyboard / gamepad / touch input
    AssetLoader.js      # optional glTF loading with progress
    toon.js             # toon/cel material helpers
    i18n.js             # runtime EN/ES text swapping
    Ambience.js         # looping waves + seagulls audio
  world/                # Island, Village, Decorations, Campfire, collision
  entities/             # Player, Npc, Enemy
  ui/                   # LoadingScreen, Intro, Hud, Dialogue, TouchControls
  data/npcs.js          # NPC positions + bilingual dialogue (the "content")
```

## Make it your own

The point of this demo is that it's easy to remix. Some starting points:

- **Change the story.** Edit `src/data/npcs.js` — NPC names, positions, colors,
  and their `lines` (in `en` and `es`). Lines can be plain strings or a function
  of game state for branching dialogue. This is where "the portfolio" lives, so
  swap it for your own.
- **Reskin the world.** Swap the `.glb` files in `public/assets/` (or point
  `assets.manifest.json` at different CC0 models and re-run `npm run fetch-assets`).
  Missing models automatically fall back to placeholders, so you can iterate one
  model at a time.
- **Tune the feel.** Camera distance, zoom limits, movement speed, combat range,
  and damage are constants near the top of `src/core/Game.js` and the entity
  files — change a number, hit save, watch it hot-reload.
- **Add a language.** Extend `src/core/i18n.js` and add matching keys to the
  NPC `lines`.

---

## Assets & credits

3D models are **CC0** (public domain) from
[Quaternius](https://quaternius.com) via [Poly Pizza](https://poly.pizza).
See [`public/assets/CREDITS.md`](public/assets/CREDITS.md) for the full list.

`scripts/fetch-assets.mjs` downloads them from the URLs (or Poly Pizza IDs) in
`assets.manifest.json` and regenerates the credits file. You can either set a
direct `.glb` `url` per asset, or provide a free Poly Pizza API key:

```bash
POLY_PIZZA_KEY=your_key npm run fetch-assets
```

## License

The **code** is released under the [MIT License](https://opensource.org/licenses/MIT) —
use it, modify it, ship it, no strings attached.

The **3D models** are CC0 (public domain); the **ambience audio** and any other
third-party assets keep their own licenses as noted in the credits.
