# npc-dialogue Specification

## Purpose
TBD - created by archiving change zelda-portfolio-demo. Update Purpose after archive.
## Requirements
### Requirement: NPCs placed in the world
The system SHALL place several non-player characters in the village that the player
can approach.

#### Scenario: NPCs are present
- **WHEN** the player enters the village
- **THEN** multiple distinct NPCs are visible at fixed positions

### Requirement: Proximity interaction prompt
The system SHALL indicate when the player is close enough to an NPC to talk.

#### Scenario: Player near an NPC
- **WHEN** the player character moves within interaction range of an NPC
- **THEN** an interaction prompt is shown indicating the action button will start a
  conversation

#### Scenario: Player leaves range
- **WHEN** the player moves out of interaction range without interacting
- **THEN** the interaction prompt is hidden

### Requirement: Dialogue presentation
The system SHALL open a dialogue box when the player interacts with a nearby NPC and
present that NPC's conversation content.

#### Scenario: Start conversation
- **WHEN** the player triggers the interact action while in range of an NPC
- **THEN** a dialogue box opens showing the NPC's name and first line, and character
  movement input is suspended while dialogue is open

#### Scenario: Advance dialogue
- **WHEN** the player triggers the interact/advance action while a dialogue line is
  displayed
- **THEN** the next line is shown, or if it was the last line the dialogue box closes
  and character control is restored

#### Scenario: Close dialogue
- **WHEN** the dialogue reaches its end or the player dismisses it
- **THEN** the dialogue box closes and the interaction prompt reflects the current
  proximity state

### Requirement: Portfolio content delivered through dialogue
The system SHALL author NPC conversations to convey the developer's portfolio
information: identity, role/profession, services offered, selected work, and contact.

#### Scenario: Learning about the developer
- **WHEN** the player talks to the village NPCs
- **THEN** across the conversations the player learns who the developer is, what they
  do, examples of their work, and how to get in contact

#### Scenario: Content is data-driven
- **WHEN** the portfolio text needs to be updated
- **THEN** dialogue content can be edited as data without changing gameplay code

