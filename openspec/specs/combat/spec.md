# combat Specification

## Purpose
TBD - created by archiving change enemy-combat. Update Purpose after archive.
## Requirements
### Requirement: Skeleton enemy behind the village
The system SHALL place a skeleton enemy behind the village that renders with its
animations.

#### Scenario: Enemy present
- **WHEN** the world loads
- **THEN** a skeleton enemy stands behind the village and plays an idle animation

### Requirement: Enemy aggro and chase
The system SHALL make the enemy chase the player when the player is within aggro range,
and idle otherwise.

#### Scenario: Player approaches
- **WHEN** the player moves within the enemy's aggro range
- **THEN** the enemy turns to face the player and moves toward them with a run/walk
  animation

#### Scenario: Player far away
- **WHEN** the player is outside aggro range
- **THEN** the enemy stops chasing and returns to idle

### Requirement: Enemy attacks the player
The system SHALL have the enemy attack the player when within attack range, on a
cooldown, reducing the player's energy.

#### Scenario: Enemy in range
- **WHEN** the enemy is within attack range of the player and its cooldown has elapsed
- **THEN** the enemy plays an attack animation and the player loses energy

### Requirement: Player attacks with left mouse button
The system SHALL let the player attack with the left mouse button, damaging the enemy
when it is in front and within melee range.

#### Scenario: Successful hit
- **WHEN** the player presses the left mouse button with the enemy in front and in
  melee range
- **THEN** the player plays an attack animation, the enemy loses health and plays a
  hit-react animation

#### Scenario: Miss
- **WHEN** the player attacks with no enemy in front/in range
- **THEN** the player plays the attack animation but no damage is dealt

#### Scenario: No attacking during dialogue
- **WHEN** a dialogue is open
- **THEN** left-click does not trigger an attack

### Requirement: Enemy death
The system SHALL kill the enemy when its health reaches zero.

#### Scenario: Enemy defeated
- **WHEN** the enemy's health reaches zero
- **THEN** it plays a death animation, stops attacking/chasing, and no longer damages
  or blocks the player

### Requirement: Player energy bar
The system SHALL display a player energy (health) bar that reflects current energy.

#### Scenario: Energy changes
- **WHEN** the player takes damage or is healed/reset
- **THEN** the energy bar updates to show the current value

### Requirement: Player death and respawn
The system SHALL kill the player when energy reaches zero and offer a respawn.

#### Scenario: Player dies
- **WHEN** the player's energy reaches zero
- **THEN** the player plays a death animation, movement/attack input is disabled, and a
  death overlay is shown

#### Scenario: Respawn
- **WHEN** the player chooses to respawn from the death overlay
- **THEN** energy is restored, the player returns to a safe position with control
  regained, and the enemy is reset so the fight can be retried

### Requirement: Smooth combat animation transitions
The system SHALL blend combat animations (attack, hit-react, death) with the existing
idle/move states.

#### Scenario: Attack then return
- **WHEN** an attack animation finishes
- **THEN** the character returns to its idle/move state without snapping

