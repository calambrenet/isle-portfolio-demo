## Context

The follow camera in `src/core/Game.js._updateCamera()` builds a desired position as
`player.position + CAMERA_OFFSET × _zoom`, runs an occlusion raycast, then lerps and
`lookAt(head)`. `CAMERA_OFFSET` is a fixed vector `(0, 9, 12)` (behind + above). To
orbit horizontally we rotate that offset around the world Y axis by a yaw angle driven
by right-button drag. Movement is already camera-relative (it reads
`camera.getWorldDirection`), so orbiting automatically re-bases "forward".

## Goals / Non-Goals

**Goals:**
- Right-button drag rotates the camera horizontally around the character.
- Horizontal only — vertical drag ignored (no pitch change).
- Context menu suppressed on the canvas.
- Works with existing zoom + occlusion.

**Non-Goals:**
- Vertical/pitch orbit or free-look.
- Auto-recentering the camera behind the player after orbit.
- Left-button drag behavior (reserved / unused here).

## Decisions

### A yaw angle applied to the base offset
Add `this._camYaw = 0`. In `_updateCamera`, compute
`offset = CAMERA_OFFSET.clone().applyAxisAngle(Y_AXIS, this._camYaw).multiplyScalar(this._zoom)`
then `desired = player.position + offset`. Rotating only around Y keeps height constant
(horizontal-only) and preserves the current pitch/zoom.

### Right-button drag tracking
Use pointer events on the canvas:
- `pointerdown` with `e.button === 2` → start orbit, capture `lastX`, `setPointerCapture`.
- `pointermove` while orbiting → `this._camYaw -= (e.clientX - lastX) * ORBIT_SENS`;
  update `lastX`. Ignore `clientY` entirely (horizontal only).
- `pointerup` / `pointercancel` → stop orbiting.
Sign chosen so dragging right swings the view intuitively; tune `ORBIT_SENS` (~0.005
rad/px).

### Suppress the context menu
Add a `contextmenu` listener on the canvas calling `preventDefault()`, so the right-drag
isn't interrupted by the browser menu.

### Order of operations vs zoom & occlusion
Apply yaw first (rotate offset), then zoom scaling, then the existing occlusion raycast
against the resulting desired position. This keeps all three features composable without
special-casing.

## Risks / Trade-offs

- **Right-drag conflicts with the pinch/pointer map used by zoom** → Orbit is
  mouse-only (`pointerType === 'mouse'`, `button === 2`); pinch is touch-only. They
  don't overlap.
- **Pointer leaves the canvas mid-drag** → `setPointerCapture` keeps events flowing so
  the drag continues smoothly.
- **Accidental menu flash** → `contextmenu` `preventDefault` on the canvas prevents it.
- **Orbit + camera-relative movement disorientation** → Expected/standard 3rd-person
  behavior; movement stays relative to the camera so it remains predictable.

## Open Questions

- Preferred sensitivity (`ORBIT_SENS`) and drag direction sign?
- Should the camera slowly auto-return behind the player when idle, or hold the orbit
  (current plan: hold)?
