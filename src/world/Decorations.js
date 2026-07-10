import * as THREE from 'three';
import { toonify, normalizeModel } from '../core/toon.js';

// Scatters small decorative props (grass, flowers, bushes, rocks, mushrooms) across
// the open grass ring, avoiding the village center and the player's spawn. Purely
// visual — no colliders. Uses a seeded PRNG so the layout is stable across reloads.
const PROP_TYPES = [
  { key: 'grass', count: 130, height: 0.5, outline: false },
  { key: 'flowers', count: 45, height: 0.45, outline: false },
  { key: 'bush', count: 32, height: 0.9, outline: true },
  { key: 'rock', count: 26, height: 0.8, outline: true, collide: true },
  { key: 'mushroom', count: 16, height: 0.35, outline: true },
];

const INNER = 11; // keep clear of the village + spawn
const MARGIN = 2; // keep inside the tree line

function mulberry32(seed) {
  return function () {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export class Decorations {
  constructor(models = {}, { boundaryRadius = 20 } = {}) {
    this.group = new THREE.Group();
    this.colliders = [];
    const rand = mulberry32(1337);
    const outer = boundaryRadius - MARGIN;

    for (const type of PROP_TYPES) {
      const gltf = models[type.key];
      if (!gltf) continue;
      const template = this._template(gltf, type);
      for (let i = 0; i < type.count; i++) {
        // Uniform disc sampling in the ring [INNER, outer].
        const a = rand() * Math.PI * 2;
        const r = Math.sqrt(rand()) * (outer * outer - INNER * INNER) + INNER * INNER;
        const radius = Math.sqrt(r);
        const x = Math.cos(a) * radius;
        const z = Math.sin(a) * radius;

        const inst = template.clone(true);
        inst.position.set(x, 0, z);
        inst.rotation.y = rand() * Math.PI * 2;
        const s = 0.8 + rand() * 0.5;
        inst.scale.multiplyScalar(s);
        this.group.add(inst);

        if (type.collide) {
          // Small footprint collider hugging the rock base.
          const half = type.height * 0.45 * s;
          this.colliders.push(
            new THREE.Box3(
              new THREE.Vector3(x - half, 0, z - half),
              new THREE.Vector3(x + half, type.height * s, z + half)
            )
          );
        }
      }
    }
  }

  // A normalized, cel-shaded template wrapped in a holder so its feet sit at y=0
  // and it is centered at the origin; instances clone this and share geometry/material.
  _template(gltf, type) {
    const model = gltf.scene.clone(true);
    toonify(model, { outline: type.outline });
    normalizeModel(model, { targetHeight: type.height });
    const holder = new THREE.Group();
    holder.add(model);
    return holder;
  }
}
