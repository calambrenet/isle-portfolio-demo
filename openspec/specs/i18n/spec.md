# i18n Specification

## Purpose
TBD - created by archiving change i18n-es-en. Update Purpose after archive.
## Requirements
### Requirement: Two languages with English default
The system SHALL support English and Spanish, and SHALL default to English on load.

#### Scenario: Default language
- **WHEN** the game loads
- **THEN** all text is shown in English

### Requirement: Language selector in the intro modal
The system SHALL provide a language selector in the intro modal to switch between
English and Spanish.

#### Scenario: Switch to Spanish
- **WHEN** the user selects Spanish in the intro modal
- **THEN** the modal and all visible text switch to Spanish immediately

#### Scenario: Switch back to English
- **WHEN** the user selects English
- **THEN** the visible text switches back to English

### Requirement: All UI text localized
The system SHALL localize all user-facing UI text: modals (intro, loading, WebGL
fallback, death), buttons, HUD labels, and interaction prompts.

#### Scenario: UI reflects language
- **WHEN** a language is active
- **THEN** modal text, button labels, the energy label, and the interaction prompt are
  shown in that language

### Requirement: NPC dialogue localized
The system SHALL show NPC dialogue in the current language, choosing the correct line
set when a conversation opens.

#### Scenario: Dialogue in active language
- **WHEN** the player talks to an NPC while a language is active
- **THEN** the dialogue lines are shown in that language

#### Scenario: Conditional dialogue stays localized
- **WHEN** the mayor's dialogue depends on the skeleton being alive/dead
- **THEN** the correct variant is shown in the active language

### Requirement: No persistence
The system SHALL NOT persist the language selection; it resets to English on reload.

#### Scenario: Reset on reload
- **WHEN** the user selects Spanish and then reloads the page
- **THEN** the language is English again

