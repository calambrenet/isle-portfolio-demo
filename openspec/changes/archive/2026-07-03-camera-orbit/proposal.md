## Why

The follow camera always sits directly behind the character at a fixed angle. Visitors
can't look around the island or see the character from another side. Letting them hold
the right mouse button and drag to swing the camera horizontally makes exploration feel
free and lets people frame the scene and the village from any direction.

## What Changes

- Holding the **right mouse button** and dragging **horizontally** rotates the follow
  camera around the character (yaw / orbit). Vertical drag is ignored — **horizontal
  only**.
- The browser **context menu** (right-click menu) is suppressed on the game canvas so
  the drag isn't interrupted.
- Orbit composes with the existing **zoom** and **occlusion pull-in**: the rotated
  offset is scaled by zoom, and the camera still pulls in when blocked.
- Because movement is camera-relative, "forward" naturally follows the new camera
  orientation after orbiting.

## Capabilities

### New Capabilities
- `camera-orbit`: right-button drag to rotate the follow camera horizontally, with the
  context menu suppressed.

### Modified Capabilities
<!-- Composes with camera-zoom and the player-controller follow camera (both in
     un-archived changes); no change to their existing requirements. -->

## Impact

- **Modified files**: `src/core/Game.js` (track a camera yaw angle; apply it to the
  camera offset; add `pointerdown/move/up` for the right button and a `contextmenu`
  handler).
- **No new dependencies.**
- **UX**: right-click no longer opens the browser menu over the canvas.
