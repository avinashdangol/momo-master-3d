/** Customer types. The order line may contain {dish}. Add a type here and its lines in locales/en.json; no other code needs to change. */
export const CUSTOMER_TYPES = [
  { id: 'student', patienceSeconds: 60, tipMultiplier: 0.8, accessory: 'backpack', likes: 'joke' },
  { id: 'office_worker', patienceSeconds: 48, tipMultiplier: 1.3, accessory: 'tie', likes: 'quick' },
  { id: 'tourist', patienceSeconds: 70, tipMultiplier: 1.5, accessory: 'sunhat', likes: 'friendly' },
  { id: 'regular', patienceSeconds: 65, tipMultiplier: 1, accessory: 'topi', likes: 'friendly' },
  { id: 'hungry', patienceSeconds: 42, tipMultiplier: 1.2, accessory: 'beanie', likes: 'quick' },
];

export const CUSTOMER_NAMES = ['Sujal', 'Anisha', 'Prakash', 'Mina', 'Bikash', 'Kabita', 'Asmita', 'Rohan', 'Sarita', 'Nabin'];

/** Appearance is chosen separately from the type, so no type is tied to one look. */
export const CUSTOMER_LOOKS = {
  skin: [0xd9a57e, 0xc48a62, 0xa9714b, 0x8a5838],
  hair: [0x1f1612, 0x33211a, 0x5a3a26],
  shirt: [0x2f6f78, 0xb98a3a, 0x5f7448, 0x7a4f6e, 0x44618c, 0xcfc8b8],
  hairStyle: ['short', 'long', 'bun'],
};
