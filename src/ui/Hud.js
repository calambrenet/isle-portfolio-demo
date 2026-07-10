// Player energy bar + death overlay with a respawn button.
export class Hud {
  constructor() {
    this.fill = document.getElementById('energy-fill');
    this.death = document.getElementById('death');
    this.respawnBtn = document.getElementById('respawn-btn');
  }

  setEnergy(fraction) {
    const pct = Math.round(Math.max(0, Math.min(1, fraction)) * 100);
    if (this.fill) {
      this.fill.style.width = pct + '%';
      this.fill.classList.toggle('low', fraction <= 0.3);
    }
  }

  showDeath(onRespawn) {
    if (!this.death) return;
    this.death.classList.remove('hidden');
    this.respawnBtn.onclick = () => {
      this.hideDeath();
      onRespawn();
    };
  }

  hideDeath() {
    if (this.death) this.death.classList.add('hidden');
  }
}
