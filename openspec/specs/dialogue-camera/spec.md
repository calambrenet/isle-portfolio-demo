# dialogue-camera Specification

## Purpose
TBD - created by archiving change dialogue-camera. Update Purpose after archive.
## Requirements
### Requirement: NPC faces the player on conversation start
The system SHALL rotate the NPC to face the player when a conversation begins.

#### Scenario: Conversation starts
- **WHEN** the player starts a conversation with an NPC
- **THEN** the NPC smoothly rotates to face the player

### Requirement: Player faces the NPC on conversation start
The system SHALL rotate the player to face the NPC while a conversation is open.

#### Scenario: Player turns to the NPC
- **WHEN** a conversation is open
- **THEN** the player character faces the NPC so the two look at each other

### Requirement: NPC restores orientation on conversation end
The system SHALL return the NPC to its initial orientation when the conversation ends.

#### Scenario: Conversation ends
- **WHEN** the conversation closes
- **THEN** the NPC smoothly rotates back to the orientation it had before the
  conversation

### Requirement: Cinematic dialogue camera
The system SHALL move the camera to a closer, side-angled framing of the two characters
while a conversation is open, so they are both visible and not aligned one behind the
other.

#### Scenario: Camera pushes in
- **WHEN** a conversation is open
- **THEN** the camera eases to a closer position offset to one side, framing both the
  player and the NPC

### Requirement: Camera restores on conversation end
The system SHALL return the camera to the normal follow view when the conversation
ends, respecting the user's current zoom.

#### Scenario: Return to follow
- **WHEN** the conversation closes
- **THEN** the camera eases back to the standard follow framing behind the player

### Requirement: Smooth transitions
The system SHALL blend the facing and camera changes smoothly, without snapping.

#### Scenario: No snap
- **WHEN** a conversation starts or ends
- **THEN** the NPC/player rotation and the camera position/orientation transition
  gradually over several frames

