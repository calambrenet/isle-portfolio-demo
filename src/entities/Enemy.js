import * as THREE from 'three';
import { toonify, cloneModel, normalizeModel } from '../core/toon.js';
import { resolveMovement } from '../world/collision.js';

const HEIGHT = 1.9;
const ENEMY_HP = 60;
const ENEMY_DMG = 12;
const SPEED = 2.6;
const AGGRO = 12;
const ATTACK_RANGE = 2.0;
const ATTACK_CD = 1.4; // seconds between attacks
const STRIKE_AT = 0.55; // seconds into the attack when the hit lands
const TURN_LERP = 0.15;

// Skeleton enemy with a small state machine: idle → chase → attack → (hit) → dead.
export class Enemy {
  constructor(gltf, world, x = 0, z = -13) {
    this.world = world;
    this.group = new THREE.Group();
    this.group.position.set(x, 0, z);
    this._spawn = this.group.position.clone();
    this.radius = 0.5;
    this.health = ENEMY_HP;
    this.alive = true;

    this._busy = null; // 'attack' | 'hit' | 'death'
    this._cd = 0;
    this._attackT = null;
    this._dmgApplied = false;
    this._patrolTarget = null;
    this._lying = false;

    this.collider = new THREE.Box3();
    this._updateCollider();

    if (gltf) this._initModel(gltf);
  }

  _initModel(gltf) {
    const model = cloneModel(gltf.scene);
    toonify(model, { outline: false });
    normalizeModel(model, { targetHeight: HEIGHT });
    this.model = model;
    this._modelBaseY = model.position.y;
    this.group.add(model);

    const clips = gltf.animations || [];
    const pick = (...res) => {
      for (const re of res) {
        const c = clips.find((x) => re.test(x.name));
        if (c) return c;
      }
      return null;
    };
    const idleClip = clips.find((c) => /idle/i.test(c.name) && !/jump/i.test(c.name)) || pick(/idle/i);

    this.mixer = new THREE.AnimationMixer(model);
    const act = (clip) => (clip ? this.mixer.clipAction(clip) : null);
    this._actions = {
      idle: act(idleClip),
      move: act(pick(/run/i, /walk/i)),
      attack: act(pick(/sword/i, /punch/i, /attack/i)),
      hit: act(pick(/hitreact/i, /hit/i, /reciev/i, /damage/i)),
      death: act(pick(/death/i, /die|dead/i)),
    };
    this._active = null;
    this.mixer.addEventListener('finished', (e) => this._onFinished(e));
    this._play('idle');
  }

  _play(name) {
    if (!this._actions) return;
    const next = this._actions[name] || this._actions.idle;
    if (!next || this._active === name) return;
    const prev = this._actions[this._active];
    next.reset().fadeIn(0.15).play();
    if (prev && prev !== next) prev.fadeOut(0.15);
    this._active = name;
  }

  _playOnce(name) {
    const action = this._actions && this._actions[name];
    if (!action) return false;
    const prev = this._actions[this._active];
    action.reset();
    action.setLoop(THREE.LoopOnce, 1);
    action.clampWhenFinished = true;
    action.fadeIn(0.1).play();
    if (prev && prev !== action) prev.fadeOut(0.1);
    this._active = null;
    this._busy = name;
    return true;
  }

  _onFinished(e) {
    if (this._busy && e.action === this._actions[this._busy]) {
      if (this._busy === 'death') {
        this._lying = true;
        if (this._actions.death) this._actions.death.fadeOut(0.4);
        return;
      }
      this._busy = null;
    }
  }

  takeDamage(n) {
    if (!this.alive) return;
    this.health = Math.max(0, this.health - n);
    if (this.health <= 0) {
      this.alive = false;
      this._playOnce('death');
      this.collider.makeEmpty(); // corpse no longer blocks
      return;
    }
    this._playOnce('hit');
  }

  _faceToward(pos, dt) {
    const targetYaw = Math.atan2(pos.x - this.group.position.x, pos.z - this.group.position.z);
    this.group.rotation.y = lerpAngle(this.group.rotation.y, targetYaw, TURN_LERP);
  }

  update(dt, player) {
    if (!this.mixer) return;
    this._cd = Math.max(0, this._cd - dt);

    if (!this.alive) {
      this.mixer.update(dt);
      if (this._lying && this.model) {
        this.model.rotation.x = lerpAngle(this.model.rotation.x, -Math.PI / 2, 0.12);
        this.model.position.y += (this._modelBaseY + 0.25 - this.model.position.y) * 0.12;
      }
      return;
    }

    // Player is dead: stop fighting, walk back to the spawn and stand guard.
    if (!player.alive) {
      this._returnToSpawn(dt);
      this._updateCollider();
      this.mixer.update(dt);
      return;
    }

    const p = player.position;
    const dist = Math.hypot(p.x - this.group.position.x, p.z - this.group.position.z);

    if (this._busy === 'attack') {
      this._faceToward(p, dt);
      this._attackT += dt;
      if (!this._dmgApplied && this._attackT >= STRIKE_AT) {
        this._dmgApplied = true;
        if (dist <= ATTACK_RANGE + 0.4 && player.alive) player.takeDamage(ENEMY_DMG);
      }
    } else if (this._busy === 'hit') {
      // brief stagger; wait for it to finish
    } else if (dist > AGGRO) {
      this._play('idle');
    } else if (dist > ATTACK_RANGE) {
      // Chase.
      this._faceToward(p, dt);
      const dir = new THREE.Vector3(p.x - this.group.position.x, 0, p.z - this.group.position.z).normalize();
      const desired = this.group.position.clone().addScaledVector(dir, SPEED * dt);
      const colliders = this.world.colliders.filter((c) => c !== this.collider);
      const resolved = resolveMovement(
        this.group.position,
        desired,
        this.radius,
        colliders,
        this.world.boundaryRadius
      );
      this.group.position.copy(resolved);
      this._play('move');
    } else {
      // In range: attack when off cooldown.
      this._faceToward(p, dt);
      if (this._cd <= 0) {
        this._playOnce('attack');
        this._attackT = 0;
        this._dmgApplied = false;
        this._cd = ATTACK_CD;
      } else {
        this._play('idle');
      }
    }

    this._updateCollider();
    this.mixer.update(dt);
  }

  reset() {
    this.health = ENEMY_HP;
    this.alive = true;
    this._busy = null;
    this._cd = 0;
    this._attackT = null;
    this._dmgApplied = false;
    this._patrolTarget = null;
    this._lying = false;
    if (this.model) {
      this.model.rotation.x = 0;
      this.model.position.y = this._modelBaseY;
    }
    this.group.position.copy(this._spawn);
    this._updateCollider();
    if (this._actions) {
      ['attack', 'hit', 'death'].forEach((k) => this._actions[k] && this._actions[k].stop());
      this._active = null;
      this._play('idle');
    }
  }

  // Walk back to the spawn point and stand guard there.
  _returnToSpawn(dt) {
    this._busy = null;
    const pos = this.group.position;
    const d = Math.hypot(pos.x - this._spawn.x, pos.z - this._spawn.z);
    if (d < 0.4) {
      this._play('idle');
      return;
    }
    this._faceToward(this._spawn, dt);
    const dir = new THREE.Vector3(this._spawn.x - pos.x, 0, this._spawn.z - pos.z).normalize();
    const desired = pos.clone().addScaledVector(dir, SPEED * 0.6 * dt);
    const colliders = this.world.colliders.filter((c) => c !== this.collider);
    this.group.position.copy(
      resolveMovement(pos, desired, this.radius, colliders, this.world.boundaryRadius)
    );
    this._play('move');
  }

  _updateCollider() {
    const c = this.group.position;
    this.collider.min.set(c.x - 0.5, 0, c.z - 0.5);
    this.collider.max.set(c.x + 0.5, HEIGHT, c.z + 0.5);
  }

  get position() {
    return this.group.position;
  }
}

function lerpAngle(a, b, t) {
  let diff = b - a;
  while (diff > Math.PI) diff -= Math.PI * 2;
  while (diff < -Math.PI) diff += Math.PI * 2;
  return a + diff * t;
}
