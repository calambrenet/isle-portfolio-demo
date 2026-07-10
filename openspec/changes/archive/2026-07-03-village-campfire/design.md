## Context

`src/world/Village.js` builds a grey `CylinderGeometry` "well" at the origin and pushes
a matching `Box3` collider. We want to replace it with a stylized low-poly campfire.
The project already has toon helpers (`toonMaterial`, `addOutline`) in
`src/core/toon.js`, a per-frame update loop in `Game._frame`, and a world colliders
array assembled in `Game._buildWorld`.

## Goals / Non-Goals

**Goals:**
- Procedural campfire (logs + stones + flames) at the village centre, toon-styled.
- Subtle flame flicker animated each frame.
- A warm point light and a collider.
- Remove the old cylinder cleanly.

**Non-Goals:**
- Particle systems, smoke, or sparks (keep it simple primitives).
- Sound effects (separate concern).
- External glTF assets (this is fully procedural).
- Dynamic shadows from the fire light (keep the light shadowless for perf).

## Decisions

### A self-contained `Campfire` class with `update(dt)`
Create `src/world/Campfire.js` exposing `{ group, light, collider, update(dt) }`:
- **Stones**: 6–8 `IcosahedronGeometry`/`DodecahedronGeometry` toon-grey rocks in a
  ring (radius ~0.9), varied scale/rotation (deterministic, index-based — no RNG).
- **Logs**: 4–5 short `CylinderGeometry` (brown toon) laid crossed/leaning inward like
  a small pyre; add outlines for the toon edge.
- **Embers/base**: a small dark disc or a couple of charred log ends in the middle.
- **Flames**: 2–3 `ConeGeometry` using bright `MeshBasicMaterial` (orange, yellow,
  and a small white core) so they read as glowing (toon shading would darken them).
  Slight additive feel via layering cones.
- **Light**: one `PointLight` (warm ~0xff8a3d), modest range, `castShadow = false`.

### Flicker animation
In `update(dt)`, drive a time accumulator and modulate the flames' `scale.y`/position
and the light `intensity` with layered sines (e.g. `sin(t*12) + 0.5*sin(t*23)`) plus a
tiny per-flame phase offset. Deterministic, cheap, and reads as fire. No `Math.random`
needed (varying by index/frequency is enough).

### Placement, collision, and loop wiring
- Instantiate the campfire at the origin in `Game._buildWorld` (where the village is
  built). Add `campfire.group` to the scene and `campfire.light` to the scene.
- Push `campfire.collider` (a small `Box3`, radius ~0.9) into the world colliders array
  so the existing kinematic collision blocks the player — same mechanism as houses.
- Remove the well mesh and its collider from `Village.js`.
- Call `this.campfire.update(dt)` in `Game._frame` alongside the other updates.

### Why procedural over an asset
No download needed, fully controllable style/scale, trivially animated, and it matches
the existing procedural fallbacks. If a CC0 campfire model is ever preferred, it can
replace the internals behind the same class later.

## Risks / Trade-offs

- **Flames look flat under toon lighting** → Use `MeshBasicMaterial` for flames (self-
  lit, ignores scene lights) so they stay bright; keep logs/stones on `toonMaterial`.
- **Point light hurts perf on mobile** → Single light, no shadows, modest distance;
  negligible. Can be gated later if needed.
- **Collider vs visual mismatch** → Size the collider to the stone ring (~0.9) so it
  feels right and matches the old well footprint.
- **Flicker too strong / distracting** → Keep amplitude small (±10–15% scale, small
  intensity swing).

## Open Questions

- Include a subtle emissive ground glow decal under the fire, or just the light?
- Later: add crackle SFX and smoke, or keep purely visual for the demo?
