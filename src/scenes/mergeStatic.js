import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

/**
 * Joins all meshes in a group that share a material into one mesh, so the graphics card
 * gets a few large jobs instead of hundreds of tiny ones. Only use it on parts that never
 * move separately. Objects in `keep` are left alone, together with everything inside them.
 */
export function mergeStatic(group, keep = []) {
  group.updateWorldMatrix(true, true);
  const toGroup = group.matrixWorld.clone().invert();
  const batches = new Map();

  const collect = (object) => {
    if (keep.includes(object)) return;
    if (object.isMesh && !object.isInstancedMesh && !Array.isArray(object.material)) {
      const key = `${object.material.uuid}:${object.castShadow}:${object.receiveShadow}`;
      if (!batches.has(key)) batches.set(key, []);
      batches.get(key).push(object);
    }
    object.children.forEach(collect);
  };
  group.children.forEach(collect);

  for (const meshes of batches.values()) {
    if (meshes.length < 2) continue;
    const parts = meshes.map((mesh) =>
      mesh.geometry.clone().applyMatrix4(new THREE.Matrix4().multiplyMatrices(toGroup, mesh.matrixWorld)));
    const merged = new THREE.Mesh(mergeGeometries(parts), meshes[0].material);
    merged.castShadow = meshes[0].castShadow;
    merged.receiveShadow = meshes[0].receiveShadow;
    parts.forEach((part) => part.dispose());
    meshes.forEach((mesh) => mesh.removeFromParent());
    group.add(merged);
  }
  return group;
}
