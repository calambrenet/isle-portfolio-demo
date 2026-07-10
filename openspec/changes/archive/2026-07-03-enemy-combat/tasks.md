## 1. Asset

- [x] 1.1 Rename `public/assets/sleleton.glb` → `skeleton.glb`; add a manifest entry
- [x] 1.2 Load it as `enemy` in `main.js` (graceful if missing)

## 2. Player combat additions

- [x] 2.1 Add `health`, `alive` to `Player`; expose current energy (`get energy`)
- [x] 2.2 `attack()`: play `Punch`/`Dagger_Attack` one-shot (LoopOnce +
      clampWhenFinished); strike window; `isStriking()`/`consumeStrike()`
- [x] 2.3 `takeDamage(n)`: reduce health, play `RecieveHit`; at ≤0 → `die()` (Death)
- [x] 2.4 `respawn()`: reset health/position/state to idle
- [x] 2.5 Return to idle/move after one-shots finish (mixer `finished` handler)

## 3. Enemy entity + AI

- [x] 3.1 Create `src/entities/Enemy.js`: model + mixer, clips by regex (idle/run/
      attack=sword|punch/hit/death), `health`
- [x] 3.2 State machine idle→chase→attack→(hit)→dead; face + move toward player using
      the kinematic step + collision
- [x] 3.3 `update(dt, player)`: aggro/attack ranges; attack on cooldown; deal
      `ENEMY_DMG` to player at impact when in range
- [x] 3.4 `takeDamage(n)`: hit-react; at ≤0 → death (freeze, clear collider); `reset()`
- [x] 3.5 Maintain a `Box3` collider updated each frame from position

## 4. Hit resolution + input in Game

- [x] 4.1 Spawn the enemy behind the village (0,-13); add group to scene and its
      collider to world colliders; call `enemy.update(dt, player)` in the loop
- [x] 4.2 Left mouse `pointerdown` (button 0) → `player.attack()` when not in dialogue
      and player alive
- [x] 4.3 Each frame: if `player.isStriking()` (once per swing) and enemy in
      `MELEE` range and in front → `enemy.takeDamage(PLAYER_DMG)`

## 5. HUD + death/respawn

- [x] 5.1 Add energy bar + hidden death overlay markup to `index.html` and styles to
      `src/style.css`
- [x] 5.2 Create `src/ui/Hud.js`: `setEnergy(fraction)`, `showDeath(onRespawn)`, `hideDeath`
- [x] 5.3 Update the bar each frame from player energy
- [x] 5.4 On player death → show overlay; on respawn → reset player + enemy, hide
      overlay, restore control

## 6. Verify

- [x] 6.1 `npm run build` passes
- [ ] 6.2 In-browser: skeleton chases and hits (energy drops); left-click kills it with
      hit-react + death; dying shows the overlay and respawn works; no attacking during
      dialogue — NEEDS USER
