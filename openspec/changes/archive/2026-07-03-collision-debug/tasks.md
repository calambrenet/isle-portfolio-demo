## 1. Debug visualizer

- [x] 1.1 Create `src/core/CollisionDebug.js` with a `group` (visible=false), taking
      the colliders array, boundaryRadius, and player
- [x] 1.2 Add a `THREE.Box3Helper` per collider (same Box3 references → live updates)
- [x] 1.3 Add a boundary circle at `boundaryRadius` and a player-radius circle
- [x] 1.4 `update()` repositions the player-radius circle each frame; add a `toggle()`

## 2. Wire into Game

- [x] 2.1 Instantiate `CollisionDebug` in `_buildWorld` (after colliders + enemy) and
      add its group to the scene
- [x] 2.2 `keydown` handler: Shift + C toggles the overlay
- [x] 2.3 Call `debug.update()` each frame while visible

## 3. Verify

- [x] 3.1 `npm run build` passes
- [ ] 3.2 In-browser: Shift+C shows yellow collider boxes, the boundary and player
      circles; toggling hides them; the enemy box follows the skeleton — NEEDS USER
