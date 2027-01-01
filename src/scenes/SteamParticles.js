import * as THREE from 'three';
import { puffTexture } from './textures.js';

/** A fixed pool of soft puffs drawn in one call. No objects are created while playing. */
export class SteamParticles {
  constructor(count = 90) {
    this.count = count;
    this.next = 0;
    this.budget = 0;
    this.rate = 0;
    this.origin = new THREE.Vector3();
    this.spread = 0.3;
    /** A second place that steams: the plate being finished. */
    this.plate = { origin: new THREE.Vector3(), spread: 0.34, rate: 0, budget: 0 };
    this.life = new Float32Array(count).fill(1);
    this.drift = new Float32Array(count);
    this.positions = new THREE.BufferAttribute(new Float32Array(count * 3), 3);
    this.age = new THREE.BufferAttribute(new Float32Array(count).fill(1), 1);

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', this.positions);
    geometry.setAttribute('age', this.age);
    this.material = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      uniforms: { map: { value: puffTexture() }, size: { value: 300 } },
      vertexShader: `
        attribute float age;
        uniform float size;
        varying float vAge;
        void main() {
          vAge = age;
          vec4 view = modelViewMatrix * vec4(position, 1.0);
          gl_PointSize = size * (0.35 + age * 0.95) / -view.z;
          gl_Position = projectionMatrix * view;
        }`,
      fragmentShader: `
        uniform sampler2D map;
        varying float vAge;
        void main() {
          float fade = smoothstep(0.0, 0.15, vAge) * (1.0 - vAge);
          gl_FragColor = vec4(1.0, 0.97, 0.92, texture2D(map, gl_PointCoord).a * fade * 0.62);
        }`,
    });
    this.points = new THREE.Points(geometry, this.material);
    this.points.frustumCulled = false;
  }

  /** Keeps puffs the same size relative to the scene at any screen height. */
  setViewportHeight(pixels) {
    this.material.uniforms.size.value = pixels * 0.95;
  }

  spawn({ origin, spread } = this) {
    const i = this.next;
    this.next = (i + 1) % this.count;
    const angle = Math.random() * Math.PI * 2;
    const radius = Math.sqrt(Math.random()) * spread;
    this.positions.setXYZ(i,
      origin.x + Math.cos(angle) * radius, origin.y, origin.z + Math.sin(angle) * radius);
    this.life[i] = 0;
    this.drift[i] = Math.random() - 0.4;
  }

  burst(amount, from = this) {
    for (let i = 0; i < amount; i++) this.spawn(from);
  }

  clear() {
    this.life.fill(1);
    this.age.array.fill(1);
    this.age.needsUpdate = true;
  }

  update(delta) {
    this.budget += this.rate * delta;
    while (this.budget >= 1) {
      this.budget -= 1;
      this.spawn();
    }
    this.plate.budget += this.plate.rate * delta;
    for (; this.plate.budget >= 1; this.plate.budget -= 1) this.spawn(this.plate);
    for (let i = 0; i < this.count; i++) {
      if (this.life[i] >= 1) continue;
      this.life[i] = Math.min(1, this.life[i] + delta / 2);
      this.positions.array[i * 3] += this.drift[i] * delta * 0.18;
      this.positions.array[i * 3 + 1] += (0.65 - this.life[i] * 0.3) * delta;
      this.age.array[i] = this.life[i];
    }
    this.positions.needsUpdate = true;
    this.age.needsUpdate = true;
  }
}
