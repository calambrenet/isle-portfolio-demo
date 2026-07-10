# conditional-dialogue Specification

## Purpose
TBD - created by archiving change conditional-dialogue. Update Purpose after archive.
## Requirements
### Requirement: State-aware NPC dialogue
The system SHALL allow an NPC's dialogue lines to depend on current game state,
resolved when the conversation starts.

#### Scenario: Lines resolved on open
- **WHEN** the player starts a conversation with an NPC that defines state-dependent
  lines
- **THEN** the lines shown are chosen based on the current game state at that moment

#### Scenario: Static NPCs unaffected
- **WHEN** the player talks to an NPC with plain (non-conditional) lines
- **THEN** those lines are shown unchanged

### Requirement: Mayor reacts to the skeleton being alive or dead
The system SHALL give Mayor Bram different dialogue depending on whether the skeleton
enemy is alive or defeated.

#### Scenario: Skeleton alive
- **WHEN** the player talks to the mayor while the skeleton is alive
- **THEN** the mayor warns about the skeleton and asks the player to defeat it

#### Scenario: Skeleton defeated
- **WHEN** the player talks to the mayor after the skeleton has been defeated
- **THEN** the mayor thanks the player for defeating it and does not repeat the request

#### Scenario: Reflects current state each time
- **WHEN** the player talks to the mayor, defeats the skeleton, and talks again
- **THEN** the second conversation shows the thank-you variant, not the quest request

