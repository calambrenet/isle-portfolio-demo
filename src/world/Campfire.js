import * as THREE from 'three';
import { toonMaterial, addOutline } from '../core/toon.js';

// A procedural low-poly campfire: ring of stones, a small log pyre, flickering
// flames (self-lit), a warm point light, and a collider. Fully toon-styled.
export class Campfire {
  constructor(x = 0, z = 0) {
    this.group = new THREE.Group();
    this.group.position.set(x, 0, z);
    this._t = 0;
    this._flames = [];

    this._buildStones();
    this._buildLogs();
    this._buildEmbers();
    this._buildFlames();

    this.light = new THREE.PointLight(0xff8a3d, 6, 10, 2);
    this.light.position.set(x, 1.1, z);
    this.light.castShadow = false;
    this._lightBase = this.light.intensity;

    this.collider = new THREE.Box3(
      new THREE.Vector3(x - 0.75, 0, z - 0.75),
      new THREE.Vector3(x + 0.75, 1, z + 0.75)
    );
  }

  _buildStones() {
    const count = 8;
    for (let i = 0; i < count; i++) {
      const a = (i / count) * Math.PI * 2;
      const r = 0.85;
      const stone = new THREE.Mesh(
        new THREE.IcosahedronGeometry(0.22, 0),
        toonMaterial(i % 2 ? 0x9aa4ad : 0x828a92)
      );
      stone.position.set(Math.cos(a) * r, 0.14, Math.sin(a) * r);
      stone.rotation.set(a, a * 1.7, a * 0.5);
      stone.scale.set(1, 0.8 + (i % 3) * 0.12, 1);
      stone.castShadow = true;
      addOutline(stone, { thickness: 0.02 });
      this.group.add(stone);
    }
  }

  _buildLogs() {
    const count = 5;
    for (let i = 0; i < count; i++) {
      const a = (i / count) * Math.PI * 2 + 0.3;
      const log = new THREE.Mesh(
        new THREE.CylinderGeometry(0.08, 0.1, 1.0, 6),
        toonMaterial(0x8a5a34)
      );
      // Lean each log inward like a small pyre.
      log.position.set(Math.cos(a) * 0.28, 0.35, Math.sin(a) * 0.28);
      log.rotation.z = Math.cos(a) * 0.6;
      log.rotation.x = -Math.sin(a) * 0.6;
      log.castShadow = true;
      addOutline(log, { thickness: 0.02 });
      this.group.add(log);
    }
  }

  _buildEmbers() {
    const embers = new THREE.Mesh(
      new THREE.CylinderGeometry(0.35, 0.4, 0.1, 8),
      toonMaterial(0x2b2320)
    );
    embers.position.y = 0.06;
    this.group.add(embers);
  }

  _buildFlames() {
    const specs = [
      { r: 0.26, h: 0.8, y: 0.55, color: 0xff6a1a },
      { r: 0.17, h: 0.6, y: 0.6, color: 0xffb733 },
      { r: 0.09, h: 0.4, y: 0.62, color: 0xfff2b0 },
    ];
    specs.forEach((s, i) => {
      const flame = new THREE.Mesh(
        new THREE.ConeGeometry(s.r, s.h, 6),
        new THREE.MeshBasicMaterial({ color: s.color })
      );
      flame.position.y = s.y;
      this.group.add(flame);
      this._flames.push({ mesh: flame, baseY: s.y, baseH: s.h, phase: i * 1.7 });
    });
  }

  update(dt) {
    this._t += dt;
    const t = this._t;
    for (const f of this._flames) {
      const flick = 1 + 0.14 * Math.sin(t * 12 + f.phase) + 0.07 * Math.sin(t * 23 + f.phase);
      f.mesh.scale.y = flick;
      f.mesh.position.y = f.baseY + (flick - 1) * f.baseH * 0.5;
      f.mesh.position.x = Math.sin(t * 9 + f.phase) * 0.02;
      f.mesh.position.z = Math.cos(t * 7 + f.phase) * 0.02;
    }
    this.light.intensity = this._lightBase * (1 + 0.18 * Math.sin(t * 15));
  }
}
