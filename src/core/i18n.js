// Tiny two-language layer (English default). No persistence. Static text is marked
// with data-i18n="key" in index.html and filled by applyDom(); JS-set text uses t(key).

let lang = 'en';

const UI = {
  en: {
    'loading.title': 'Loading the island…',
    'fallback.title': 'Your browser does not support WebGL',
    'fallback.text': "The 3D experience can't be shown. You can see my portfolio here:",
    'intro.title': "José Luis's Island",
    'intro.about':
      'Technical demo built with <strong>Three.js</strong> and <strong>Vite</strong> that mimics a 3D game in the style of <em>Zelda: Breath of the Wild</em>. It is the interactive portfolio of <strong>José Luis Castro</strong>: explore the island, talk to the villagers and face the skeleton.',
    'intro.controls.desktop': 'Keyboard / Mouse',
    'intro.controls.mobile': 'Mobile',
    'ctrl.move': 'Move',
    'ctrl.zoom': 'Camera zoom',
    'ctrl.rotate': 'Rotate camera',
    'ctrl.attack': 'Attack',
    'ctrl.talk': 'Talk',
    'ctrl.joystick': 'Move',
    'ctrl.actionBtn': 'Action / attack',
    'key.wasd': 'WASD / Arrows',
    'key.wheel': 'Wheel',
    'key.rightBtn': 'Right button',
    'key.leftClick': 'Left click',
    'key.spaceE': 'Space / E',
    'key.joystick': 'Joystick',
    'key.buttonA': 'Button A',
    'intro.contact': 'Contact:',
    'intro.repo': 'Code:',
    'btn.start': 'Start',
    'btn.continue': 'Continue',
    'death.title': 'You have fallen…',
    'btn.respawn': 'Respawn',
    'prompt.action': 'Action',
    'prompt.talk': 'Talk',
    'dialogue.continue': '▶ continue',
    'hud.energy': 'Energy',
    'lang.en': 'English',
    'lang.es': 'Español',
  },
  es: {
    'loading.title': 'Cargando la isla…',
    'fallback.title': 'Tu navegador no soporta WebGL',
    'fallback.text': 'No se puede mostrar la experiencia 3D. Puedes ver mi portfolio aquí:',
    'intro.title': 'La isla de José Luis',
    'intro.about':
      'Demo técnica construida con <strong>Three.js</strong> y <strong>Vite</strong> que imita un videojuego 3D estilo <em>Zelda: Breath of the Wild</em>. Es el portfolio interactivo de <strong>José Luis Castro</strong>: recorre la isla, habla con los vecinos y enfréntate al esqueleto.',
    'intro.controls.desktop': 'Teclado / Ratón',
    'intro.controls.mobile': 'Móvil',
    'ctrl.move': 'Moverse',
    'ctrl.zoom': 'Zoom de cámara',
    'ctrl.rotate': 'Rotar cámara',
    'ctrl.attack': 'Atacar',
    'ctrl.talk': 'Hablar',
    'ctrl.joystick': 'Moverse',
    'ctrl.actionBtn': 'Acción / atacar',
    'key.wasd': 'WASD / Flechas',
    'key.wheel': 'Rueda',
    'key.rightBtn': 'Botón derecho',
    'key.leftClick': 'Clic izquierdo',
    'key.spaceE': 'Espacio / E',
    'key.joystick': 'Joystick',
    'key.buttonA': 'Botón A',
    'intro.contact': 'Contacto:',
    'intro.repo': 'Código:',
    'btn.start': 'Comenzar',
    'btn.continue': 'Continuar',
    'death.title': 'Has caído…',
    'btn.respawn': 'Reaparecer',
    'prompt.action': 'Acción',
    'prompt.talk': 'Hablar',
    'dialogue.continue': '▶ continuar',
    'hud.energy': 'Energía',
    'lang.en': 'English',
    'lang.es': 'Español',
  },
};

export const getLang = () => lang;

export function t(key) {
  return UI[lang][key] ?? UI.en[key] ?? key;
}

export function setLang(l) {
  if (UI[l]) lang = l;
  applyDom();
}

// Fill every [data-i18n] element from the dictionary. innerHTML so inline markup
// (e.g. the contact mailto link) localizes; keys map to author-controlled strings only.
export function applyDom(root = document) {
  root.querySelectorAll('[data-i18n]').forEach((el) => {
    el.innerHTML = t(el.dataset.i18n);
  });
}
