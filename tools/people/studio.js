// A page to look at people up close. Start `npm run dev` and open /tools/people/studio.html
import * as THREE from 'three';
import { Person } from '../../src/scenes/Person.js';
import { loadBodyShapes } from '../../src/scenes/people/bodyShapes.js';

const renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.shadowMap.enabled = true;
document.body.append(renderer.domElement);
const scene = new THREE.Scene();
scene.background = new THREE.Color(0xcdbfa9);
const sun = new THREE.DirectionalLight(0xffe2b8, 2.6);
sun.position.set(2.5, 4, 4);
sun.castShadow = true;
sun.shadow.mapSize.set(2048, 2048);
Object.assign(sun.shadow.camera, { left: -4, right: 4, top: 3, bottom: -1 });
sun.shadow.bias = -0.0006;
scene.add(sun, new THREE.HemisphereLight(0xfff0dd, 0x8a7060, 1.9));
const floor = new THREE.Mesh(new THREE.PlaneGeometry(20, 20).rotateX(-Math.PI / 2), new THREE.MeshStandardMaterial({ color: 0xb9a78d }));
floor.receiveShadow = true;
scene.add(floor);
await loadBodyShapes();

/** people: [{ type, look, pose, x, turn }], camera: [from, at, zoom angle] */
window.photo = (people, [from, at, angle], width = innerWidth, height = innerHeight, simple = false) => {
  const made = people.map(({ look, accessory = null, pose, x = 0, turn = 0, seconds = 1.5 }) => {
    const person = new Person({ type: { accessory }, look });
    person.root.position.x = x;
    person.root.rotation.y = turn;
    scene.add(person.root);
    if (simple) person.setSimple(true);
    const until = pose.time ?? 1;
    for (let t = until - seconds; t <= until; t += 0.03) person.pose({ ...pose, time: t });
    return person;
  });
  const camera = new THREE.PerspectiveCamera(angle, width / height, 0.1, 30);
  camera.position.set(...from);
  camera.lookAt(...at);
  renderer.setSize(width, height);
  renderer.render(scene, camera);
  const { triangles, calls } = renderer.info.render;
  made.forEach((person) => person.dispose());
  return { triangles, calls };
};
window.ready = true;
