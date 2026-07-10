## Context

The intro modal (`#intro` in `index.html`, `src/ui/Intro.js`) is shown once after
loading; `Intro.show(onStart)` reveals it and wires the "Comenzar" button. `Game.paused`
already gates input (movement/attacks/interaction) while true, and the scene keeps
rendering behind the modal. Boot sequence in `main.js`:
```
game.paused = true; game.start();
setTimeout(() => loading.hide(), 400);
setTimeout(() => intro.show(() => { game.paused = false; }), 500);
```

## Goals / Non-Goals

**Goals:**
- Escape reopens the same modal as a pause menu and pauses the game.
- Button label is "Continuar" for pause, "Comenzar" for boot.
- Resume on dismiss; no double-trigger while already open.

**Non-Goals:**
- A distinct pause screen or extra menu options (resume/restart/quit).
- Pausing rendering/animation (scene stays live, as today).
- Mobile pause button (Escape is keyboard; can add later).

## Decisions

### Configurable button label on `Intro`
Change `Intro.show(onStart, label = 'Comenzar')` to set `startBtn.textContent = label`.
Boot keeps the default; the pause path passes `'Continuar'`. Minimal, no new state.

### Escape handling in `main.js`
`main.js` already holds both `game` and `intro`, so wire the key there (keeps `Game`
unaware of the modal):
```
window.addEventListener('keydown', (e) => {
  if (e.code === 'Escape' && !game.paused) {
    game.paused = true;
    intro.show(() => { game.paused = false; }, 'Continuar');
  }
});
```
The `!game.paused` guard prevents re-triggering while the modal (boot or pause) is
already open, satisfying "ignored while already paused". Dismissing via the button runs
the same unpause callback used at boot.

### Reuse everything else
No changes to the modal content, the pause gate, or the render loop — the pause menu is
literally the intro modal shown again with a different label while `paused` is true.

## Risks / Trade-offs

- **Escape also used by the browser** (exit fullscreen/pointer lock) → We don't use
  pointer lock; calling `preventDefault` is optional. Leave default behavior; harmless.
- **Dialogue open when Escape pressed** → Pausing shows the modal over the dialogue;
  input is gated so nothing advances. On resume, the dialogue is still there. Acceptable;
  could close the dialogue on pause later if it feels odd.
- **Touch users can't pause** → Out of scope (Escape is keyboard); a future on-screen
  pause button could call the same path.

## Open Questions

- Should Escape while the modal is open also *close* it (toggle), or only the button
  dismisses? (Current: button only, to keep it simple.)
