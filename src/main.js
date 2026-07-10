import { Game } from './core/Game.js';
import { AssetLoader } from './core/AssetLoader.js';
import { LoadingScreen } from './ui/LoadingScreen.js';
import { Intro } from './ui/Intro.js';
import { applyDom } from './core/i18n.js';
import { Ambience } from './core/Ambience.js';

function webglAvailable() {
  try {
    const c = document.createElement('canvas');
    return !!(window.WebGLRenderingContext && (c.getContext('webgl') || c.getContext('experimental-webgl')));
  } catch (e) {
    return false;
  }
}

async function boot() {
  applyDom(); // fill [data-i18n] text (default English)
  const loading = new LoadingScreen();

  if (!webglAvailable()) {
    document.getElementById('loading').classList.add('hidden');
    document.getElementById('fallback').classList.remove('hidden');
    return;
  }

  const loader = new AssetLoader();
  loader.onProgress((f) => loading.setProgress(f));

  // Real CC0 models (run `npm run fetch-assets` to download them). Any that are
  // missing resolve to null and the game falls back to procedural placeholders.
  const models = await loader.loadOptional({
    hero: 'assets/hero.glb',
    house1: 'assets/house1.glb',
    house2: 'assets/house2.glb',
    house3: 'assets/house3.glb',
    tree1: 'assets/tree1.glb',
    tree2: 'assets/tree2.glb',
    grass: 'assets/grass.glb',
    flowers: 'assets/flowers.glb',
    bush: 'assets/bush.glb',
    rock: 'assets/rock.glb',
    mushroom: 'assets/mushroom.glb',
    npc1: 'assets/npc1.glb',
    npc2: 'assets/npc2.glb',
    npc3: 'assets/npc3.glb',
    npc4: 'assets/npc4.glb',
    npc5: 'assets/npc5.glb',
    enemy: 'assets/skeleton.glb',
  });
  loading.setProgress(1);

  const canvas = document.getElementById('game');
  const game = new Game(canvas, models);
  game.paused = true; // gate input until the intro modal is dismissed
  game.start();

  // Small delay so the loading screen is perceptible and the first frame is ready.
  setTimeout(() => loading.hide(), 400);

  // Looping ambience; starts on the first user gesture (intro dismiss).
  const ambience = new Ambience();

  // Show the intro just as the loading screen fades, over the live scene.
  const intro = new Intro();
  setTimeout(() => intro.show(() => {
    game.paused = false;
    ambience.start();
  }), 500);

  // Escape opens the same modal as a pause menu ("Continuar").
  window.addEventListener('keydown', (e) => {
    if (e.code === 'Escape' && !game.paused) {
      game.paused = true;
      ambience.pause();
      intro.show(() => {
        game.paused = false;
        ambience.resume();
      }, 'continue');
    }
  });
}

boot();
