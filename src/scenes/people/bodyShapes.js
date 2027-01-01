import fileUrl from '../../assets/people.bin.gz?url';
import { readShapes } from './shapeFile.js';

let shapes = null;

/** Loads the sculpted bodies. They are made by `npm run sculpt`, from the code in tools/people. */
export async function loadBodyShapes() {
  const response = await fetch(fileUrl);
  if (!response.ok) throw new Error(`Could not load the customers (${response.status})`);
  let file = await response.arrayBuffer();
  // Some servers unpack such a file on the way, so look before unpacking it here.
  const [first, second] = new Uint8Array(file, 0, 2);
  if (first === 0x1f && second === 0x8b) file = await new Response(new Blob([file]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
  shapes = readShapes(file);
}

/** Shared by everybody. */
export const bodyShapes = () => shapes;
