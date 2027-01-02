import * as THREE from 'three';

const FOG_STEPS = 9, REFLECTION_STEPS = 26;

/**
 * Volumetric fog and screen space reflections, drawn over the finished picture in one pass.
 * The depth of every pixel tells where in the street it is. For the fog, the line of sight is
 * followed through drifting mist that the sun and the stall lamp light up. For reflections, a
 * ray leaves the wet ground until it meets something that is already in the picture.
 */
const fragmentShader = /* glsl */`
  uniform sampler2D picture;
  uniform highp sampler2D depths;
  uniform mat4 toWorld, toScreen;
  uniform vec3 eye, haze, sunDirection, sunColor, lampPosition, lampColor, horizon;
  uniform float mist, wet, lake, time, ground;
  uniform vec2 pixel;
  varying vec2 vUv;

  float hash(vec3 p) {
    p = fract(p * 0.1031);
    p += dot(p, p.zyx + 31.32);
    return fract((p.x + p.y) * p.z);
  }
  float noise(vec3 p) {
    vec3 i = floor(p), f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(mix(hash(i), hash(i + vec3(1, 0, 0)), f.x), mix(hash(i + vec3(0, 1, 0)), hash(i + vec3(1, 1, 0)), f.x), f.y),
      mix(mix(hash(i + vec3(0, 0, 1)), hash(i + vec3(1, 0, 1)), f.x), mix(hash(i + vec3(0, 1, 1)), hash(i + vec3(1, 1, 1)), f.x), f.y), f.z);
  }
  vec3 worldAt(vec2 uv, float depth) {
    vec4 p = toWorld * vec4(vec3(uv, depth) * 2.0 - 1.0, 1.0);
    return p.xyz / p.w;
  }

  float luma(vec3 c) {
    return dot(c / (1.0 + c), vec3(0.299, 0.587, 0.114));
  }
  /** Fast approximate anti-aliasing: blends along the direction of an edge. */
  vec3 smoothPicture(vec2 uv) {
    vec3 middle = texture2D(picture, uv).rgb;
    float m = luma(middle);
    float a = luma(texture2D(picture, uv + pixel * vec2(-1, -1)).rgb), b = luma(texture2D(picture, uv + pixel * vec2(1, -1)).rgb);
    float c = luma(texture2D(picture, uv + pixel * vec2(-1, 1)).rgb), d = luma(texture2D(picture, uv + pixel * vec2(1, 1)).rgb);
    float low = min(m, min(min(a, b), min(c, d))), high = max(m, max(max(a, b), max(c, d)));
    if (high - low < max(0.02, high * 0.1)) return middle;
    vec2 along = vec2((c + d) - (a + b), (a + c) - (b + d));
    along /= min(abs(along.x), abs(along.y)) + max((a + b + c + d) * 0.03, 0.008);
    along = clamp(along, -3.0, 3.0) * pixel;
    vec3 near = 0.5 * (texture2D(picture, uv - along / 6.0).rgb + texture2D(picture, uv + along / 6.0).rgb);
    vec3 wide = near * 0.5 + 0.25 * (texture2D(picture, uv - along * 0.5).rgb + texture2D(picture, uv + along * 0.5).rgb);
    float w = luma(wide);
    // Keeps some of the original, so that small letters stay readable.
    return mix(middle, w < low || w > high ? near : wide, 0.7);
  }

  /** The colour a ray meets. The last number is how sure we are. */
  vec4 reflection(vec3 from, vec3 direction, float jitter) {
    float travelled = 0.05 + jitter * 0.12, stride = 0.14;
    for (int i = 0; i < ${REFLECTION_STEPS}; i++) {
      vec3 p = from + direction * travelled;
      vec4 clip = toScreen * vec4(p, 1.0);
      vec2 uv = clip.xy / clip.w * 0.5 + 0.5;
      if (clip.w <= 0.0 || any(lessThan(uv, vec2(0.0))) || any(greaterThan(uv, vec2(1.0)))) break;
      float depth = texture2D(depths, uv).x;
      float behind = distance(eye, p) - distance(eye, worldAt(uv, depth));
      if (depth < 1.0 && behind > 0.0 && behind < stride * 1.6 + 0.12) {
        vec2 edge = smoothstep(vec2(0.0), vec2(0.08), uv) * smoothstep(vec2(0.0), vec2(0.08), 1.0 - uv);
        return vec4(texture2D(picture, uv).rgb, edge.x * edge.y);
      }
      travelled += stride;
      stride *= 1.13;
    }
    return vec4(horizon, 0.0);
  }

  void main() {
    vec3 color = smoothPicture(vUv);
    float depth = texture2D(depths, vUv).x;
    bool sky = depth >= 1.0;
    vec3 place = worldAt(vUv, depth);
    vec3 sight = place - eye;
    float far = length(sight);
    sight /= far;
    float grain = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));

    float shine = 0.0;
    if (!sky && place.y < 0.06 && place.y > -0.3) {
      float puddles = smoothstep(0.38, 0.62, noise(vec3(place.xz * 0.75, 3.0)) * 0.7 + noise(vec3(place.xz * 2.6, 9.0)) * 0.3);
      shine = lake > 0.0 && place.z < -11.2 ? lake : wet * mix(0.35, 1.0, puddles);
    }
    if (shine > 0.01) {
      float ripple = lake > 0.0 && place.z < -11.2 ? 0.035 : 0.012 + 0.012 * wet;
      vec2 wave = vec2(noise(vec3(place.xz * 7.0, time * 1.6)), noise(vec3(place.zx * 7.0, time * 1.6 + 40.0))) - 0.5;
      vec3 normal = normalize(vec3(wave.x * ripple, 1.0, wave.y * ripple));
      vec4 seen = reflection(place, reflect(sight, normal), grain);
      float glancing = pow(1.0 - clamp(-sight.y, 0.0, 1.0), 3.0);
      color *= 1.0 - 0.32 * shine;
      color = mix(color, mix(horizon, seen.rgb, seen.a), shine * (0.1 + 0.62 * glancing));
    }

    vec3 glow = vec3(0.0);
    float clear = 1.0;
    if (mist > 0.005) {
      float near = 7.0, end = min(far, 46.0);
      float size = max(0.0, end - near) / float(${FOG_STEPS});
      float forward = 0.35 + 0.65 * pow(clamp(dot(sight, sunDirection) * 0.5 + 0.5, 0.0, 1.0), 3.0);
      for (int i = 0; i < ${FOG_STEPS}; i++) {
        vec3 p = eye + sight * (near + (float(i) + grain) * size);
        // Little mist over the counter, so that the food stays easy to see.
        float street = smoothstep(1.2, -3.5, p.z);
        float drift = noise(p * vec3(0.32, 0.6, 0.32) + vec3(time * 0.09, -time * 0.02, 0.0));
        float density = mist * mix(0.18, 1.0, street) * exp(-max(p.y - ground, 0.0) * 0.42) * smoothstep(0.12, 0.85, drift) * 0.16;
        vec3 toLamp = lampPosition - p;
        vec3 light = haze * 0.85 + sunColor * forward * 0.1 + lampColor / (1.0 + dot(toLamp, toLamp) * 1.4);
        float kept = exp(-density * size);
        glow += clear * (1.0 - kept) * light;
        clear *= kept;
      }
    }
    // The painted sky is shown as it is. Everything else goes through the film look.
    gl_FragColor = sky ? vec4(color * clear + toneMapping(glow), 1.0) : vec4(toneMapping(color * clear + glow), 1.0);
    #include <colorspace_fragment>
  }`;

export class ScreenEffects {
  /** Chosen in the settings. */
  fog = true;
  reflections = true;
  /** Set when the device cannot keep up. */
  resting = false;
  /** How strong the weather is, from 0 to 1. */
  mist = 0;
  /** How high the ground is where the player walks. */
  floor = 0;
  wet = 0;
  lake = 0;

  constructor(renderer, scene, camera, lights) {
    Object.assign(this, { renderer, scene, camera, lights });
    // Small numbers per pixel and no multisampling: three times cheaper on a laptop. The pass smooths the edges itself.
    this.target = new THREE.WebGLRenderTarget(1, 1, { type: THREE.UnsignedInt101111Type, format: THREE.RGBFormat });
    this.target.depthTexture = new THREE.DepthTexture(1, 1, THREE.UnsignedIntType);
    const names = ['mist', 'wet', 'lake', 'time', 'ground'], colors = ['haze', 'sunColor', 'lampColor', 'horizon'], points = ['eye', 'sunDirection', 'lampPosition'];
    this.uniforms = {
      picture: { value: this.target.texture }, depths: { value: this.target.depthTexture },
      toWorld: { value: new THREE.Matrix4() }, toScreen: { value: new THREE.Matrix4() },
      pixel: { value: new THREE.Vector2() },
      ...Object.fromEntries(names.map((name) => [name, { value: 0 }])),
      ...Object.fromEntries(colors.map((name) => [name, { value: new THREE.Color() }])),
      ...Object.fromEntries(points.map((name) => [name, { value: new THREE.Vector3() }])),
    };
    const material = new THREE.ShaderMaterial({
      uniforms: this.uniforms, fragmentShader, depthTest: false, depthWrite: false,
      vertexShader: 'varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }',
    });
    // One big triangle covers the screen.
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 3, -1, 0, -1, 3, 0], 3));
    geometry.setAttribute('uv', new THREE.Float32BufferAttribute([0, 0, 2, 0, 0, 2], 2));
    const cover = new THREE.Mesh(geometry, material);
    cover.frustumCulled = false;
    this.pass = new THREE.Scene().add(cover);
  }

  /** Without any effect the picture goes straight to the screen, as fast as before. */
  get active() {
    return this.fog || this.reflections;
  }

  setSize() {
    const { width, height } = this.renderer.getDrawingBufferSize(new THREE.Vector2());
    this.target.setSize(width, height);
    this.uniforms.pixel.value.set(1 / width, 1 / height);
  }

  /** Prepares all shaders. `compiling` is the promise of the latest time, for those who want to throw materials away. */
  compile() {
    const before = this.compiling, now = this.#compile();
    this.compiling = Promise.allSettled([before, now]);
    return now;
  }

  async #compile() {
    // Shaders are different when they draw into a texture, so prepare the kind that will be used.
    this.renderer.setRenderTarget(this.active ? this.target : null);
    const materials = this.renderer.compile(this.scene, this.camera);
    this.renderer.setRenderTarget(null);
    if (this.active) this.renderer.compile(this.pass, this.camera).forEach((material) => materials.add(material));
    // The ready-made compileAsync asks forever about a program that was thrown away meanwhile,
    // which happens when the player changes the place while it is still being prepared.
    const waits = (material) => {
      const program = this.renderer.properties.get(material).currentProgram;
      return program?.program !== undefined && !program.isReady();
    };
    // After a reset of the graphics card the old programs never become ready. Then they are made while drawing.
    const latest = performance.now() + 15000;
    while (performance.now() < latest && [...materials].some(waits)) await new Promise((done) => setTimeout(done, 10));
  }

  render(delta) {
    const { renderer, scene, camera, uniforms: u, lights } = this;
    if (!this.active) {
      renderer.info.autoReset = true;
      return renderer.render(scene, camera);
    }
    // Counts both drawings together for ?debug.
    renderer.info.autoReset = false;
    renderer.info.reset();
    renderer.setRenderTarget(this.target);
    renderer.render(scene, camera);
    renderer.setRenderTarget(null);

    const working = this.resting ? 0 : 1;
    u.time.value = (u.time.value + delta) % 1000;
    u.mist.value = this.fog ? this.mist * working : 0;
    u.wet.value = this.reflections ? this.wet * working : 0;
    u.ground.value = this.floor;
    u.lake.value = this.reflections ? this.lake * working : 0;
    u.toWorld.value.multiplyMatrices(camera.matrixWorld, camera.projectionMatrixInverse);
    u.toScreen.value.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse);
    u.eye.value.copy(camera.position);
    u.haze.value.copy(scene.fog.color);
    u.horizon.value.copy(scene.fog.color);
    u.sunDirection.value.copy(lights.sun.position).sub(lights.sun.target.position).normalize();
    u.sunColor.value.copy(lights.sun.color).multiplyScalar(lights.sun.intensity);
    u.lampPosition.value.copy(lights.lamp.position);
    u.lampColor.value.copy(lights.lamp.color).multiplyScalar(lights.lamp.intensity * 0.05);
    renderer.render(this.pass, camera);
  }
}
