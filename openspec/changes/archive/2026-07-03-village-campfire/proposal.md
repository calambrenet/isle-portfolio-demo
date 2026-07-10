## Why

The village centre currently has a plain grey cylinder (a placeholder "well") that
looks ugly and out of place. Replacing it with a stylized low-poly **campfire** — logs,
a ring of stones, and flickering flames — gives the plaza a warm focal point that fits
the cel-shaded, cozy-island look (like the reference image) and makes the village feel
alive.

## What Changes

- Remove the placeholder grey cylinder at the village centre.
- Add a **procedural low-poly campfire** built from primitives (no external asset):
  - a ring of **stones** around the base,
  - a few **logs** arranged as a small pyre,
  - **flame** cones in warm colors.
- The flames **flicker** subtly (animated each frame) for life.
- Add a **warm point light** at the fire for a gentle glow (single, cheap light).
- Keep a **collider** at the centre so the player can't walk through the fire.
- The campfire updates via the game loop (needs a per-frame `update`).

## Capabilities

### New Capabilities
- `village-campfire`: a procedural, animated low-poly campfire that replaces the
  central placeholder, with a collider and a warm light.

### Modified Capabilities
<!-- game-world (village) is specified in the un-archived zelda-portfolio-demo change;
     this swaps the central prop without changing its other requirements. -->

## Impact

- **New file**: `src/world/Campfire.js` (procedural geometry + `update(dt)` flicker).
- **Modified files**: `src/world/Village.js` (remove the well mesh + its collider),
  `src/core/Game.js` (instantiate the campfire, add its collider, call `update` in the
  loop).
- **No new dependencies, no external assets.**
- **Performance**: one extra `PointLight` and a handful of small meshes — negligible.
