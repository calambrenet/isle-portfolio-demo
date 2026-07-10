## Context

Conversations are driven from `Game._updateInteraction()`, which opens/advances/closes
the `Dialogue` (a DOM overlay) and already suspends player movement while open. The
camera is computed in `Game._updateCamera()`: desired = `player.position + offset`
(offset rotated by orbit yaw and scaled by zoom), an occlusion raycast, then
`camera.position.lerp(...)` and `camera.lookAt(head)`. NPCs (`Npc`) currently face the
island centre and only bob/idle; the player (`Player`) rotates only while moving.

## Goals / Non-Goals

**Goals:**
- On conversation start: NPC faces player, player faces NPC, camera moves to a closer
  3/4 side framing of the pair.
- On end: NPC restores its initial yaw, camera returns to follow (respecting zoom).
- Everything smoothed.

**Non-Goals:**
- Moving NPCs to new positions (only rotation changes — they don't walk).
- Multiple camera angles / shot-reverse-shot per line (single framing for the convo).
- Cutscene letterboxing, depth of field, or dialogue choices.
- Changing the dialogue UI/flow.

## Decisions

### Detect conversation start/end edges in Game
Track `this._talkingNpc`. In `_updateInteraction`, when the dialogue opens, set
`_talkingNpc = nearest`, call `nearest.faceTarget(player.position)` and
`player.faceTarget(nearest.group.position)`. When the dialogue transitions from open to
closed, call `_talkingNpc.resetFacing()`, `player.clearFace()`, and clear
`_talkingNpc`. Edge detection = compare `dialogue.isOpen` to a stored previous flag.

### NPC facing with smoothed yaw + restore
Add to `Npc`:
- Store `this._initYaw = group.rotation.y` at construction.
- `this._targetYaw = _initYaw`; in `update(dt)` lerp `group.rotation.y` toward
  `_targetYaw` via shortest-angle interpolation.
- `faceTarget(pos)` sets `_targetYaw = atan2(pos.x - x, pos.z - z)`.
- `resetFacing()` sets `_targetYaw = _initYaw`.
This gives smooth turn-to-face and turn-back for free through the existing per-frame
`update`.

### Player facing while dialogue is open
Add to `Player`:
- `faceTarget(pos)` stores `_faceYaw` (target); `clearFace()` sets it null.
- In `update`, when NOT moving and `_faceYaw != null`, lerp `group.rotation.y` toward
  it (reuse the existing `lerpAngle`). Movement still overrides when the player moves
  (won't happen while dialogue suspends input, but harmless).

### Cinematic camera framing
While `dialogue.isOpen` with a `_talkingNpc`, compute in `_updateCamera`:
- `a = player.position`, `b = npc.group.position`.
- `mid = (a + b) / 2`, raised by ~1.2 (chest height) → the look target.
- `axis = normalize(b - a)` (line between the two).
- `side = normalize(cross(UP, axis))` → perpendicular; pick a consistent sign so the
  shot is always angled to one side.
- `d = distance(a, b)`.
- Camera position = `mid + side * (d * 0.7 + 2.2) + UP * 1.6 - axis * 0.4`.
  This sits to one side, close, slightly toward the player, at a gentle height — a 3/4
  two-shot where the characters are not aligned.
Then look at `mid`. Occlusion pull-in can be skipped in dialogue mode (the framing is
controlled) or kept; keep it off to avoid the shot jumping.

### Blend both position and look target
Maintain `this._lookTarget` (a `Vector3`, initialized to the player head). Each frame,
lerp `camera.position` toward the chosen target (follow OR dialogue) and lerp
`_lookTarget` toward the chosen look point (head OR mid), then `camera.lookAt(_lookTarget)`.
Blending the look target (not snapping it) makes enter/exit smooth in both position and
aim. Use a slightly higher lerp for dialogue push-in feel (e.g. 0.1).

### Zoom/orbit during dialogue
Dialogue framing overrides the follow offset, so user zoom/orbit are ignored while
open; on close, `_updateCamera` returns to the follow branch which already uses `_zoom`
and `_camYaw`, so the user's zoom is respected again.

## Risks / Trade-offs

- **Side sign flips as characters’ relative angle changes** → Fix the `side` sign once
  at conversation start (store it) so the camera doesn’t swap sides mid-conversation.
- **Camera clipping into a house at the framed angle** → Acceptable for the demo; could
  add a light raycast later. Keep the offset modest so it rarely happens.
- **Player/NPC very close → tiny `d`** → Clamp the framing distance to a minimum so the
  shot never collapses.
- **Look-target snap on exit** → Solved by lerping `_lookTarget` rather than setting it.
- **NPC turned mid-idle animation looks odd** → Only yaw changes; idle clip keeps
  playing, which looks natural.

## Open Questions

- Which side (left/right) should the camera favor by default, or derive from the
  player’s approach direction?
- Exact push-in distance/height — start with the values above and tune in-browser.
- Should the player fully face the NPC, or keep a slight ¾ turn for a nicer profile?
