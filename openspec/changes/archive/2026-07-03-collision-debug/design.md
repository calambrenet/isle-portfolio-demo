## Context

Collision uses a flat array of `THREE.Box3` colliders assembled in `Game._buildWorld`
(`this.colliders` = island tree boxes + village house boxes + campfire box + enemy
box) plus a circular `boundaryRadius`, and the player has a `radius`. Movement is
resolved in `world/collision.js` against those boxes on the XZ plane (Y is ignored).
The enemy's box is mutated in place each frame. There is no visualization today.

## Goals / Non-Goals

**Goals:**
- See every collider box as a wireframe, toggled by a key combo, off by default.
- Show the island boundary circle and the player radius circle.
- Live-update so the moving enemy box is shown correctly.

**Non-Goals:**
- Editing colliders from the UI (we tune numbers in code from screenshots).
- Physics/broadphase visualization, normals, or contact points.
- Shipping this enabled — it stays hidden unless toggled.

## Decisions

### `CollisionDebug` helper over the live collider array
`src/core/CollisionDebug.js` takes the scene, the `colliders` array, `boundaryRadius`,
and the player, and builds a `THREE.Group` (`visible = false`):
- One `THREE.Box3Helper(box, color)` per entry in `colliders`. `Box3Helper` reads its
  `box` in `updateMatrixWorld`, so if we keep the same `Box3` references the helpers
  track live changes (the enemy box) automatically each render.
- A boundary **circle** (line loop of N points at `boundaryRadius`, y≈0.05).
- A **player-radius** circle (small line loop) repositioned to the player each frame.
Colors: boxes yellow, boundary cyan, player radius magenta — easy to read on grass.

### Build once, refresh on toggle
The `colliders` array length is fixed after `_buildWorld` (the enemy box is a stable
reference that mutates, not replaced), so helpers can be created once. If the array
could change, expose a `rebuild()`; for now `build()` at construction is enough. Each
frame while visible, update the player-radius circle position; `Box3Helper`s update
themselves via `updateMatrixWorld`.

### Toggle input
Listen for the combo in a `keydown` handler (in `Game`, alongside the other canvas/key
handlers). Use **Shift + C** (`e.shiftKey && e.code === 'KeyC'`) to flip
`debug.group.visible`. Avoid single common keys to prevent accidental toggles; the
combo is unlikely to clash with movement (WASD) or interact (Space/E).

### Y handling
Collision ignores Y, but `Box3` entries already carry sensible min/max Y (0..height),
so the wireframes render at a readable height. The boundary/radius circles sit just
above the ground so they're visible on the terrain.

## Risks / Trade-offs

- **Stale helpers if colliders are replaced** → They aren't (same references, enemy box
  mutated in place). If that changes later, add `rebuild()`.
- **Depth clutter / z-fighting with ground** → Draw lines slightly above y=0 and rely on
  wireframe rendering; acceptable for a dev tool.
- **Key combo clash** → Shift+C isn't used by gameplay; safe. Easy to change if needed.
- **Left in the build** → It's inert while hidden and has negligible cost; fine to ship
  as a hidden dev aid.

## Open Questions

- Preferred toggle combo (default Shift+C) — change if it conflicts with anything.
- Also visualize NPC interaction ranges, or just physical colliders (current scope)?
