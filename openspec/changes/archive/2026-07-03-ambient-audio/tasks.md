## 1. Audio assets

- [x] 1.1 Copy the two Downloads mp3s into `public/assets/audio/` as `seagulls.mp3`
      (`u_up4clmd95a-seagull-sound-effect-272695.mp3`) and `waves.mp3`
      (`stereogenicstudio-beach-02-404144.mp3`)

## 2. Ambience manager

- [x] 2.1 Create `src/core/Ambience.js`: two looping `Audio` elements (waves ~0.35,
      seagulls ~0.18) with `start()`, `pause()`, `resume()`, and a `_started` guard;
      all `play()` calls `.catch(() => {})`

## 3. Wire into boot / pause

- [x] 3.1 In `main.js`, create the ambience; call `ambience.start()` in the boot
      intro-dismiss callback (first user gesture)
- [x] 3.2 On Escape pause → `ambience.pause()`; on pause-menu continue →
      `ambience.resume()`

## 4. Verify

- [x] 4.1 `npm run build` passes
- [ ] 4.2 In-browser: after pressing "Comenzar", seagulls + waves loop quietly; opening
      the pause menu (Escape) stops them; continuing resumes; no console errors if audio
      is blocked
