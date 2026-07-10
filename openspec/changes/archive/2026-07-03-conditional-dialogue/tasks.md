## 1. Line resolution plumbing

- [x] 1.1 Add `Npc.getLines(ctx)`: if `data.lines` is a function call it with `ctx`,
      else return the array
- [x] 1.2 Change `Dialogue.open(npc, lines)` to use the passed `lines` (fallback to
      `npc.lines`); advance/render use the resolved lines
- [x] 1.3 In `Game._updateInteraction`, resolve lines with `{ enemyAlive:
      this.enemy.alive }` and pass them to `dialogue.open`

## 2. Mayor content

- [x] 2.1 In `src/data/npcs.js`, make the mayor's `lines` a function of `ctx`:
      alive → warn + ask to defeat the skeleton; dead → thank the player; both keep the
      portfolio/contact lines (reuse `CONTACT_EMAIL`)

## 3. Verify

- [x] 3.1 `npm run build` passes
- [ ] 3.2 In-browser: talk to the mayor (skeleton alive) → quest request; defeat the
      skeleton; talk again → thank-you variant; other NPCs unchanged — NEEDS USER
