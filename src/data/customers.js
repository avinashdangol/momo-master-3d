/** Customer types. `speaks` is ne for Nepali, whose lines are in nepali.js, or en for English. The order line may contain {dish}. Add a type here and its lines in locales/en.json; no other code needs to change. */
export const CUSTOMER_TYPES = [
  { id: 'student', speaks: 'ne', patienceSeconds: 60, tipMultiplier: 0.8, accessory: 'backpack', likes: 'joke' },
  { id: 'office_worker', speaks: 'ne', patienceSeconds: 48, tipMultiplier: 1.3, accessory: 'tie', likes: 'quick' },
  { id: 'tourist', speaks: 'en', patienceSeconds: 70, tipMultiplier: 1.5, accessory: 'sunhat', likes: 'friendly' },
  { id: 'regular', speaks: 'ne', patienceSeconds: 65, tipMultiplier: 1, accessory: 'topi', likes: 'friendly' },
  { id: 'hungry', speaks: 'ne', patienceSeconds: 42, tipMultiplier: 1.2, accessory: 'beanie', likes: 'quick' },
];
