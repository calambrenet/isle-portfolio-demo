## 1. Configurable button label

- [x] 1.1 Change `Intro.show(onStart, label = 'Comenzar')` to set the button text to
      `label`

## 2. Escape → pause menu

- [x] 2.1 In `main.js`, add a `keydown` handler: Escape while `!game.paused` sets
      `game.paused = true` and calls `intro.show(() => { game.paused = false; },
      'Continuar')`

## 3. Verify

- [x] 3.1 `npm run build` passes
- [ ] 3.2 In-browser: Escape during play pauses and shows the modal with a "Continuar"
      button; pressing it resumes; boot modal still says "Comenzar"; Escape does nothing
      while the modal is open — NEEDS USER
