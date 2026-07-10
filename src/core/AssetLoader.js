import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { DRACOLoader } from 'three/addons/loaders/DRACOLoader.js';

// Loads glTF assets with Draco support and reports aggregate progress.
// The demo ships procedural placeholder geometry, so `assets` may be empty —
// in that case loadAll resolves immediately. Real CC0 models can be added later.
export class AssetLoader {
  constructor() {
    this.manager = new THREE.LoadingManager();
    const draco = new DRACOLoader();
    draco.setDecoderPath('https://www.gstatic.com/draco/versioned/decoders/1.5.7/');
    this.gltf = new GLTFLoader(this.manager);
    this.gltf.setDRACOLoader(draco);
    this.models = {};
  }

  onProgress(cb) {
    this.manager.onProgress = (_url, loaded, total) => cb(total ? loaded / total : 1);
  }

  // assets: { key: url } — rejects if any asset fails.
  loadAll(assets = {}) {
    const entries = Object.entries(assets);
    if (entries.length === 0) return Promise.resolve(this.models);
    return Promise.all(
      entries.map(
        ([key, url]) =>
          new Promise((resolve, reject) => {
            this.gltf.load(
              url,
              (gltf) => {
                this.models[key] = gltf;
                resolve();
              },
              undefined,
              reject
            );
          })
      )
    ).then(() => this.models);
  }

  // Tolerant load: missing/failed assets resolve to `null` so the app can fall
  // back to procedural placeholders. Returns { key: gltf | null }.
  loadOptional(assets = {}) {
    const entries = Object.entries(assets);
    if (entries.length === 0) return Promise.resolve(this.models);
    return Promise.all(
      entries.map(
        ([key, url]) =>
          new Promise((resolve) => {
            this.gltf.load(
              url,
              (gltf) => {
                this.models[key] = gltf;
                resolve();
              },
              undefined,
              () => {
                this.models[key] = null;
                console.warn(`[assets] "${key}" not loaded (${url}) — using placeholder`);
                resolve();
              }
            );
          })
      )
    ).then(() => this.models);
  }
}
