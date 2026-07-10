import * as THREE from 'three';

// Wireframe visualization of all collision volumes, hidden by default. Toggle with
// Shift+C (wired in Game). Box3Helpers read their box each render, so helpers that
// reference the live Box3 objects (e.g. the moving enemy) follow automatically.
export class CollisionDebug {
  constructor(colliders, boundaryRadius, player) {
    this.group = new THREE.Group();
    this.group.visible = false;
    this.player = player;

    for (const box of colliders) {
      this.group.add(new THREE.Box3Helper(box, 0xffe14d));
    }

    this.group.add(circle(boundaryRadius, 0x35d6d6, 0.06));

    this._playerCircle = circle(player.radius, 0xff5ad6, 0.08);
    this.group.add(this._playerCircle);
  }

  toggle() {
    this.group.visible = !this.group.visible;
  }

  update() {
    if (!this.group.visible) return;
    this._playerCircle.position.set(this.player.position.x, 0.08, this.player.position.z);
  }
}

function circle(radius, color, y = 0.05, segments = 64) {
  const pts = [];
  for (let i = 0; i <= segments; i++) {
    const a = (i / segments) * Math.PI * 2;
    pts.push(new THREE.Vector3(Math.cos(a) * radius, y, Math.sin(a) * radius));
  }
  const geo = new THREE.BufferGeometry().setFromPoints(pts);
  return new THREE.Line(geo, new THREE.LineBasicMaterial({ color }));
}
