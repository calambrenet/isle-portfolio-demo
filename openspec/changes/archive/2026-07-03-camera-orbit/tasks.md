## 1. Input: right-button drag + context menu

- [x] 1.1 Add a `contextmenu` listener on the canvas calling `preventDefault()`
- [x] 1.2 On `pointerdown` with `button === 2` (mouse): start orbit, capture `lastX`,
      call `setPointerCapture`
- [x] 1.3 On `pointermove` while orbiting: update `_camYaw -= (clientX - lastX) *
      ORBIT_SENS`; ignore `clientY`; refresh `lastX`
- [x] 1.4 On `pointerup` / `pointercancel`: stop orbiting

## 2. Apply yaw to the camera

- [x] 2.1 Add `this._camYaw = 0` and `ORBIT_SENS`; define a Y axis constant
- [x] 2.2 In `_updateCamera`, rotate `CAMERA_OFFSET` by `_camYaw` around Y, then scale
      by `_zoom`, before the occlusion raycast

## 3. Verify

- [x] 3.1 `npm run build` passes
- [ ] 3.2 In-browser: right-drag rotates horizontally only; no context menu; zoom,
      occlusion, and camera-relative movement still work — NEEDS USER
