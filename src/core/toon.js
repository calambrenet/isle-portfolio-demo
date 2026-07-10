import * as THREE from 'three';
import { clone as skeletonClone } from 'three/addons/utils/SkeletonUtils.js';

// Banded gradient map shared by all toon materials for a consistent cel-shaded look.
let gradientMap = null;
export function getGradientMap() {
  if (gradientMap) return gradientMap;
  const colors = new Uint8Array([80, 150, 210, 255]); // 4 light bands
  gradientMap = new THREE.DataTexture(colors, colors.length, 1, THREE.RedFormat);
  gradientMap.minFilter = THREE.NearestFilter;
  gradientMap.magFilter = THREE.NearestFilter;
  gradientMap.needsUpdate = true;
  return gradientMap;
}

export function toonMaterial(color) {
  return new THREE.MeshToonMaterial({ color, gradientMap: getGradientMap() });
}

// Cheap inverted-hull outline: a back-face copy scaled slightly along normals.
// Not for skinned meshes (the copy would not deform with the skeleton).
export function addOutline(mesh, { thickness = 0.03, color = 0x23324a } = {}) {
  const outlineMat = new THREE.MeshBasicMaterial({ color, side: THREE.BackSide });
  const outline = new THREE.Mesh(mesh.geometry, outlineMat);
  outline.scale.multiplyScalar(1 + thickness);
  mesh.add(outline);
  return outline;
}

// Convert an imported model's materials to the cel-shaded look, preserving base
// color and texture. Enable `outline` only for static (non-skinned) models.
export function toonify(root, { outline = false } = {}) {
  // Collect meshes first: addOutline() adds child meshes, so converting during
  // traverse() would recurse into the freshly-added outlines forever.
  const meshes = [];
  root.traverse((o) => {
    if (o.isMesh) meshes.push(o);
  });
  for (const o of meshes) {
    const src = o.material;
    const color = src && src.color ? src.color.clone() : new THREE.Color(0xcccccc);
    const map = src && src.map ? src.map : null;
    o.material = new THREE.MeshToonMaterial({ color, map, gradientMap: getGradientMap() });
    o.castShadow = true;
    o.receiveShadow = true;
    if (outline && !o.isSkinnedMesh && o.geometry) addOutline(o, { thickness: 0.015 });
  }
  return root;
}

// Skinned-safe clone so multiple independent instances/animations work.
export function cloneModel(gltfScene) {
  return skeletonClone(gltfScene);
}

// Measure a model's bounds across ALL meshes (including SkinnedMesh, which
// Box3.setFromObject can skip) using each geometry's bind-pose box × world matrix.
function measureBounds(object) {
  object.updateWorldMatrix(true, true);
  const box = new THREE.Box3();
  const tmp = new THREE.Box3();
  object.traverse((o) => {
    if (o.isMesh && o.geometry) {
      if (!o.geometry.boundingBox) o.geometry.computeBoundingBox();
      tmp.copy(o.geometry.boundingBox).applyMatrix4(o.matrixWorld);
      box.union(tmp);
    }
  });
  return box;
}

// Recenter a model on the XZ plane, drop its feet to groundY, and (optionally)
// scale it to a target height. glTF models arrive with arbitrary scale/origin.
export function normalizeModel(object, { targetHeight = null, groundY = 0 } = {}) {
  const box = measureBounds(object);
  const size = new THREE.Vector3();
  box.getSize(size);
  if (targetHeight && Number.isFinite(size.y) && size.y > 1e-4) {
    object.scale.multiplyScalar(targetHeight / size.y);
  }
  const box2 = measureBounds(object);
  if (Number.isFinite(box2.min.y)) {
    const center = new THREE.Vector3();
    box2.getCenter(center);
    object.position.x -= center.x;
    object.position.z -= center.z;
    object.position.y -= box2.min.y - groundY;
  }
  return object;
}
