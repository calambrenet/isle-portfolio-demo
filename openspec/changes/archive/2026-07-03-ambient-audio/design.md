## Context

The boot flow (`src/main.js`) loads assets, creates the `Game` (`game.paused = true`),
starts the render loop, hides the loading screen, then shows the intro modal; on
dismiss it sets `game.paused = false`. Escape reopens the modal and sets
`game.paused = true` (pause menu). Browsers block audio autoplay until a user gesture —
the intro's "Comenzar"/"Continuar" button click is a perfect trigger. There is no audio
today. The two source mp3s live in the user's Downloads and can be copied into the repo.

## Goals / Non-Goals

**Goals:**
- Two looping ambient tracks (seagulls + waves) during play.
- Start on the intro-dismiss gesture; pause/resume with the pause state.
- Low volume; robust if audio is blocked/missing.

**Non-Goals:**
- A mute button / volume UI (could add later).
- Positional/3D audio, footsteps, combat SFX, or music.
- Web Audio graph/mixing — plain `Audio` elements are enough.

## Decisions

### Plain HTML `Audio` elements, looped
`src/core/Ambience.js` creates two `Audio` instances with `loop = true` and fixed
volumes (waves ~0.35, seagulls ~0.18). API: `start()`, `pause()`, `resume()`.
- `start()` (called once, from the intro-dismiss gesture) sets volumes and calls
  `play()` on both, catching rejections (autoplay/blocked) silently.
- `pause()` pauses both; `resume()` plays both again (only after started).
Track a `_started` flag so `resume()` before the first gesture is a no-op.
- *Alternative — Web Audio API*: unnecessary complexity for two loops; `Audio`
  elements loop natively and are trivial.

### Asset files
Copy the two Downloads files into `public/assets/audio/` with clean names:
`seagulls.mp3`, `waves.mp3`. Vite serves `public/` at the site root, so they load from
`assets/audio/*.mp3`. (~5.5 MB total; committed with the repo.)

### Wiring in `main.js`
- Create `const ambience = new Ambience();` after the game is created.
- Intro dismiss (boot): the existing `intro.show(() => { game.paused = false; })`
  callback also calls `ambience.start()` (first gesture → begins audio).
- Escape pause: after `game.paused = true`, call `ambience.pause()`.
- Pause-menu continue: the `intro.show(() => { game.paused = false; ... })` callback
  also calls `ambience.resume()`.
Optionally also pause on `document.visibilitychange` when hidden; keep minimal.

### Robustness
All `play()` calls are guarded with `.catch(() => {})`; missing files or blocked
playback never throw into the game loop. No dependency on audio for gameplay.

## Risks / Trade-offs

- **Autoplay blocked** → Mitigated by starting on the button gesture; if still blocked
  (rare), the `.catch` keeps the game silent but working.
- **File size (~5 MB waves)** → Acceptable for a demo; loads lazily via the `Audio`
  element (streamed), not part of the JS bundle. Could compress later if needed.
- **Looping click/seam** → Source-dependent; if a seam is audible we can trim/fade the
  file later (out of scope now).
- **No mute** → Some users may want silence; a mute toggle is a small follow-up.

## Open Questions

- Add a small mute/volume toggle (e.g. a speaker icon), or leave audio always-on while
  playing? (Plan: always-on, no UI, for now.)
- Commit the mp3s to the repo, or git-ignore and load from elsewhere? (Plan: commit.)
