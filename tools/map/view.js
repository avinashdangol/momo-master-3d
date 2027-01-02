/** A page to look at the town without the game: npm run dev, then open /tools/map/view.html. Place the camera with `look([x, y, z], [x, y, z])` in map metres. */
import * as THREE from 'three';
import data from '../../src/assets/basantapur.json';
import { createBasantapur, readMap } from '../../src/scenes/basantapur/Basantapur.js';
import { toScene } from '../../src/world/mapPlaces.js';

const renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
renderer.setSize(innerWidth, innerHeight);
renderer.toneMapping = THREE.ACESFilmicToneMapping;
document.body.append(renderer.domElement);
const scene = new THREE.Scene();
scene.background = new THREE.Color(0xb9d3e6);
scene.fog = new THREE.Fog(0xd9dcd8, 60, 260);
scene.add(new THREE.HemisphereLight(0xdcebff, 0x8a6a50, 1.5));
const sun = new THREE.DirectionalLight(0xfff0d8, 2.7);
sun.position.set(-45, 75, 65);
scene.add(sun);
const ground = new THREE.Mesh(new THREE.PlaneGeometry(700, 700).rotateX(-Math.PI / 2), new THREE.MeshLambertMaterial({ color: 0x8d8074 }));
scene.add(ground);
const camera = new THREE.PerspectiveCamera(50, innerWidth / innerHeight, 0.3, 500);
const before = performance.now();
const town = await createBasantapur(readMap(data));
scene.add(town);
window.facts = { ms: Math.round(performance.now() - before), triangles: town.userData.triangles, meshes: town.children.length };
window.look = (from, to) => {
  const [x, z] = toScene(from[0], from[2]), [tx, tz] = toScene(to[0], to[2]);
  camera.position.set(x, from[1], z);
  camera.lookAt(tx, to[1], tz);
  renderer.render(scene, camera);
  return renderer.info.render;
};
