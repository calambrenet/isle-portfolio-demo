## Why

The island is silent, which makes the world feel flat. Two gentle looping ambient
sounds — **seagulls** and **beach waves** — bring it to life and reinforce the
"island" setting, with almost no implementation cost.

## What Changes

- Add two looping **ambient audio** tracks played during gameplay:
  - Seagulls (`u_up4clmd95a-seagull-sound-effect-272695.mp3`).
  - Beach waves (`stereogenicstudio-beach-02-404144.mp3`).
- The two source files are copied into the project (`public/assets/audio/` with clean
  names) so they ship with the build.
- Audio **starts on the first user gesture** — dismissing the intro modal
  ("Comenzar"/"Continuar") — to satisfy browser autoplay rules.
- Audio **pauses when the game is paused** (intro/pause menu open) and **resumes** when
  play continues.
- Both loops play at a **low, unobtrusive volume**; waves a touch louder than gulls.

## Capabilities

### New Capabilities
- `ambient-audio`: looping seagull + wave ambience during play, gesture-started and
  tied to the pause state.

### Modified Capabilities
<!-- app-shell/intro (un-archived) gains an audio start hook on modal dismiss; no other
     behavior changes. -->

## Impact

- **New files**: `public/assets/audio/seagulls.mp3`, `public/assets/audio/waves.mp3`
  (copied from the user's Downloads), and `src/core/Ambience.js` (audio manager).
- **Modified files**: `src/main.js` (create the ambience; start it on intro dismiss;
  pause/resume with the pause state).
- **No new dependencies** (HTML `Audio` elements).
- **Assets**: two mp3 files added to the repo (~5.5 MB total).
