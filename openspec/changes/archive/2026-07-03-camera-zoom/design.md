## Context

The follow camera in `src/core/Game.js` computes a target each frame as
`player.position + CAMERA_OFFSET` (a fixed `Vector3(0, 9, 12)`), lerps toward it, and
then applies an obstruction pull-in raycast. We want the mouse wheel to change how far
that camera sits from the character.

## Goals / Non-Goals

**Goals:**
- Wheel scroll changes camera distance (in/out), clamped and smoothed.
- Works alongside the existing follow + occlusion pull-in.
- No page scroll when the pointer is over the canvas.

**Non-Goals:**
- Orbiting / rotating the camera (this is zoom only).
- Changing FOV (we move the camera, not zoom the lens).
- A settings UI for zoom sensitivity.

## Decisions

### Model zoom as a scalar on the base offset
Keep `CAMERA_OFFSET` as the "default" framing and introduce `this._zoom` (a multiplier)
and `this._zoomTarget`. The desired camera position becomes
`player.position + CAMERA_OFFSET.clone().multiplyScalar(this._zoom)`. Scaling the whole
offset preserves the current camera angle while changing distance — simplest and keeps
the established look.
- *Alternative*: change only the offset length along the view vector. Equivalent here
  since the offset is a single vector; multiplier is simpler.

### Clamp and smooth
- `ZOOM_MIN = 0.5`, `ZOOM_MAX = 2.2` (tunable). Wheel updates `_zoomTarget` by
  `deltaY * ZOOM_STEP`, clamped.
- Each frame, `_zoom` eases toward `_zoomTarget` (`_zoom += (target - _zoom) * 0.15`)
  so scrolling feels fluid. The existing position `lerp` still applies on top.

### Input capture: a wheel listener on the canvas
Add a `wheel` listener (via `Input` or directly in `Game`) with `preventDefault()` and
`{ passive: false }` so the page never scrolls. Normalize `deltaY` sign: wheel up
(negative) → smaller multiplier (zoom in); wheel down (positive) → larger (zoom out).
Expose the accumulated target through `Input` (e.g. `input.state.zoomTarget`) or a
callback so `Game` reads it in the camera update. Putting it in `Input` keeps the
"single input layer" pattern.

### Occlusion still wins
Apply zoom to compute the *desired* camera position, then run the existing
player→camera raycast pull-in against that desired position. So if the user zooms out
into a tree, the camera still pulls in — occlusion clamps the effective distance.

### Optional pinch (touch)
Track two active pointers on the canvas; when both move, compare the current finger
distance to the previous to derive a zoom delta feeding the same `_zoomTarget`. Gate
behind touch detection. Low priority — implement if quick, else leave as a follow-up.

## Risks / Trade-offs

- **Wheel hijacks page scroll** → Intended over the canvas; the canvas is full-screen
  so there's no page to scroll anyway. Still call `preventDefault` only on the canvas.
- **Zoom-in clipping into the character** → `ZOOM_MIN` keeps a safe minimum; occlusion
  pull-in already handles obstacles.
- **Trackpad emits large/inertial deltas** → Scale `deltaY` down and clamp per-event so
  a fast flick doesn't jump the whole range; smoothing hides remaining jitter.
- **deltaMode differences** (pixels vs lines) → Use the sign and a fixed step rather
  than raw magnitude to stay consistent across devices.

## Open Questions

- Preferred default range / sensitivity (start with MIN 0.5, MAX 2.2, STEP ~0.1)?
- Ship pinch-to-zoom now or defer to a later mobile pass?
