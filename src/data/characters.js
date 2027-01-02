/**
 * The people of the neighbourhood. They are invented, and any of them can be any type of customer.
 * hairStyle: short, quiff, curly, long, bun, ponytail or thin. top: shirt, tee, hoodie or kurta.
 * build: slim, average, stout or curvy. height: 1 is an average grown-up. shirts: one is chosen for each visit.
 */
const BLACK = 0x1f1612, BROWN = 0x3a241a, GREY = 0x8f8880, WHITE = 0xcfc8bd;
const LIGHT = 0xd9a57e, MEDIUM = 0xc48a62, TAN = 0xa9714b, DEEP = 0x8a5838;
const woman = { lashes: true, earrings: true };

export const CHARACTERS = [
  { name: 'Sujal', age: 'teen', skin: MEDIUM, hair: BLACK, hairStyle: 'quiff', top: 'hoodie', build: 'slim', height: 0.92, shirts: [0x3f6f9c, 0x5f7448, 0xb5482f], trousers: 0x2f3b52 },
  { name: 'Anisha', age: 'adult', skin: LIGHT, hair: BROWN, hairStyle: 'long', top: 'kurta', build: 'curvy', height: 0.94, shirts: [0xa8324a, 0x2f7f78, 0xc77a1f], trim: 0xe2b23c, trousers: 0x54323f, ...woman },
  { name: 'Prakash', age: 'adult', skin: TAN, hair: BLACK, hairStyle: 'short', top: 'shirt', build: 'stout', height: 0.99, shirts: [0x8fb0c4, 0xd8c9a4, 0x7d9a7a], moustache: true, trousers: 0x46382e },
  { name: 'Mina', age: 'elder', skin: MEDIUM, hair: GREY, hairStyle: 'bun', top: 'kurta', build: 'stout', height: 0.88, shirts: [0x7a4f6e, 0x44618c, 0x8a3b36], trim: 0xd9b98a, glasses: true, shawl: true, trousers: 0x3d3540, ...woman },
  { name: 'Bikash', age: 'adult', skin: DEEP, hair: BLACK, hairStyle: 'curly', top: 'tee', build: 'average', height: 1.02, shirts: [0xcf8a2c, 0xb9301f, 0x3b7d86], trousers: 0x35506e },
  { name: 'Kabita', age: 'adult', skin: TAN, hair: BLACK, hairStyle: 'bun', top: 'kurta', build: 'curvy', height: 0.92, shirts: [0x2c6e73, 0xb5476b, 0x6b4a8c], trim: 0xf0d9a0, trousers: 0xd8cfc0, ...woman },
  { name: 'Asmita', age: 'teen', skin: LIGHT, hair: BLACK, hairStyle: 'ponytail', top: 'hoodie', build: 'slim', height: 0.9, shirts: [0xd07a8a, 0x6d7fb5, 0xe0b04a], trousers: 0x3a4d6b, lashes: true },
  { name: 'Rohan', age: 'adult', skin: MEDIUM, hair: BROWN, hairStyle: 'quiff', top: 'shirt', build: 'average', height: 1.03, shirts: [0x44618c, 0xe4ddd0, 0x6f5a86], glasses: true, trousers: 0x2f3440 },
  { name: 'Sarita', age: 'adult', skin: MEDIUM, hair: BROWN, hairStyle: 'ponytail', top: 'shirt', build: 'curvy', height: 0.95, shirts: [0xe2c9b8, 0x8fb39a, 0xb96a4a], trousers: 0x3b3f56, ...woman },
  { name: 'Nabin', age: 'elder', skin: TAN, hair: WHITE, hairStyle: 'thin', top: 'shirt', build: 'slim', height: 0.95, shirts: [0xbfae8e, 0x8b9aa6, 0xa9835a], moustache: true, glasses: true, trousers: 0x544a3e },
  { name: 'Dipak', age: 'adult', skin: LIGHT, hair: BLACK, hairStyle: 'short', top: 'hoodie', build: 'stout', height: 0.98, shirts: [0x6d7f5a, 0x8a3d33, 0x4a5568], trousers: 0x3a3f46 },
  { name: 'Pema', age: 'adult', skin: LIGHT, hair: BLACK, hairStyle: 'long', top: 'tee', build: 'slim', height: 0.96, shirts: [0x7ab0b5, 0xe9e0cf, 0xc2533f], trousers: 0x3f5a7c, ...woman },
];

/** Visitors from abroad. They come as tourists and speak English. */
export const TOURISTS = [
  { name: 'Emma', age: 'adult', skin: 0xf0c6a6, hair: 0xb98a4a, hairStyle: 'ponytail', top: 'tee', build: 'slim', height: 1, shirts: [0x5f9ea0, 0xe9e0cf, 0xd98a5f], trousers: 0x8a7a5c, ...woman },
  { name: 'Lucas', age: 'adult', skin: 0xeab892, hair: 0x8a4f2a, hairStyle: 'short', top: 'tee', build: 'average', height: 1.06, shirts: [0x6d7fb5, 0xcf8a2c, 0x7d9a7a], trousers: 0x6f6650 },
  { name: 'Amara', age: 'adult', skin: 0x6a4029, hair: BLACK, hairStyle: 'curly', top: 'shirt', build: 'curvy', height: 0.99, shirts: [0xe2b23c, 0xe9e0cf, 0xb5476b], trousers: 0x3f5a7c, ...woman },
  { name: 'Kenji', age: 'elder', skin: 0xe3b48c, hair: GREY, hairStyle: 'short', top: 'shirt', build: 'slim', height: 0.97, shirts: [0x8fb0c4, 0xd8c9a4, 0x7a8a6a], glasses: true, trousers: 0x4a4f57 },
];

/** How one of them is dressed today. `pick` chooses from a list. */
export function dressUp({ shirts, name, ...look }, pick = (list) => list[0]) {
  return { ...look, shirt: pick(shirts) };
}
