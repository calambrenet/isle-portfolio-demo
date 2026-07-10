## Why

The intro modal ("La isla de José Luis") only appears once at boot. There's no way to
pause the game or see the controls again. Reusing that same modal as a **pause menu** —
opened with the **Escape** key — gives players a familiar way to stop the action and
review the info/controls, without building a separate screen.

## What Changes

- Pressing **Escape** during play **opens the intro modal** and **pauses** the game
  (same input-pause behavior already used at boot).
- When the modal is opened via Escape (as a pause menu), its button reads **"Continuar"**
  instead of "Comenzar". Dismissing it resumes play.
- The initial boot modal keeps the **"Comenzar"** label.
- Escape does nothing while the modal is already open (no toggle churn); the button
  dismisses it.

## Capabilities

### New Capabilities
- `pause-menu`: Escape-key pause that reopens the intro modal (as a pause menu) with a
  "Continuar" button, reusing the existing pause gate.

### Modified Capabilities
<!-- intro-modal (un-archived) is extended: the same modal doubles as a pause menu with
     a configurable button label. Its post-load behavior is unchanged. -->

## Impact

- **Modified files**:
  - `src/ui/Intro.js` (accept a button label so it can show "Comenzar" or "Continuar").
  - `src/main.js` (Escape keydown → pause + show the modal as "Continuar").
- **No new dependencies.**
