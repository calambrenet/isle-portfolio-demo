## Context

Characters are driven by `AnimationMixer` (see `Player._initModel`). Verified clips:
- **hero.glb**: `Idle, Walk, Run, Punch, Dagger_Attack, RecieveHit, Death, Roll, …`
- **skeleton** (`sleleton.glb`): `Idle, Walk, Run, Punch, Sword, HitReact, Death, …`
  (clip names are heavily prefixed, so match by regex substring, not exact name).

The game loop (`Game._frame`) updates input, player, npcs, campfire, camera. Player
movement is kinematic with `resolveMovement` against a `colliders` array. Left mouse
button is currently unused (right = orbit). Dialogue suspends movement.

## Goals / Non-Goals

**Goals:**
- One skeleton enemy behind the village with simple chase/attack AI.
- Left-click melee attack that damages the enemy (front + range check).
- Health for both; enemy dies at 0; hit-react feedback.
- Player energy bar HUD; player death → overlay → respawn (revives enemy).
- Combat disabled during dialogue.

**Non-Goals:**
- Multiple enemies, spawning waves, loot, XP, ranged attacks, blocking/dodging.
- Physics-based hit detection (use distance + facing cone).
- Pathfinding (straight-line chase with existing collision is enough).
- Persisting health across reloads.

## Decisions

### `Enemy` class with a small state machine
`src/entities/Enemy.js`: `{ group, update(dt, player), takeDamage(n), collider, state }`.
- Reuse `cloneModel` + `toonify` + `normalizeModel` (like NPC/Player); build an
  `AnimationMixer` and resolve clips by regex: `idle`, `run|walk`, `attack` (`sword`
  then `punch`), `hit` (`hitreact|recieve|hit`), `death`.
- States: `idle → chase → attack → (hit) → dead`. Transitions:
  - distance > aggro → idle; distance ≤ aggro and > attackRange → chase (move toward
    player using the same kinematic step + collision, face the player); ≤ attackRange →
    attack on cooldown.
  - `takeDamage` → subtract health, play hit-react (brief), at ≤0 → `dead` (play Death,
    freeze, drop collider, stop damaging).
- Deal damage to the player at the "impact" moment of the attack (simple: a timer at
  ~50% of the attack cooldown), guarded by still-in-range.

### Player combat additions
Extend `Player`:
- `health` (0–100), `alive`.
- `attack()` — triggered by left-click; if not already attacking/dead and not in
  dialogue, play `Punch`/`Dagger_Attack` (non-looping, `clampWhenFinished`), set an
  `_attacking` window; expose `isStriking()` (true during the strike frames) so Game
  can resolve a hit once per swing.
- `takeDamage(n)` — reduce health, play `RecieveHit`; if health ≤ 0 → `die()` (play
  `Death`, `alive=false`).
- `respawn()` — reset health, position to spawn, `alive=true`, back to idle.
- Animation layering: attack/hit/death are one-shot actions that fade over idle/move;
  when finished (mixer `finished` event or a timer), return to idle/move logic.

### Hit resolution in Game
Each frame, if `player.isStriking()` and not yet applied this swing, and the enemy is
within `MELEE_RANGE` (~2.0) and roughly in front (dot(playerForward, toEnemy) > 0.3),
call `enemy.takeDamage(PLAYER_DMG)` once. Symmetrically, the enemy's attack calls
`player.takeDamage(ENEMY_DMG)` at its impact moment.

Tunables (start values): `PLAYER_HP=100`, `ENEMY_HP=60`, `PLAYER_DMG=30`,
`ENEMY_DMG=12`, `AGGRO=12`, `MELEE=2.0`, enemy attack cooldown ~1.4s, player swing
~0.6s.

### Input: left mouse button
Add a `pointerdown` handler (in the existing `_bindZoom`/input area) for `button === 0`
on the canvas → `if (!dialogue.isOpen && player.alive) player.attack()`. Left-drag is
otherwise unused, so a click is unambiguous.

### Enemy placement & collision
Spawn behind the village relative to the player's spawn (player at +Z). Place the enemy
around `(0, -13)` (north, past the houses, open ground inside the boundary). Give it a
`Box3` collider updated each frame from its position and pushed into the world
colliders array (same reference is mutated, so player collision sees it move); clear it
on death so the corpse doesn't block.

### HUD + death overlay
`src/ui/Hud.js` controls a DOM energy bar (top-left) and a hidden death overlay with a
"Respawn" button. `setEnergy(fraction)` updates the bar width/color; `showDeath(cb)` /
`hide()` manage the overlay. Markup in `index.html`, styles in `src/style.css`. On
respawn, Game resets player + enemy and hides the overlay.

### Asset rename
Rename `public/assets/sleleton.glb` → `skeleton.glb` and load it as `enemy`. Add a
manifest entry; the app falls back gracefully (no enemy) if the file is missing.

## Risks / Trade-offs

- **Clip name matching** (mangled skeleton names) → Use case-insensitive substring
  regex; if a state's clip is missing, fall back to idle so nothing throws.
- **One-shot animation return** → Use `LoopOnce` + `clampWhenFinished` and the mixer
  `finished` event (or a duration timer) to return to idle/move; avoids stuck poses.
- **Moving enemy collider vs static collision array** → Mutate the same `Box3` in place
  each frame; cheap and works with `resolveMovement`.
- **Enemy shoving player through walls** → Enemy uses the same collision step; keep its
  speed modest and stop at attack range.
- **Death overlay vs dialogue overlay z-order** → Death overlay uses a high z-index and
  disables input; can't coincide with dialogue (combat disabled during dialogue).
- **Feel/balance** → All numbers are constants at the top of the files for quick tuning.

## Open Questions

- On player death: respawn in place (chosen) vs full game restart?
- Should defeating the skeleton spawn a new one after a delay, or stay defeated until
  the player dies/respawns (chosen: stays defeated)?
- Attack targeting a single enemy is fine now; generalize to a list later if more
  enemies are added.
