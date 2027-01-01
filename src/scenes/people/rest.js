import * as THREE from 'three';

/**
 * Whoever is hidden does not need places for 50 bones. Three.js calculates them for hidden
 * objects as well, which costs slow phones a lot.
 */
export function restWhileHidden(object) {
  object.updateMatrixWorld = function update(force) {
    if (this.visible) THREE.Object3D.prototype.updateMatrixWorld.call(this, force);
  };
}
