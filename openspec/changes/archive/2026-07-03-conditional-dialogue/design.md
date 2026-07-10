## Context

NPC dialogue is static data in `src/data/npcs.js` (`lines: [...]` per NPC). `Npc`
stores `this.lines = data.lines`. `Dialogue.open(npc)` reads `npc.lines`, then
`advance()` walks them. Conversations start from `Game._updateInteraction()` via
`this.dialogue.open(nearest)`. The enemy's state is available as `this.enemy.alive`.
Nothing today passes game state into dialogue.

## Goals / Non-Goals

**Goals:**
- Let an NPC's lines vary with game state, resolved at conversation start.
- Mayor: quest-request lines while the skeleton is alive; thank-you lines once it's
  dead.

**Non-Goals:**
- A general quest/flags system or persistence across reloads.
- Per-line branching or player choices.
- Changing the dialogue open/advance/close UI flow.

## Decisions

### Resolve lines at open time with a small context object
Add `Npc.getLines(ctx)` that returns the concrete array:
- If `data.lines` is a **function**, call it with `ctx` and use the result.
- Otherwise return the array as-is.
This keeps `npcs.js` as data (a plain function of `ctx`, no imports) and leaves all
other NPCs (static arrays) untouched.

`Dialogue.open(npc, lines)` takes the already-resolved `lines` (falling back to
`npc.lines` if omitted, for safety). `Game` resolves them when opening:
```
const lines = nearest.getLines({ enemyAlive: this.enemy.alive });
this.dialogue.open(nearest, lines);
```
Resolving at open (not construction) means it reflects the current state every time.

### Mayor content
`npcs.js` mayor `lines` becomes a function of `ctx`:
- `ctx.enemyAlive === true` → warn + ask to defeat the skeleton (north, behind the
  houses), then the existing portfolio/contact lines.
- `ctx.enemyAlive === false` → thank the player for defeating the skeleton and say the
  village is safe, then the portfolio/contact lines.
Reuse `CONTACT_EMAIL` for the mailto line in both variants.

### Why a function over a `{alive, dead}` map
A function is the most general (future NPCs can key off any ctx field) and is trivial
to read; the map would only cover this one axis. Both are data-only; function chosen for
flexibility.

## Risks / Trade-offs

- **`Npc.lines` becomes unused for the mayor** → `getLines` is the single source; other
  code paths already go through `Dialogue`, so this is safe. Keep `this.lines` for
  static NPCs (still used as the fallback).
- **Context plumbing** → Only `enemyAlive` is passed now; the ctx object makes it easy
  to add more fields later without signature churn.
- **State captured at open, not live** → Intended: dialogue shouldn't flip mid-sentence
  if the enemy dies while talking (it can't — combat is suspended during dialogue).

## Open Questions

- Any other NPCs that should react to the skeleton being defeated (e.g. the innkeeper),
  or just the mayor for now? (Current scope: mayor only.)
