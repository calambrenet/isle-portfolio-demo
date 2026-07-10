import * as THREE from 'three';
import { toonMaterial, addOutline, toonify, cloneModel, normalizeModel } from '../core/toon.js';

// A small village. Uses real CC0 house models when provided, otherwise placeholder
// boxes. Colliders and positions are identical in both cases.
export class Village {
  constructor(models = {}) {
    this.group = new THREE.Group();
    this.colliders = [];

    const houseModels = [models.house1, models.house2, models.house3].filter(Boolean);

    const houses = [
      { x: -6, z: -4, w: 3, d: 3, h: 3, roof: 0xd66a4b },
      { x: 6, z: -4, w: 3.5, d: 3, h: 2.6, roof: 0xcf9b3b },
      { x: -7, z: 3, w: 3, d: 3.5, h: 3.2, roof: 0x6b8fbf },
      { x: 7, z: 4, w: 3, d: 3, h: 2.8, roof: 0x8a6bbf },
      { x: 0, z: -8, w: 4, d: 3, h: 3.4, roof: 0xd66a4b },
    ];
    houses.forEach((h, i) => {
      const model = houseModels.length ? houseModels[i % houseModels.length] : null;
      if (model) this._modelHouse(h, model);
      else this._house(h);
    });
    // The village centre is occupied by the campfire (see Campfire.js), added by Game.
  }

  _modelHouse({ x, z, h }, gltf) {
    const S = 1.45; // scale up real house models
    const house = cloneModel(gltf.scene);
    toonify(house, { outline: true });
    normalizeModel(house, { targetHeight: h * S });
    house.position.set(x, 0, z);
    this.group.add(house);

    // Collider from the model's real footprint, inset a little so it hugs the walls
    // (rather than the roof overhang / chimney).
    house.updateWorldMatrix(true, true);
    const bb = new THREE.Box3().setFromObject(house);
    const insetX = (bb.max.x - bb.min.x) * 0.18;
    const insetZ = (bb.max.z - bb.min.z) * 0.18;
    this.colliders.push(
      new THREE.Box3(
        new THREE.Vector3(bb.min.x + insetX, 0, bb.min.z + insetZ),
        new THREE.Vector3(bb.max.x - insetX, bb.max.y, bb.max.z - insetZ)
      )
    );
  }

  _house({ x, z, w, d, h, roof }) {
    const house = new THREE.Group();

    const walls = new THREE.Mesh(
      new THREE.BoxGeometry(w, h, d),
      toonMaterial(0xf3ead2)
    );
    walls.position.y = h / 2;
    walls.castShadow = true;
    walls.receiveShadow = true;
    addOutline(walls, { thickness: 0.015 });

    const roofMesh = new THREE.Mesh(
      new THREE.ConeGeometry(Math.max(w, d) * 0.85, h * 0.6, 4),
      toonMaterial(roof)
    );
    roofMesh.rotation.y = Math.PI / 4;
    roofMesh.position.y = h + h * 0.3;
    addOutline(roofMesh, { thickness: 0.02 });

    house.add(walls, roofMesh);
    house.position.set(x, 0, z);
    this.group.add(house);

    this.colliders.push(
      new THREE.Box3(
        new THREE.Vector3(x - w / 2, 0, z - d / 2),
        new THREE.Vector3(x + w / 2, h, z + d / 2)
      )
    );
  }
}
