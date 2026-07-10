## Why

The follow camera sits at a fixed distance from the character. Visitors naturally try
to scroll to get a closer look at the character or a wider view of the island. Adding
mouse-wheel zoom makes the exploration feel more responsive and lets people frame the
scene the way they like.

## What Changes

- The follow camera's **distance** to the character becomes adjustable via the mouse
  **wheel**: scroll up = zoom in (closer), scroll down = zoom out (farther).
- Zoom is **clamped** between a minimum and maximum distance so the camera never
  clips into the character or flies away from the island.
- Zoom changes are **smoothed** so scrolling feels fluid, not jumpy.
- Wheel events over the canvas **do not scroll the page**.
- Zoom composes with the existing follow + obstruction-pull-in behavior (it scales the
  base offset; occlusion still applies on top).
- Optional: **pinch-to-zoom** on touch devices for parity on mobile.

## Capabilities

### New Capabilities
- `camera-zoom`: mouse-wheel (and optional pinch) control of the follow-camera
  distance, with clamping and smoothing.

### Modified Capabilities
<!-- player-controller (follow camera) is specified in the un-archived
     zelda-portfolio-demo change; this adds zoom on top without changing its
     existing follow/occlusion requirements. -->

## Impact

- **Modified files**: `src/core/Game.js` (apply a zoom scalar to the camera offset in
  the follow-camera update), `src/core/Input.js` or a small wheel listener (capture
  wheel/pinch deltas).
- **No new dependencies.**
- **UX**: page no longer scrolls when the pointer is over the game canvas.
