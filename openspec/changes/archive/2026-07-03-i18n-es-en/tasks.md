## 1. i18n core

- [x] 1.1 Create `src/core/i18n.js`: `lang` (default 'en'), `UI = { en, es }`
      dictionaries, `t(key)`, `getLang()`, `setLang(l)` (calls applyDom), `applyDom()`
      that fills `[data-i18n]` elements via `innerHTML`
- [x] 1.2 Populate the dictionaries with all UI keys: loading, fallback, intro (title,
      about, controls heads + control labels, contact, start, continue), death, prompt
      (action, talk), dialogue hint, energy label, language names

## 2. Static HTML

- [x] 2.1 Add `data-i18n="key"` to every static text element in `index.html`
      (loading, fallback, intro, death, prompt, dialogue hint, HUD energy label),
      keeping English as the default text
- [x] 2.2 Add a language selector (English / Español buttons) to the intro modal

## 3. Dynamic strings + selector wiring

- [x] 3.1 In `Intro.js`, set the start button via `mode` ('start'|'continue') →
      `dataset.i18n` + `t(mode)`; wire the selector buttons to `setLang` + active state
- [x] 3.2 In `main.js`, call `applyDom()` on boot; pass the mode to `intro.show`
      (`'start'` at boot, `'continue'` on Escape)

## 4. Bilingual NPC dialogue

- [x] 4.1 Restructure `src/data/npcs.js` so each NPC's `lines` is `{ en, es }`
      (arrays, or the mayor's `ctx` function per language); add English translations
- [x] 4.2 Update `Npc.getLines(ctx)` to pick `lines[getLang()]` then resolve
      array/function

## 5. Verify

- [x] 5.1 `npm run build` passes
- [ ] 5.2 In-browser: default English everywhere; selecting Español switches all
      modals/buttons/HUD/prompts instantly; NPC dialogue (incl. mayor alive/dead) shows
      the active language; reload returns to English — NEEDS USER
