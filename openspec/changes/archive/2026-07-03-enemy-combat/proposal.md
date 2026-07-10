## Why

The island is peaceful but static — there's no challenge or stakes. Adding a single
enemy (a skeleton) with basic melee combat introduces a small action beat: the player
can fight, take damage, and die. It makes the demo more game-like and shows off the
character combat animations that both models already ship with.

## What Changes

- Add a **skeleton enemy** placed **behind the village**, using `skeleton.glb`
  (currently on disk as `sleleton.glb` — will be renamed).
- Basic **enemy AI**: idle until the player comes near, then chase; when in range,
  attack the player on a cooldown. Plays run / attack / hit-react / death animations.
- **Player attack** on **left mouse button**: plays a punch/sword-strike animation and
  damages the enemy if it's in front and in range. Enemy plays hit-react, and dies
  (death animation) when its health reaches zero.
- **Player energy (health) bar** HUD. Enemy hits reduce it.
- **Player death**: when energy reaches zero the player plays the death animation,
  control is disabled, and a "you fell" overlay offers to **respawn** (reset health and
  position, and revive the enemy so the fight can be retried).
- Combat is disabled while a **dialogue** is open (no attacking mid-conversation).

## Capabilities

### New Capabilities
- `combat`: enemy entity + AI, player left-click melee attack, health/damage for both,
  the player energy bar HUD, and player death/respawn flow.

### Modified Capabilities
<!-- player-controller and app-shell (from un-archived changes) gain combat hooks and a
     HUD, but their movement/camera/loading requirements are unchanged. -->

## Impact

- **New files**: `src/entities/Enemy.js` (skeleton + AI + combat state machine),
  `src/ui/Hud.js` (energy bar + death overlay).
- **Modified files**:
  - `src/entities/Player.js` (health, attack action + animation, hit-react, death,
    respawn reset).
  - `src/core/Game.js` (spawn the enemy, left-button attack input, per-frame combat
    resolution, wire the HUD, death/respawn).
  - `src/main.js` (load `enemy` model), `index.html` + `src/style.css` (HUD markup).
  - Rename asset `public/assets/sleleton.glb` → `skeleton.glb`.
- **No new dependencies.**
