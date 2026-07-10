## 1. NPC facing

- [x] 1.1 In `Npc`, store `_initYaw` at construction and add `_targetYaw`
- [x] 1.2 Add `faceTarget(pos)` (yaw = `atan2(dx, dz)`) and `resetFacing()`
- [x] 1.3 In `Npc.update(dt)`, lerp `group.rotation.y` toward `_targetYaw`
      (shortest-angle)

## 2. Player facing

- [x] 2.1 In `Player`, add `faceTarget(pos)` / `clearFace()` storing `_faceYaw`
- [x] 2.2 In `Player.update`, when not moving and `_faceYaw != null`, lerp yaw toward it

## 3. Conversation start/end detection in Game

- [x] 3.1 Track `_talkingNpc` and a previous `dialogueOpen` flag for edge detection
- [x] 3.2 On open: set `_talkingNpc`, call `npc.faceTarget(player.pos)` and
      `player.faceTarget(npc.pos)`; store the camera side sign once
- [x] 3.3 On close: `npc.resetFacing()`, `player.clearFace()`, clear `_talkingNpc`

## 4. Cinematic dialogue camera

- [x] 4.1 Add `_lookTarget` (Vector3) and lerp `camera.lookAt(_lookTarget)` every frame
- [x] 4.2 In `_updateCamera`, when dialogue is open with `_talkingNpc`, compute the
      side-angled two-shot target position and `mid` look point (clamp min distance)
- [x] 4.3 Blend camera position + look target toward the dialogue framing; skip
      occlusion pull-in in dialogue mode
- [x] 4.4 When not in dialogue, use the existing follow framing (zoom/orbit respected)

## 5. Verify

- [x] 5.1 `npm run build` passes
- [ ] 5.2 In-browser: starting a talk turns NPC + player to face each other and pushes
      the camera to a close 3/4 shot; ending restores NPC orientation and the follow
      camera; transitions are smooth — NEEDS USER
