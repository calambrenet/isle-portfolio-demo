export class LoadingScreen {
  constructor() {
    this.el = document.getElementById('loading');
    this.bar = document.getElementById('progress-bar');
    this.label = document.getElementById('progress-label');
  }

  setProgress(fraction) {
    const pct = Math.round(Math.min(1, Math.max(0, fraction)) * 100);
    if (this.bar) this.bar.style.width = pct + '%';
    if (this.label) this.label.textContent = pct + '%';
  }

  hide() {
    if (!this.el) return;
    this.el.classList.add('fade-out');
    setTimeout(() => this.el.classList.add('hidden'), 500);
  }
}
