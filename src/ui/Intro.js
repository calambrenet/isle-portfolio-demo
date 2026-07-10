import { setLang, getLang, t } from '../core/i18n.js';

// Post-load intro modal (also used as a pause menu). Info + controls + language
// selector. Pauses gameplay until dismissed.
export class Intro {
  constructor() {
    this.el = document.getElementById('intro');
    this.startBtn = document.getElementById('intro-start');
    this.langButtons = [...document.querySelectorAll('.lang-btn')];

    for (const btn of this.langButtons) {
      btn.addEventListener('click', () => {
        setLang(btn.dataset.lang); // re-translates all [data-i18n], incl. the button
        this._markActiveLang();
      });
    }
    this._markActiveLang();
  }

  _markActiveLang() {
    for (const btn of this.langButtons) {
      btn.classList.toggle('active', btn.dataset.lang === getLang());
    }
  }

  // mode: 'start' (boot) or 'continue' (pause menu) → localized button label.
  show(onStart, mode = 'start') {
    if (!this.el) return;
    const key = mode === 'continue' ? 'btn.continue' : 'btn.start';
    this.startBtn.dataset.i18n = key;
    this.startBtn.textContent = t(key);
    this._markActiveLang();
    this.el.classList.remove('hidden');
    this.startBtn.onclick = () => {
      this.hide();
      onStart();
    };
  }

  hide() {
    if (this.el) this.el.classList.add('hidden');
  }
}
