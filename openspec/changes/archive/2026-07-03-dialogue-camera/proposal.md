## Why

Right now, starting a conversation changes nothing visually: the NPC keeps facing
wherever it spawned, the player keeps their orientation, and the camera stays in the
normal follow position (often directly behind, so the two characters overlap). RPGs
sell dialogue moments with a small cinematic beat — the characters turn to face each
other and the camera pushes in at a 3/4 angle. Adding this makes conversations feel
intentional and readable, and shows off the NPC models.

## What Changes

- When a conversation **starts**:
  - The **NPC rotates** to face the player.
  - The **player rotates** to face the NPC (so they look at each other).
  - The **camera** eases to a **closer**, **side-angled** framing of the two
    characters (not aligned behind), showing both in a pleasing 3/4 shot.
- While the conversation is **open**, the NPC and player hold that facing and the
  camera holds the dialogue framing.
- When the conversation **ends**:
  - The **NPC returns to its initial orientation**.
  - The **camera eases back** to the normal follow view (respecting the user's zoom).
- All transitions are **smoothed** (no snapping).

## Capabilities

### New Capabilities
- `dialogue-camera`: conversation-triggered facing (NPC + player face each other) and a
  cinematic side-angled close-up camera, with smooth enter/exit and restore-on-end.

### Modified Capabilities
<!-- npc-dialogue and player-controller (follow camera) are specified in the
     un-archived zelda-portfolio-demo change; this layers cinematic framing/facing on
     top without changing dialogue flow or movement/collision. -->

## Impact

- **Modified files**:
  - `src/entities/Npc.js` (face-target + restore, smoothed yaw).
  - `src/entities/Player.js` (optional face-target used while dialogue is open).
  - `src/core/Game.js` (detect conversation start/end; drive facing; compute and blend
    the dialogue camera framing; blend the look target).
- **No new dependencies, no assets.**
- **UX**: during dialogue the camera ignores follow/zoom framing and uses the
  cinematic shot; user zoom/orbit resume after the conversation.
