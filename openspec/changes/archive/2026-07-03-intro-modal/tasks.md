## 1. Modal markup + styles

- [x] 1.1 Add an `#intro` modal to `index.html`: dimmed backdrop + centered paper card
      with title, about blurb, controls list (desktop + touch), the contact email
      (`info@happyandroids.com` as a `mailto:` link), and a **"Comenzar"** button
- [x] 1.2 Add styles in `src/style.css` for `.modal-card` / controls list, reusing the
      existing overlay/card look and color tokens

## 2. Intro UI class

- [x] 2.1 Create `src/ui/Intro.js` with `show(onStart)` (reveal + wire button) and
      `hide()`

## 3. Pause gate in Game

- [x] 3.1 Add `this.paused` to `Game` (default false)
- [x] 3.2 In `_frame`, when paused: skip interaction/combat/death, feed the player a
      zero move vector, but still update NPCs/campfire/enemy/camera/HUD and render
- [x] 3.3 Guard left-click attack with `!this.paused`

## 4. Boot sequencing

- [x] 4.1 In `main.js`, set `game.paused = true` before `start()`
- [x] 4.2 After hiding the loading screen, `intro.show(() => { game.paused = false; })`

## 5. Verify

- [x] 5.1 `npm run build` passes
- [ ] 5.2 In-browser: after loading, the modal appears centered with info + controls;
      the scene is visible/alive behind it; input is inert until "Comenzar"; dismissing
      resumes play — NEEDS USER
