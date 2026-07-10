// DOM overlay: interaction prompt + dialogue box. Presents NPC lines and tracks
// open/advance/close state. The game loop suspends movement while `isOpen`.
export class Dialogue {
  constructor() {
    this.prompt = document.getElementById('prompt');
    this.dialogue = document.getElementById('dialogue');
    this.nameEl = document.getElementById('dialogue-name');
    this.textEl = document.getElementById('dialogue-text');

    this.isOpen = false;
    this._npc = null;
    this._lines = [];
    this._index = 0;
  }

  showPrompt() {
    if (!this.isOpen) this.prompt.classList.remove('hidden');
  }
  hidePrompt() {
    this.prompt.classList.add('hidden');
  }

  open(npc, lines) {
    this.isOpen = true;
    this._npc = npc;
    this._lines = lines || npc.lines;
    this._index = 0;
    this.hidePrompt();
    this.nameEl.textContent = npc.name;
    this._render();
    this.dialogue.classList.remove('hidden');
  }

  // Advance to next line; closes after the last one.
  advance() {
    if (!this.isOpen) return;
    this._index += 1;
    if (this._index >= this._lines.length) {
      this.close();
    } else {
      this._render();
    }
  }

  close() {
    this.isOpen = false;
    this._npc = null;
    this.dialogue.classList.add('hidden');
  }

  _render() {
    this.textEl.innerHTML = this._lines[this._index];
  }
}
