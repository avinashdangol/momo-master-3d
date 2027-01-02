/**
 * The file with a whole city: houses, lanes and areas as lists of corners. No 3D code.
 * Corners are stored in steps of 10 cm, each as the difference to the one before, which packs well.
 */

/** Houses are sorted into squares of this many metres. */
export const CHUNK = 80;
export const LANE_KINDS = ['trunk', 'primary', 'secondary', 'tertiary', 'unclassified', 'residential', 'living_street', 'pedestrian', 'service', 'footway', 'path', 'steps', 'primary_link', 'secondary_link', 'cycleway', 'track'];
/** Widths in metres and what lies on the ground. Lanes in the old town are paved with bricks. */
export const LANES = {
  trunk: [11, 'asphalt'], primary: [10, 'asphalt'], secondary: [8.5, 'asphalt'], tertiary: [7.5, 'asphalt'], unclassified: [5.5, 'asphalt'],
  primary_link: [6, 'asphalt'], secondary_link: [6, 'asphalt'], residential: [4.6, 'asphalt'], living_street: [4.4, 'lane'], pedestrian: [5, 'lane'],
  service: [3.6, 'asphalt'], footway: [2, 'stone'], path: [1.8, 'stone'], steps: [2.4, 'stone'], cycleway: [2, 'asphalt'], track: [2.6, 'dust'],
};
/** A lake is so large that it reaches over the edge of the map. Its islands lie on top of it. */
export const AREA_KINDS = ['water', 'green', 'river', 'lake', 'island'];
const LISTS = { houses: ['floors', 'kind'], lanes: ['kind', 'name'], areas: ['kind', 'name'] };

export function writeCity({ source, middle, limits, ...lists }) {
  const names = [''], header = { source, middle, limits, names }, numbers = [];
  for (const [list, fields] of Object.entries(LISTS)) {
    const entries = lists[list];
    header[list] = entries.length;
    numbers.push(...entries.map(({ points }) => points.length));
    for (const field of fields) {
      numbers.push(...entries.map((entry) => {
        if (field !== 'name') return entry[field];
        if (!names.includes(entry.name)) names.push(entry.name);
        return names.indexOf(entry.name);
      }));
    }
    for (const axis of [0, 1]) {
      let last = 0;
      for (const { points } of entries) for (const point of points) {
        const value = Math.round(point[axis] * 10);
        numbers.push(value - last);
        last = value;
      }
    }
  }
  const text = new TextEncoder().encode(JSON.stringify(header)), start = 4 + Math.ceil(text.length / 4) * 4;
  const file = new Uint8Array(start + numbers.length * 2), view = new DataView(file.buffer);
  view.setUint32(0, text.length, true);
  file.set(text, 4);
  numbers.forEach((value, i) => {
    if (value > 32767 || value < -32768) throw new Error(`${value} does not fit`);
    view.setInt16(start + i * 2, value, true);
  });
  return file;
}

/** Back to lists. `place` turns map metres into the place that the game uses. */
export function readCity(buffer, place = (x, y) => [x, y]) {
  const length = new DataView(buffer).getUint32(0, true);
  const { names, ...header } = JSON.parse(new TextDecoder().decode(new Uint8Array(buffer, 4, length)));
  const numbers = new Int16Array(buffer, 4 + Math.ceil(length / 4) * 4);
  let at = 0;
  const take = (count) => numbers.subarray(at, (at += count));
  for (const [list, fields] of Object.entries(LISTS)) {
    const count = header[list], sizes = take(count), values = fields.map(() => take(count));
    const total = sizes.reduce((sum, size) => sum + size, 0), xs = take(total), ys = take(total);
    let corner = 0, x = 0, y = 0;
    header[list] = Array.from({ length: count }, (_, i) => {
      const entry = { index: i, map: [] };
      fields.forEach((field, j) => { entry[field] = field === 'name' ? names[values[j][i]] : values[j][i]; });
      entry.points = Array.from({ length: sizes[i] }, () => {
        x += xs[corner];
        y += ys[corner++];
        entry.map.push([x / 10, y / 10]);
        return place(x / 10, y / 10);
      });
      return entry;
    });
  }
  return header;
}
