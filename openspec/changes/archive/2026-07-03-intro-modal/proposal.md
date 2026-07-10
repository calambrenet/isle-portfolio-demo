## Why

When the demo loads, visitors are dropped straight into the island with no explanation
of what it is or how to control it. A short intro modal — shown right after the
"Cargando la isla…" screen — sets expectations (this is a technical portfolio demo) and
teaches the controls, so people know they can walk, talk, zoom, rotate, and fight. It
also frames the project as a showcase of the tech used.

## What Changes

- After the loading screen finishes, show a **centered modal** (in the current
  overlay/card visual style) before gameplay starts.
- The modal contains:
  - A short **about** blurb — e.g. "Demo técnica construida con Three.js y Vite que
    imita un videojuego 3D estilo Zelda: Breath of the Wild — el portfolio interactivo
    de José Luis Castro."
  - A **controls** section for desktop (move, camera zoom, camera rotate, attack, talk)
    and touch (joystick + action button).
  - The **contact email** (`info@happyandroids.com`) as a `mailto:` link (no website
    link).
  - A **start button** labelled **"Comenzar"** to dismiss it.
- While the modal is open, **gameplay input is paused** (no movement/attacks/dialogue);
  the 3D scene renders behind it. Dismissing the modal resumes play.
- Shown once per load (not blocking on subsequent interactions).

## Capabilities

### New Capabilities
- `intro-modal`: a post-load centered info/controls modal that pauses input until
  dismissed.

### Modified Capabilities
<!-- app-shell (loading/boot) gains the intro step; no other requirements change. -->

## Impact

- **New file**: `src/ui/Intro.js` (show/dismiss + start callback).
- **Modified files**: `index.html` (modal markup), `src/style.css` (modal styles),
  `src/main.js` (show the intro after loading; unpause the game on start),
  `src/core/Game.js` (a `paused` flag that gates input while the modal is open).
- **No new dependencies.**
