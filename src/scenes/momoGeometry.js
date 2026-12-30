import * as THREE from 'three';
import { mergeVertices } from 'three/addons/utils/BufferGeometryUtils.js';

/** A pleated dumpling, 1 unit in radius, sitting on y = 0. */
export function createMomoGeometry({ pleats = 11, segments = 66 } = {}) {
  const outline = new THREE.CatmullRomCurve3(
    [[0, 0], [0.7, 0], [0.97, 0.16], [1, 0.42], [0.8, 0.74], [0.45, 0.96], [0.21, 1.1], [0.2, 1.22], [0, 1.2]]
      .map(([x, y]) => new THREE.Vector3(x, y, 0)),
  );
  const points = outline.getPoints(26).map(({ x, y }) => new THREE.Vector2(Math.max(0, x), Math.max(0, y)));
  let geometry = new THREE.LatheGeometry(points, segments);
  // Join the first and last column, otherwise a hard line shows along the side.
  geometry.deleteAttribute('uv');
  geometry.deleteAttribute('normal');
  geometry = mergeVertices(geometry, 1e-4);

  const position = geometry.attributes.position;
  for (let i = 0; i < position.count; i++) {
    const x = position.getX(i), y = position.getY(i), z = position.getZ(i);
    const angle = Math.atan2(z, x);
    const strength = THREE.MathUtils.smoothstep(y, 0.25, 0.9) * 0.2;
    const pleat = 1 + strength * Math.cos(pleats * (angle + y * 0.75));
    position.setXYZ(i, x * pleat, y, z * pleat);
  }
  geometry.computeVertexNormals();
  return geometry;
}
