## Why

Collisions don't feel right in places and it's hard to tell where the invisible
collider boxes actually are versus the visible models (houses were scaled up, NPCs and
the campfire moved, the enemy collider moves). A toggleable debug overlay that draws
every collider box (and the island boundary + player radius) lets us *see* the
mismatch, take screenshots, and tune the numbers. This is a developer tool, off by
default.

## What Changes

- Add a **debug overlay** that draws wireframe boxes for all map colliders: house/tree
  boxes, the campfire collider, and the (moving) enemy collider.
- Also draw the **island boundary** circle and the **player collision radius**.
- Toggle the overlay on/off with a **key combination** (e.g. **Shift + C**). Hidden by
  default; no effect on normal play.
- The debug shapes update live (the enemy box follows the skeleton).

## Capabilities

### New Capabilities
- `collision-debug`: a key-toggled wireframe visualization of all collision volumes for
  tuning, off by default.

### Modified Capabilities
<!-- Uses the existing world colliders array; no gameplay requirements change. -->

## Impact

- **New file**: `src/core/CollisionDebug.js` (builds/updates the wireframes).
- **Modified files**: `src/core/Game.js` (instantiate the debug view over the world
  colliders, wire the toggle key, refresh each frame while visible).
- **No new dependencies** (uses `THREE.Box3Helper` and simple line loops).
- **No effect on production behavior** — purely a hidden dev aid.
