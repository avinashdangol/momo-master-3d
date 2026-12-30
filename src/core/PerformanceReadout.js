/** Add ?debug to the address to see frame rate and rendering cost. Useful for testing phones. */
export class PerformanceReadout {
  constructor(renderer) {
    this.renderer = renderer;
    this.frames = 0;
    this.since = performance.now();
    this.element = document.createElement('output');
    this.element.className = 'debug';
    document.body.append(this.element);
  }

  frame() {
    this.frames += 1;
    const now = performance.now();
    if (now - this.since < 1000) return;
    const fps = Math.round((this.frames * 1000) / (now - this.since));
    const { calls, triangles } = this.renderer.info.render;
    const scale = this.renderer.getPixelRatio().toFixed(2);
    this.element.textContent = `${fps} fps, ${calls} draw calls, ${triangles} triangles, scale ${scale}`;
    this.frames = 0;
    this.since = now;
  }
}
