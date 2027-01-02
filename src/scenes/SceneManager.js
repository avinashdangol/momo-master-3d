import { sideColumn } from '../core/device.js';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { ScreenEffects } from './ScreenEffects.js';
import { finishReliefs, skyTexture } from './textures.js';

const FOV = 34;
/** During a walk the view is wider. */
const WALKING_FOV = 52;
/** World width that must stay visible, so the whole counter fits on any screen shape. */
const VISIBLE_WIDTH = 6.1;
const MIN_DISTANCE = 8.1;
const TARGET = new THREE.Vector3(0, 1.62, 0);
/** The lamp under the roof of the stall. */
const LAMP = [0, 2.55, 0.35];
/** From where the camera looks at the stall. On a square it stands lower, so that the roofs behind the stall can be seen. */
const DIRECTION = new THREE.Vector3(0.1, 0.25, 1).normalize();
const LOW_DIRECTION = new THREE.Vector3(0.1, 0.155, 1).normalize();

/** On upright phones the camera stands closer, and follows the work along the counter. */
const CLOSE_WIDTH = 3.3;

/** Below this frame rate the picture is made simpler, step by step, to keep the game smooth. */
const SLOW_FPS = 44;
const CHECK_SECONDS = 1.5;
/** A smaller picture must help at least this much. Otherwise it only looks worse, and is undone. */
const WORTHWHILE = 1.08;
/** Sharpness, shadow size, and how many frames share one drawing of the shadows. */
const QUALITY = {
  computer: { most: 2, least: 0.75, shadows: 2048, shadowEvery: 2 },
  phone: { most: 1.75, least: 1.1, shadows: 1024, shadowEvery: 3 },
};

/** Lets the browser draw the page and react to the player. A hidden page draws nothing, so a timer helps out. */
export const nextFrame = () => new Promise((resolve) => {
  requestAnimationFrame(() => setTimeout(resolve));
  setTimeout(resolve, 100);
});

/** Owns the renderer, camera and lights. */
export class SceneManager {
  constructor(canvas, { phone = false } = {}) {
    this.quality = { ...QUALITY[phone ? 'phone' : 'computer'] };
    /** How much has been simplified so far. Listeners hear about every step. */
    this.level = 0;
    this.focus = this.focusTarget = 0;
    /** Somebody else moves the camera, as during a walk. */
    this.free = false;
    /** How far one can see: in a wide square much further than in a street. */
    this.sight = { from: 7, to: 36 };
    this.direction = DIRECTION;
    this.menu = true;
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
    // Asking for shader messages makes the page wait for the graphics card, so only do it when testing.
    this.renderer.debug.checkShaderErrors = new URLSearchParams(location.search).has('debug');
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, this.quality.most));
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
    sun.shadow.mapSize.setScalar(this.quality.shadows);
    Object.assign(sun.shadow.camera, { left: -6, right: 6, top: 5, bottom: -5, near: 1, far: 22 });
    sun.shadow.bias = -0.0004;
    sun.shadow.normalBias = 0.025;
    this.scene.add(sun, sun.target);

    const lamp = new THREE.PointLight(0xffb45e, 9, 7, 1.8);
    lamp.position.set(...LAMP);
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
    /** In pixels of the page. Kept here, because asking the page for it in every frame makes it lay itself out again. */
    this.size = { width, height };
    this.renderer.setSize(width, height, false);
    this.effects.setSize();
    // On a phone held sideways a column of buttons, or the card of the start screen, covers one side. The stall moves to the other.
    const covered = this.free ? 0 : sideColumn(), aspect = (width - covered) / height;
    this.camera.aspect = width / height;
    if (covered) this.camera.setViewOffset(width, height, (covered / 2) * (this.menu ? -1.35 : 1), 0, width, height);
    else this.camera.clearViewOffset();
    const halfHeight = Math.tan(THREE.MathUtils.degToRad(FOV / 2));
    const wide = THREE.MathUtils.smoothstep(aspect, 0.55, 1);
    const visible = THREE.MathUtils.lerp(CLOSE_WIDTH, VISIBLE_WIDTH, wide);
    const distance = this.distance = Math.max(MIN_DISTANCE, visible / (2 * halfHeight * aspect) + 0.8);
    /** How far the camera may follow: not at all when the whole counter fits. */
    this.follow = 1 - wide;
    this.#placeCamera();
    // Haze belongs to the far end of the street, however far away the camera stands.
    this.scene.fog.near = distance + this.sight.from;
    this.scene.fog.far = distance + this.sight.to;
    this.camera.fov = this.free ? WALKING_FOV : FOV;
    this.camera.near = this.free ? 0.15 : 0.5;
    this.camera.far = this.sight.to * 2.2 + 10;
    this.camera.updateProjectionMatrix();
    this.camera.updateMatrixWorld();
    this.resizeListeners.forEach((listener) => listener(this.renderer.domElement.height));
  };

  /** Looks at a place along the counter, if the screen is too narrow for all of it. */
  lookAt(x) {
    this.focusTarget = x;
  }

  /** A wide square or a narrow street. */
  setSight({ from, to, low }) {
    this.sight = { from, to };
    this.direction = low ? LOW_DIRECTION : DIRECTION;
    this.resize();
  }

  /** The start screen has its card on the left. */
  setMenu(menu) {
    if (this.menu === menu) return;
    this.menu = menu;
    this.resize();
  }

  /** Hands the camera over for a walk, or takes it back. */
  setFree(free) {
    this.free = free;
    this.shineOn(0, 0);
    this.lights.lamp.position.set(...LAMP);
    this.resize();
  }

  /** The sun throws clear shadows only around one place. */
  shineOn(x, z, y = 0) {
    const { sun } = this.lights;
    sun.position.set(x - 4.5, y + 7.5, z + 6.5);
    sun.target.position.set(x, y + 0.8, z);
    sun.target.updateMatrixWorld();
  }

  /** The camera on its way through the intro. `to` may be missing: then the shot ends where the camera stands for the start screen. Null gives the camera back. */
  setShot(shot, share = 0) {
    this.shot = shot;
    if (!shot) return this.resize();
    const { camera } = this, covered = sideColumn(), end = shot.to ? 0 : share, { width, height } = this.size;
    const [eye, look] = shot.to ?? [this.direction.clone().multiplyScalar(this.distance).add(TARGET), TARGET];
    camera.position.lerpVectors(shot.from[0], eye, share);
    camera.lookAt(new THREE.Vector3().lerpVectors(shot.from[1], look, share));
    camera.fov = shot.fov;
    camera.near = 0.2;
    if (covered) camera.setViewOffset(width, height, (covered / 2) * -1.35 * end, 0, width, height);
    camera.updateProjectionMatrix();
    camera.updateMatrixWorld();
  }

  #placeCamera() {
    if (this.free || this.shot) return;
    this.camera.position.copy(this.direction).multiplyScalar(this.distance).add(TARGET);
    this.camera.position.x += this.focus * this.follow;
    this.camera.lookAt(TARGET.x + this.focus * this.follow, TARGET.y, TARGET.z);
    this.camera.updateMatrixWorld();
  }

  /** `moving` tells whether shadows need to be redrawn. They share a few frames. One extra redraw follows after it stops. */
  render(delta, moving) {
    if (!this.free && this.follow > 0 && Math.abs(this.focus - this.focusTarget) > 0.001) {
      this.focus = THREE.MathUtils.damp(this.focus, this.focusTarget, 4.5, delta);
      this.#placeCamera();
    }
    this.shadowTurn = ((this.shadowTurn ?? 0) + 1) % this.quality.shadowEvery;
    if (moving ? this.shadowTurn === 0 : !this.shadowsSettled) this.renderer.shadowMap.needsUpdate = true;
    this.shadowsSettled = !moving;
    this.effects.render(delta);
    this.#keepSmooth(delta);
  }

  refreshShadows() {
    this.shadowsSettled = false;
  }

  /** Hears how far the picture has to be simplified: 1 is a little, 3 is as far as it goes. */
  onSimplify(listener) {
    this.simplify = listener;
  }

  #keepSmooth(delta) {
    this.sample.time += delta;
    this.sample.frames += 1;
    if (this.sample.time < CHECK_SECONDS) return;
    const fps = this.sample.frames / this.sample.time;
    this.sample = { time: 0, frames: 0 };
    const ratio = this.renderer.getPixelRatio();
    if (this.trial) {
      // Did the smaller picture help? On many devices something else is the slow part.
      if (fps < this.trial.fps * WORTHWHILE) {
        this.quality.least = this.trial.ratio;
        this.#setRatio(this.trial.ratio);
      }
      this.trial = null;
      return;
    }
    // One slow moment, such as loading, is normal. Two in a row means the device is struggling.
    this.slowSamples = fps < SLOW_FPS ? this.slowSamples + 1 : 0;
    if (this.slowSamples < 2) return;
    this.slowSamples = 0;
    if (ratio > this.quality.least) {
      this.trial = { fps, ratio };
      this.#setRatio(Math.max(this.quality.least, ratio * 0.85));
    } else if (this.level < 3) {
      this.level += 1;
      if (this.level === 1) this.effects.resting = true;
      if (this.level === 2) this.quality.shadowEvery = 5;
      this.simplify?.(this.level);
    }
  }

  #setRatio(ratio) {
    this.renderer.setPixelRatio(ratio);
    this.resize();
  }
}
