## Context

Boot flow (`src/main.js`): create `LoadingScreen`, `AssetLoader.loadOptional(...)`,
then `new Game(canvas, models)`, `game.start()` (which runs `setAnimationLoop`), and
`setTimeout(() => loading.hide(), 400)`. UI overlays already exist and share a look:
`.overlay` (dimmed/gradient full-screen) + `.loading-box` card; the dialogue uses a
paper card. `Game._frame` runs input → interaction → player/enemy updates → camera →
render. Left-click attack and other input live in `_bindZoom`/handlers.

## Goals / Non-Goals

**Goals:**
- A centered, on-brand modal shown right after loading, with about text + controls.
- Pause gameplay input while it's open; render the scene behind it; resume on dismiss.

**Non-Goals:**
- A settings menu, multiple pages, or persistence ("don't show again").
- Pausing animation/rendering (the scene should stay live behind the modal).
- Rewriting the loading flow.

## Decisions

### A `paused` flag on Game gates input, not rendering
Add `this.paused` to `Game` (default false; `main.js` sets it true before `start()`).
In `_frame`, when `paused`:
- Skip `_updateInteraction`, combat resolution, and death handling.
- Feed the player a **zero** move vector (so it idles, no movement).
- Still update NPCs, campfire, enemy (it idles — the player spawns far from it),
  camera (follow), HUD, and **render** — so the world is alive behind the modal.
This keeps the scene animated and visible while ignoring player intent.

### Guard discrete inputs too
Left-click attack and dialogue-advance are edge events; guard them with `!this.paused`
so a stray click over the canvas does nothing. (Clicks on the modal's button are DOM
events on the overlay, which sits above the canvas, so they don't reach gameplay
anyway.)

### `Intro` UI class + markup
`src/ui/Intro.js`: `show(onStart)` reveals `#intro` and wires the start button to hide
it and call `onStart`; `hide()` closes it. Markup in `index.html`: an `.overlay`-style
dimmed backdrop containing a paper card with a title, the about blurb, a controls list
(desktop + touch), and a "Comenzar" button. Styles reuse existing tokens
(`--paper`, `--ink`, `--accent`) and the card/overlay patterns; add a `.modal-card`,
`.controls-list` as needed.

### Boot sequencing in main.js
After `loading.setProgress(1)` and creating the game:
```
game.paused = true;
game.start();
setTimeout(() => loading.hide(), 400);
setTimeout(() => intro.show(() => { game.paused = false; }), 500);
```
The intro appears just as the loading screen fades ("justo después"), over the live
scene. On start, unpause.

### Content (confirmed with user)
- **About**: keep it as currently drafted — "Demo técnica construida con Three.js y Vite
  que imita un videojuego 3D estilo Zelda: Breath of the Wild. Es el portfolio
  interactivo de José Luis Castro — recorre la isla, habla con los vecinos y enfréntate
  al esqueleto." (no exhaustive tech list needed).
- **Contact**: include the email `info@happyandroids.com` in the modal (no website
  link). Reuse `CONTACT_EMAIL` from `src/data/npcs.js`; render as a `mailto:` link.
- **Controls (desktop)**: WASD / Flechas — moverse · Rueda del ratón — zoom · Botón
  derecho — rotar cámara · Clic izquierdo — atacar · Espacio / E — hablar.
- **Controls (móvil)**: Joystick — moverse · Botón A — acción / atacar.
- **Start button label**: "Comenzar".

## Risks / Trade-offs

- **Scene visible but frozen-looking** → We keep updating mixers/camera so it stays
  alive behind the dim backdrop; feels intentional.
- **Enemy aggro while paused** → Player spawns ~21 units from the enemy (aggro 12), so
  it idles; no special-casing needed. If that changes, gate enemy AI on `!paused`.
- **Backdrop stealing clicks** → Intended: the backdrop has pointer events so only the
  start button is actionable; canvas input is also guarded by `paused`.
- **Touch-controls overlay showing behind the modal** → Acceptable; the modal covers it
  and input is paused. Could hide the touch overlay until dismiss if it looks odd.

## Open Questions

<!-- Resolved with the user:
- About wording: keep as drafted (no exhaustive tech list).
- Button label: "Comenzar".
- No website link; include the contact email (info@happyandroids.com) instead. -->
None outstanding.
