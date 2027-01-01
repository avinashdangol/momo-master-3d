import * as THREE from 'three';

const HIDDEN = new THREE.Matrix4().makeScale(0, 0, 0);

/**
 * Many copies of one small shape that move separately, but are drawn in a single job.
 * Move the `parts` like normal objects, then call `sync`.
 */
export class Swarm {
  constructor(geometry, material, count, { colors = null, castShadow = true } = {}) {
    this.mesh = new THREE.InstancedMesh(geometry, material, count);
    this.mesh.castShadow = this.mesh.receiveShadow = castShadow;
    this.mesh.frustumCulled = false;
    this.mesh.raycast = () => {}; // The bowl or plate around it is what the player points at.
    this.parts = Array.from({ length: count }, () => new THREE.Object3D());
    const color = new THREE.Color();
    if (colors) this.parts.forEach((_, i) => this.mesh.setColorAt(i, color.set(colors[i % colors.length])));
  }

  sync() {
    let any = false;
    this.parts.forEach((part, i) => {
      if (part.visible) {
        part.updateMatrix();
        any = true;
      }
      this.mesh.setMatrixAt(i, part.visible ? part.matrix : HIDDEN);
    });
    if (any) this.mesh.instanceMatrix.needsUpdate = true;
    this.mesh.visible = any;
  }
}
