# MOMO MASTER 3D: Game Design Document

> Steam. Serve. Earn. Build Your Empire.

Sections marked **(built)** exist in the code today. Everything else is planned.

## 1. Vision

An original, stylized 3D cooking game that grows into a restaurant tycoon game. You start with one small momo stall in Kathmandu, cook by hand, serve people well, spend your earnings wisely, and slowly move from cook to stall owner to manager to founder of an international momo brand.

The feeling to aim for is warm, funny and generous. Mistakes cost a little money, never your progress.

## 2. Target audience

- Nepali players worldwide, South Asian players, and fans of cooking or management games.
- Casual players on PC first, then mobile. Ages 10 and above.
- Sessions of 5 to 10 minutes.

## 3. Core gameplay loop

1. A customer orders.
2. You pick ingredients, prepare, steam, plate, add achar and serve.
3. The customer reacts, then pays and maybe tips.
4. You buy stock and upgrades.
5. Better equipment and reputation bring new customers and harder orders.

Short-term goal: get this plate perfect. Medium: afford the next upgrade. Long-term: open the next location.

### One plate, step by step (built)

| Step | Player action | Skill tested |
|---|---|---|
| Ingredients | Pick 3 correct bowls out of 5 | Recipe knowledge |
| Mix | Hold until the dough is ready | Relaxing, no failure |
| Fold | Tap 5 times, 2 momos per tap | Rhythm, visual reward |
| Steam | Take the momos out inside the green zone | Timing, the main skill |
| Plate | One tap | Presentation |
| Achar | Add it before serving, or lose money | Attention |
| Serve | Get stars, payment and a tip | Reward |

## 4. Recipes

| Recipe | Price | Ingredients | Cook time | Status |
|---|---|---|---|---|
| Vegetable | Rs. 120 | Flour, vegetables, spices | 12 s | Built |
| Chicken | Rs. 180 | Flour, chicken, spices | To be tuned | Phase 4 |
| Buffalo | Rs. 200 | Flour, buffalo, spices | To be tuned | Phase 4 |

Fried, kothey, chilli, jhol, cheese, paneer, mushroom and special momo unlock later. All values are adjustable game-balance numbers, not real market prices.

### Steaming results (built)

Zones are multiples of the recipe's cook time, so new recipes get sensible zones automatically.

| Result | Temperature | Zone | At 12 s | Payment |
|---|---|---|---|---|
| Undercooked | 0 to 65 °C | below 0.75x | 0 to 9 s | 50% |
| Good | 65 to 75 °C | 0.75x to 1x | 9 to 12 s | 100%, tip Rs. 10 |
| **Perfect** | **75 to 85 °C** | 1x to 1.3x | 12 to 15.6 s | 100%, tip Rs. 30 |
| Good | 85 to 92 °C | 1.3x to 1.55x | 15.6 to 18.6 s | 100%, tip Rs. 10 |
| Overcooked | 92 to 100 °C | 1.55x to 2x | 18.6 to 24 s | 60% |
| Burnt | 100 °C | 2x and above | 24 s and later | Nothing |

The temperature is a game display for the inside of the momo, starting at 0 °C. It is not food-safety advice.

Missing achar costs Rs. 30. Each wrong ingredient takes Rs. 10 off the tip, and the tip never goes below zero.

## 5. Customers

### Built

| Type | Patience | Tip |
|---|---|---|
| Student | 60 s | 0.8x |
| Office worker | 48 s | 1.3x |
| Tourist | 70 s | 1.5x |
| Regular | 65 s | 1x |
| Hungry customer | 42 s | 1.2x |

- **A visit:** arriving, ordering, waiting, receiving the plate, walking to the table, eating, paying, leaving. The customer stands on the far side of the counter, facing the player.
- **Two seats.** The next customer comes to the counter while earlier ones eat. If both seats are taken, a served customer waits with the plate.
- **Patience** gives 60% extra time for the first two plates. Serving with more than 45% patience left adds Rs. 10 to the tip of a good or perfect plate. Below 15% the tip is lost. At zero the customer leaves without paying.
- **Looks** are chosen separately from the type, so no type is tied to one appearance.

### Planned

Family, food blogger, food critic, VIP, vegetarian, late-night customer and large group, plus budget, favourite food, spice tolerance and reputation. Humour comes from situations and personality, never from who somebody is.

## 6. Events

The first two are the extra achar request and the empty gas cylinder. Rush hour, VIP and food critic follow in Phase 7. Each event must be understandable, fair, and preventable or softened through upgrades or planning.

## 7. Economy and progression

Profit = revenue - ingredients - gas - wages - rent - cleaning - packaging - waste. Costs are introduced one at a time so that a new player never faces a spreadsheet.

Progression: street stall, popular corner, small restaurant, Kathmandu Momo House, famous restaurant, Pokhara, multi-city Nepal, international, franchise, empire.

## 8. Visual identity

- Stylized semi-cartoon 3D with rounded shapes, warm evening light and soft shadows.
- Palette: momo cream, golden brown, brick red, terracotta, coriander green, tomato red, wood brown, steel grey.
- The street is alive: people walk past, and scooters, cars, a tempo, a microbus and a bicycle drive on the left. **(built)**
- There is no background music. The player hears the street: talking, engines, horns and birds, each engine from where it is on screen. **(built, wish of the project owner)**
- Setting: a brick street with carved lattice windows inspired by Newah woodwork, tiled eaves and string lights.
- No religious or sacred symbols as decoration.
- Interface: warm paper cards on top of the 3D world, large text, and never colour alone to carry meaning.

## 9. First playable prototype

"Kathmandu Street Stall Demo": one stall, three recipes, customers, a five-minute shift, one achar event, one gas event, two upgrades, and menu, pause and results screens. It must be playable from start to finish.

The current build has the stall, one recipe, customers, a table, sound and saved progress. Still missing: the other two recipes, the timed shift, the events and the upgrades.

## 10. Technical architecture

| Choice | Reason |
|---|---|
| Three.js and Vite | Requested, free, runs in any modern browser |
| JavaScript, not TypeScript | Already familiar to the project owner; can migrate file by file |
| HTML and CSS for the interface | Sharp text, accessible buttons, easy to translate |
| No React yet | The current screens are small. Reconsider for the management screens in Phase 9 |

Rules that keep it maintainable:

- **Game rules never import Three.js.** `src/cooking` and `src/economy` are plain JavaScript, so they are tested in milliseconds without a browser.
- **Systems talk through events.** The cooking system announces what happened; the scene and interface react.
- **Numbers live in `src/data`.** Balancing should not need code changes.
- **All player-facing text lives in `src/data/locales`.**

## 11. Milestones

| Phase | Result |
|---|---|
| 0 to 2 | Setup, stall scene, one cooking cycle (built) |
| 3 | Customers with orders, patience, a table and payment. Sound and saving were added early (built) |
| 4 | Five-minute shift with three recipes and results |
| 5 to 7 | Inventory, upgrades, random events. The demo is complete here |
| 8 | Blender models, more detailed characters, more audio |
| 9 to 11 | Staff, restaurant expansion, Pokhara |
| 12 to 13 | Mobile release, then international |

## 12. Risks

| Risk | Response |
|---|---|
| Scope is far larger than one person can finish quickly | Finish the demo and let people play it before building Phase 9 and beyond |
| Cooking becomes repetitive after 20 plates | Overlapping orders in Phase 4, then staff who automate the steps you have mastered |
| Weak mobile performance | Few lights, shared materials, instancing, and tests on a real phone from Phase 4 rather than Phase 12 |
| Characters are the hardest art task | Start with simple, expressive procedural characters |
| Cultural or language mistakes | Native-speaker review before Nepali text ships |

## 13. Suggested improvements

1. **Let steaming overlap with other work.** Waiting 12 seconds is dull alone, but it becomes the central puzzle when the next order can be prepared meanwhile. This is the most valuable change for Phase 4.
2. **Test on a phone early.** Touch affects how every interaction is designed.
3. **Give regulars small ongoing stories.** They are cheap to write and give players a reason to return.
4. **Keep the folding step short.** It is lovely the first time and a chore the fiftieth.
