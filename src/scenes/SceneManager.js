import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { ScreenEffects } from './ScreenEffects.js';
import { finishReliefs, skyTexture } from './textures.js';

const FOV = 34;
/** World width that must stay visible, so the whole counter fits on any screen shape. */
const VISIBLE_WIDTH = 6.1;
const MIN_DISTANCE = 8.1;
const TARGET = new THREE.Vector3(0, 1.62, 0);
const DIRECTION = new THREE.Vector3(0.1, 0.25, 1).normalize();

/** Below this frame rate the picture is drawn slightly smaller, to keep the game smooth. */
const SLOW_FPS = 42;
const MIN_PIXEL_RATIO = 0.75;
const CHECK_SECONDS = 2;

/** Lets the browser draw the page and react to the player. A hidden page draws nothing, so a timer helps out. */
const nextFrame = () => new Promise((resolve) => {
  requestAnimationFrame(() => setTimeout(resolve));
  setTimeout(resolve, 100);
});

/** Owns the renderer, camera and lights. */
export class SceneManager {
  constructor(canvas) {
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
    // Asking for shader messages makes the page wait for the graphics card, so only do it when testing.
    this.renderer.debug.checkShaderErrors = new URLSearchParams(location.search).has('debug');
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFShadowMap;
    this.renderer.shadowMap.autoUpdate = false;
    this.shadowsSettled = false;
    this.sample = { time: 0, frames: 0 };
    this.slowSamples = 0;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1;

    this.scene = new THREE.Scene();
    this.scene.background = skyTexture();
    this.scene.environmentIntensity = 0.26;
    this.scene.fog = new THREE.Fog(0xe9a878, 14, 42);
    this.camera = new THREE.PerspectiveCamera(FOV, 1, 0.5, 80);
    this.resizeListeners = [];
    this.#addLights();
    this.effects = new ScreenEffects(this.renderer, this.scene, this.camera, this.lights);
    this.resize();
    window.addEventListener('resize', this.resize);
  }

  /**
   * Gets the graphics card ready. Compiling every shader on first use would freeze the page for
   * seconds, and on a busy computer the browser may then reset the graphics. Here they compile
   * side by side in the background. Also needed after a reset, because the card forgets everything.
   */
  async prepare() {
    await nextFrame();
    await finishReliefs(nextFrame);
    this.#createReflections();
    await nextFrame();
    await this.effects.compile();
    this.refreshShadows();
  }

  /** Soft reflections, so steel looks like steel. */
  #createReflections() {
    const generator = new THREE.PMREMGenerator(this.renderer);
    this.scene.environment = generator.fromScene(new RoomEnvironment(), 0.04).texture;
    generator.dispose();
  }

  #addLights() {
    const sky = new THREE.HemisphereLight(0xffe3c4, 0x7a4a36, 1.05);
    this.scene.add(sky);

    const sun = new THREE.DirectionalLight(0xffcf94, 2.9);
    sun.position.set(-4.5, 7.5, 6.5);
    sun.target.position.set(0, 0.8, 0);
    sun.castShadow = true;
    sun.shadow.mapSize.set(2048, 2048);
    Object.assign(sun.shadow.camera, { left: -6, right: 6, top: 5, bottom: -5, near: 1, far: 22 });
    sun.shadow.bias = -0.0004;
    sun.shadow.normalBias = 0.025;
    this.scene.add(sun, sun.target);

    const lamp = new THREE.PointLight(0xffb45e, 9, 7, 1.8);
    lamp.position.set(0, 2.55, 0.35);
    this.scene.add(lamp);
    /** Their colour and strength follow the time of day. */
    this.lights = { sky, sun, lamp };
  }

  onResize(listener) {
    this.resizeListeners.push(listener);
    listener(this.renderer.domElement.height);
  }

  resize = () => {
    const width = window.innerWidth, height = window.innerHeight;
    if (width === 0 || height === 0) return;
    this.renderer.setSize(width, height, false);
    this.effects.setSize();
    this.camera.aspect = width / height;
    const halfHeight = Math.tan(THREE.MathUtils.degToRad(FOV / 2));
    const distance = Math.max(MIN_DISTANCE, VISIBLE_WIDTH / (2 * halfHeight * this.camera.aspect) + 0.8);
    this.camera.position.copy(DIRECTION).multiplyScalar(distance).add(TARGET);
    this.camera.lookAt(TARGET);
    // Haze belongs to the far end of the street, however far away the camera stands.
    this.scene.fog.near = distance + 7;
    this.scene.fog.far = distance + 36;
    this.camera.updateProjectionMatrix();
    this.camera.updateMatrixWorld();
    this.resizeListeners.forEach((listener) => listener(this.renderer.domElement.height));
  };

  /** `moving` tells whether shadows need to be redrawn, every second frame. One extra redraw follows after it stops. */
  render(delta, moving) {
    this.shadowTurn = !this.shadowTurn;
    if (moving ? this.shadowTurn : !this.shadowsSettled) this.renderer.shadowMap.needsUpdate = true;
    this.shadowsSettled = !moving;
    this.effects.render(delta);
    this.#keepSmooth(delta);
  }

  refreshShadows() {
    this.shadowsSettled = false;
  }

  #keepSmooth(delta) {
    this.sample.time += delta;
    this.sample.frames += 1;
    if (this.sample.time < CHECK_SECONDS) return;
    const fps = this.sample.frames / this.sample.time;
    this.sample = { time: 0, frames: 0 };
    const ratio = this.renderer.getPixelRatio();
    // One slow moment, such as loading, is normal. Two in a row means the device is struggling.
    this.slowSamples = fps < SLOW_FPS ? this.slowSamples + 1 : 0;
    if (this.slowSamples < 2) return;
    this.slowSamples = 0;
    if (ratio <= MIN_PIXEL_RATIO) {
      this.effects.resting = true;
      return;
    }
    this.renderer.setPixelRatio(Math.max(MIN_PIXEL_RATIO, ratio * 0.85));
    this.resize();
  }
}
