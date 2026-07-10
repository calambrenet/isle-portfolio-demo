## Context

All user text is currently Spanish, split between static HTML (`index.html`: loading,
fallback, intro modal, death overlay, prompt, dialogue hint) and JS (`src/data/npcs.js`
dialogue; `Intro.js` button label; HUD/energy label in HTML). `Npc.getLines(ctx)`
already resolves lines (array or function). The intro modal + `Game.paused` gate are in
place. The user wants maximum simplicity: two dictionaries, pick the active one, no
storage.

## Goals / Non-Goals

**Goals:**
- English (default) + Spanish for every visible string, incl. NPC dialogue.
- A language selector in the intro modal that re-renders instantly.
- Dead-simple implementation; no persistence, no libraries.

**Non-Goals:**
- More than two languages; pluralization/ICU; RTL.
- Saving the choice (localStorage/URL) — resets to English on reload.
- Translating code comments or asset/credit files.

## Decisions

### A tiny i18n module with `data-i18n` for static text
`src/core/i18n.js`:
```
let lang = 'en';
const UI = { en: { ... }, es: { ... } };     // keyed UI strings
export const getLang = () => lang;
export function t(key) { return (UI[lang][key] ?? UI.en[key] ?? key); }
export function setLang(l) { lang = l; applyDom(); }
export function applyDom(root = document) {
  root.querySelectorAll('[data-i18n]').forEach(el => { el.innerHTML = t(el.dataset.i18n); });
}
```
- **Static HTML**: annotate each text node with `data-i18n="key"`. `applyDom()` fills it
  from the dictionary. HTML ships with English defaults (matches the default lang), so
  even before JS runs (loading screen) it reads correctly.
- `innerHTML` (not `textContent`) so strings with inline markup (e.g. the contact
  mailto link) localize cleanly. Keys map to safe, author-controlled strings only.

### Language selector in the intro modal
Add two buttons (English / Español) to `#intro`. Clicking calls `setLang('en'|'es')`,
which runs `applyDom()` to re-translate everything visible (modal + HUD + prompt).
Optionally mark the active button. Wiring lives in `Intro.js` (or `main.js`), calling
`setLang`.

### Dynamic strings via `t()`
Strings set from JS use `t(key)`:
- Intro start button: `t('start')` vs `t('continue')` — `Intro.show(onStart, mode)`
  sets `startBtn.dataset.i18n = mode` and text `t(mode)`, so a later `applyDom()` (on
  language switch) re-localizes it too.
- Any other JS-set text (if added) calls `t()`.

### Bilingual NPC dialogue
Restructure each NPC's `lines` to `{ en: <arr|fn>, es: <arr|fn> }`. `Npc.getLines(ctx)`
picks the current language then resolves:
```
getLines(ctx = {}) {
  const set = this.data.lines[getLang()] ?? this.data.lines.en;
  return typeof set === 'function' ? set(ctx) : set;
}
```
The mayor keeps its `ctx.enemyAlive` function form — in both languages. Content is the
existing Spanish plus straightforward English translations (kept simple per the user).

### Boot
In `main.js`, call `applyDom()` once after the DOM is ready (lang is 'en', so it just
confirms English). The selector drives subsequent changes. No storage read/write.

## Risks / Trade-offs

- **`innerHTML` + keys** → Only used for author-controlled dictionary strings (no user
  input), so no injection risk; enables the mailto link string.
- **Keeping two dictionaries in sync** → Small surface; a missing key falls back to
  English (`?? UI.en[key] ?? key`) so nothing breaks.
- **Dialogue open during language switch** → Won't happen (switch is in the intro/pause
  modal while paused, no dialogue open). New conversations pick the current language.
- **Default English but Spanish audience** → Explicit user choice; selector is one click
  away in the first modal.

## Open Questions

- Selector style: two text buttons ("English" / "Español"), or flags/segmented control?
  (Plan: two simple buttons, active one highlighted.)
- English wording for NPC dialogue — direct translations of the current Spanish lines
  are fine per "no te compliques"; confirm tone if needed.
