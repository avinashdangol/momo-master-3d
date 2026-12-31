import fileUrl from '../../assets/people.bin?url';
import { readShapes } from './shapeFile.js';

let shapes = null;

/** Loads the sculpted bodies. They are made by `npm run sculpt`, from the code in tools/people. */
export async function loadBodyShapes() {
  const response = await fetch(fileUrl);
  if (!response.ok) throw new Error(`Could not load the customers (${response.status})`);
  shapes = readShapes(await response.arrayBuffer());
}

/** Shared by everybody. */
export const bodyShapes = () => shapes;
