import * as THREE from 'three';

/** Turns mouse, touch and keyboard input into a few simple callbacks. */
export class InputManager {
  constructor({ canvas, camera, interactive, handlers }) {
    this.canvas = canvas;
    this.camera = camera;
    this.interactive = interactive;
    this.handlers = handlers;
    this.raycaster = new THREE.Raycaster();
    this.pointer = new THREE.Vector2();

    canvas.addEventListener('pointermove', (event) => {
      if (event.pointerType === 'mouse') handlers.onHover(this.#pick(event));
    });
    canvas.addEventListener('pointerleave', () => handlers.onHover(null));
    canvas.addEventListener('pointerdown', (event) => {
      if (!event.isPrimary || event.button !== 0) return;
      // A fingertip is wider than a bowl, so a touch may miss by a little.
      const hit = this.#pick(event);
      const id = event.pointerType === 'mouse' ? hit : handlers.nearest(event.clientX, event.clientY, hit);
      if (id) handlers.onObjectDown(id);
    });
    // Listening on the window means a hold always ends, wherever the pointer is released.
    window.addEventListener('pointerup', handlers.onRelease);
    window.addEventListener('pointercancel', handlers.onRelease);
    window.addEventListener('blur', handlers.onRelease);
    window.addEventListener('keydown', (event) => {
      if (event.ctrlKey || event.metaKey || event.altKey) return;
      if (handlers.onKeyDown(event)) event.preventDefault();
    });
    window.addEventListener('keyup', (event) => {
      if (handlers.onKeyUp(event)) event.preventDefault();
    });
  }

  #pick(event) {
    const bounds = this.canvas.getBoundingClientRect();
    this.pointer.set(
      ((event.clientX - bounds.left) / bounds.width) * 2 - 1,
      -((event.clientY - bounds.top) / bounds.height) * 2 + 1,
    );
    this.raycaster.setFromCamera(this.pointer, this.camera);
    const [hit] = this.raycaster.intersectObjects([...this.interactive.values()], true);
    let object = hit?.object;
    while (object && !object.userData.id) object = object.parent;
    return object?.userData.id ?? null;
  }
}
