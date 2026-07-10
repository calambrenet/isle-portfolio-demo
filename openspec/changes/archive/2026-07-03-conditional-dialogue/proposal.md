## Why

Mayor Bram asks the player to defeat the skeleton, but his dialogue is static: after
the player kills it, he keeps asking for help as if nothing happened. NPC dialogue
should react to game state. Concretely, once the skeleton is dead the mayor should
**thank the player** instead of repeating the quest, which makes the little quest feel
complete and rewarding.

## What Changes

- Allow NPC dialogue to be **context-aware**: an NPC can provide different lines based
  on game state (here: whether the enemy is alive).
- **Mayor Bram**:
  - While the skeleton is **alive** → warns about it and asks the player to defeat it
    (current behavior), plus the portfolio/contact lines.
  - Once the skeleton is **dead** → **thanks the player** for defeating it and says the
    village is safe, plus the portfolio/contact lines.
- The correct variant is chosen **each time the conversation starts**, so it reflects
  the current state.

## Capabilities

### New Capabilities
- `conditional-dialogue`: NPC dialogue that can vary with game state (starting with the
  enemy alive/dead), resolved when a conversation opens.

### Modified Capabilities
<!-- npc-dialogue (from the un-archived zelda-portfolio-demo change) gains state-aware
     line resolution; the open/advance/close flow is unchanged. -->

## Impact

- **Modified files**:
  - `src/data/npcs.js` (mayor gets alive/dead line variants; content only).
  - `src/entities/Npc.js` (a `getLines(ctx)` resolver: function/variant → array).
  - `src/ui/Dialogue.js` (`open(npc, lines)` uses the resolved lines).
  - `src/core/Game.js` (pass `{ enemyAlive }` context when opening a conversation).
- **No new dependencies.**
