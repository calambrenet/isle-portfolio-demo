## 1. Campfire entity

- [x] 1.1 Create `src/world/Campfire.js` with a `group`, `light`, `collider`, and
      `update(dt)`
- [x] 1.2 Build a ring of toon-grey stones (Icosahedron), varied by index
- [x] 1.3 Build 5 brown toon logs as a small leaning pyre, with outlines
- [x] 1.4 Build 3 flame cones using bright `MeshBasicMaterial` (orange/amber/pale core)
- [x] 1.5 Add a warm `PointLight` (shadowless) at the fire
- [x] 1.6 Add a small `Box3` collider (~0.75 radius) at the origin

## 2. Flicker animation

- [x] 2.1 In `update(dt)`, modulate flame `scale.y`/position and light `intensity` with
      layered sines + per-flame phase; keep amplitude subtle

## 3. Wire into the game and remove the well

- [x] 3.1 Remove the well mesh and its collider from `src/world/Village.js`
- [x] 3.2 In `Game._buildWorld`, instantiate the campfire, add its group + light to the
      scene, and push its collider into the world colliders
- [x] 3.3 Call `this.campfire.update(dt)` in `Game._frame`

## 4. Verify

- [x] 4.1 `npm run build` passes
- [ ] 4.2 In-browser: the cylinder is gone; the campfire shows with flickering flames
      and warm light; the player cannot walk through it — NEEDS USER
