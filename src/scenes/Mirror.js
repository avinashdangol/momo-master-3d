import * as THREE from 'three';
import { createOwner } from '../data/owner.js';
import { Person } from './Person.js';

/** A small room of its own, where the player sees who they are and what they wear. */
export class Mirror {
  constructor() {
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x7d4a35);
    this.scene.environmentIntensity = 0.3;
    this.camera = new THREE.PerspectiveCamera(26, 1, 0.1, 20);
    const sun = new THREE.DirectionalLight(0xffe2b8, 2.5);
    sun.position.set(1.6, 3, 3);
    this.scene.add(sun, new THREE.HemisphereLight(0xfff0dd, 0x8a5a44, 1.7));
    const wall = new THREE.Mesh(new THREE.CircleGeometry(1.35, 64), new THREE.MeshBasicMaterial({ color: 0xa8664a }));
    wall.position.set(0, 1.05, -1.2);
    const floor = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.66, 0.06, 64), new THREE.MeshStandardMaterial({ color: 0xe9d3ab, roughness: 0.9 }));
    floor.position.y = -0.03;
    // A soft shadow under the feet.
    const shade = new THREE.Mesh(new THREE.CircleGeometry(0.34, 40).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0x5a3524, transparent: true, opacity: 0.35 }));
    shade.position.y = 0.002;
    this.scene.add(wall, floor, shade);
    this.time = 0;
    this.turn = 0.25;
  }

  show(choice) {
    this.person?.dispose();
    this.person = new Person(createOwner(choice));
    this.scene.add(this.person.root);
    this.waves = this.time + 1.4;
  }

  /** Turned by hand, and slowly by itself. */
  spin(dx) {
    this.turn += dx * 0.01;
    this.still = this.time + 2.5;
  }

  hide() {
    this.person?.dispose();
    this.person = null;
  }

  /** `covered` is how many pixels the buttons take: on the right, or at the bottom when the screen is upright. */
  render(renderer, delta, { width, height }, covered, environment) {
    if (!this.person) return;
    this.time += delta;
    if (this.time > (this.still ?? 0)) this.turn += delta * 0.35;
    this.person.root.rotation.y = this.turn;
    this.person.pose({ time: this.time, mood: 'happy', wave: THREE.MathUtils.clamp((this.waves - this.time) * 3, 0, 1) });
    this.scene.environment = environment;
    const { camera } = this, upright = height > width, free = upright ? height - covered : height;
    camera.aspect = width / height;
    // The whole person fits into what the buttons leave free.
    const room = 2.35 / (free / height);
    const distance = Math.max(room, (1.25 / ((upright ? width : width - covered) / width)) / camera.aspect) / 2 / Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
    camera.position.set(0, 1.0, distance);
    camera.lookAt(0, 0.95, 0);
    camera.setViewOffset(width, height, upright ? 0 : covered / 2, upright ? covered / 2 : 0, width, height);
    renderer.setRenderTarget(null);
    renderer.render(this.scene, camera);
  }
}
