## 1. Wheel input

- [x] 1.1 Add a `wheel` listener on the game canvas with `{ passive: false }` and
      `preventDefault()` so the page never scrolls
- [x] 1.2 Accumulate a clamped zoom target from `deltaY` sign × step (`_zoomTarget`)

## 2. Zoom in the follow camera

- [x] 2.1 In `Game`, add `_zoom` and `_zoomTarget` (init 1.0) and constants
      `ZOOM_MIN=0.5`, `ZOOM_MAX=2.2`, `ZOOM_STEP`
- [x] 2.2 Each frame, ease `_zoom` toward `_zoomTarget`
- [x] 2.3 Compute the desired camera position as
      `player.position + CAMERA_OFFSET × _zoom`
- [x] 2.4 Run the existing occlusion pull-in against that desired position, then lerp

## 3. Optional pinch (touch)

- [x] 3.1 Track two pointers on the canvas; derive a zoom delta from the change in
      finger distance feeding the same `_zoomTarget`

## 4. Verify

- [x] 4.1 `npm run build` passes
- [ ] 4.2 In-browser: wheel up zooms in, wheel down zooms out, clamped and smooth;
      page does not scroll; follow + occlusion still work while moving — NEEDS USER
