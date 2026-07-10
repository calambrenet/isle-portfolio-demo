## Why

The demo is Spanish-only, which limits reach for an international portfolio. Adding a
simple English/Spanish toggle — defaulting to English — makes it accessible to more
visitors while keeping the Spanish content. The user wants it deliberately simple: two
dictionaries, pick the active one, no persistence.

## What Changes

- Introduce a tiny **i18n layer**: two dictionaries (`en`, `es`) and a `t(key)` lookup
  using the current language. **Default: English.**
- Translate all user-facing text: **modals** (intro, loading, WebGL fallback, death),
  **buttons** (Comenzar/Continuar, Reaparecer, language), **HUD/prompts**, and **NPC
  dialogues**.
- Add a **language selector** in the **intro modal** (English / Español). Switching
  re-renders all visible text immediately.
- **No persistence** — language resets to English on reload (as requested).
- NPC dialogue lines become **bilingual** (an `en` and `es` set per NPC); the correct
  set is chosen by the current language when a conversation opens.

## Capabilities

### New Capabilities
- `i18n`: English/Spanish localization for all UI text and NPC dialogue, with a
  language selector in the intro modal and English as default.

### Modified Capabilities
<!-- intro-modal, npc-dialogue, conditional-dialogue, combat HUD, app-shell overlays
     (archived/un-archived) all get their strings routed through i18n; behavior is
     unchanged, only text is localized. -->

## Impact

- **New files**: `src/core/i18n.js` (dictionaries + `t` + `setLang` + DOM apply).
- **Modified files**:
  - `index.html` (mark static text with `data-i18n`; add the language selector to the
    intro modal).
  - `src/ui/Intro.js` (wire the selector; localize the start/continue button).
  - `src/data/npcs.js` (bilingual `lines` per NPC; keep `CONTACT_EMAIL`).
  - `src/entities/Npc.js` (`getLines` picks the set for the current language).
  - `src/main.js` (apply translations on boot; wire selector callback).
- **No new dependencies.**
