import * as THREE from 'three';

/**
 * The file format of src/assets/people.bin: a small description in JSON, then the numbers.
 * Numbers are stored as whole numbers to keep the file small, and divided by `scale` when read.
 */
const FIELDS = {
  position: { size: 3, Type: Int16Array, scale: 16000 },
  smile: { size: 3, Type: Int16Array, scale: 1e6 },
  frown: { size: 3, Type: Int16Array, scale: 1e6 },
  normal: { size: 3, Type: Int8Array, scale: 127 },
  color: { size: 3, Type: Uint8Array, scale: 255 },
  skinIndex: { size: 4, Type: Uint8Array, scale: 1 },
  skinWeight: { size: 4, Type: Uint8Array, scale: 255 },
};
const MORPHS = ['smile', 'frown'];

export function writeShapes(geometries, numbers) {
  const header = { numbers, shapes: {} }, blocks = [];
  let offset = 0;
  const store = (values) => {
    const place = [offset, values.length];
    blocks.push([offset, new Uint8Array(values.buffer, values.byteOffset, values.byteLength)]);
    offset += Math.ceil(values.byteLength / 4) * 4;
    return place;
  };
  for (const [name, geometry] of Object.entries(geometries)) {
    const parts = (header.shapes[name] = { index: store(Uint16Array.from(geometry.index.array)) });
    const morphs = Object.fromEntries((geometry.morphAttributes.position ?? []).map((attribute, i) => [MORPHS[i], attribute]));
    for (const [field, { Type, scale }] of Object.entries(FIELDS)) {
      const attribute = morphs[field] ?? geometry.attributes[field];
      if (attribute) parts[field] = store(Type.from(attribute.array, (value) => Math.round((field === 'color' ? Math.min(1, value) : value) * scale)));
    }
  }
  const text = new TextEncoder().encode(JSON.stringify(header));
  const start = 4 + Math.ceil(text.length / 4) * 4;
  const file = new Uint8Array(start + offset);
  new DataView(file.buffer).setUint32(0, start, true);
  file.fill(32, 4, start);
  file.set(text, 4);
  for (const [at, bytes] of blocks) file.set(bytes, start + at);
  return file;
}

export function readShapes(buffer) {
  const start = new DataView(buffer).getUint32(0, true);
  const { numbers, shapes } = JSON.parse(new TextDecoder().decode(new Uint8Array(buffer, 4, start - 4)));
  const result = { ...numbers };
  for (const [name, parts] of Object.entries(shapes)) {
    const geometry = (result[name] = new THREE.BufferGeometry());
    geometry.setIndex(new THREE.BufferAttribute(new Uint16Array(buffer, start + parts.index[0], parts.index[1]), 1));
    for (const [field, { size, Type, scale }] of Object.entries(FIELDS)) {
      if (!parts[field]) continue;
      const stored = new Type(buffer, start + parts[field][0], parts[field][1]);
      const attribute = new THREE.BufferAttribute(field === 'skinIndex' ? new Uint16Array(stored) : Float32Array.from(stored, (value) => value / scale), size);
      if (MORPHS.includes(field)) (geometry.morphAttributes.position ??= []).push(attribute);
      else geometry.setAttribute(field, attribute);
    }
    geometry.morphTargetsRelative = true;
    // Rounding leaves the weights slightly off, and they must add up to exactly 1.
    const weights = geometry.attributes.skinWeight?.array ?? [];
    for (let i = 0; i < weights.length; i += 4) {
      const total = weights[i] + weights[i + 1] + weights[i + 2] + weights[i + 3];
      for (let k = 0; k < 4; k++) weights[i + k] /= total;
    }
  }
  return result;
}
