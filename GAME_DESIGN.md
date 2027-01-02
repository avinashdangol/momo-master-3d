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
| Fold | Tap 5 times, 2 momos per tap. Tapping while the marker is in the green makes a neat fold, worth Rs. 4 more tip. A miss costs nothing | Rhythm |
| Steam | Take the momos out inside the green zone | Timing, the main skill |
| Plate | One tap | Presentation |
| Sauce | Add the one on the ticket before serving | Attention |
| Serve | Get stars, payment and a tip | Reward |

## 4. Recipes

| Recipe | Price | Ingredients | Cook time | Status |
|---|---|---|---|---|
| Buff, steamed | Rs. 200 | Flour, buffalo, spices | 14 s | Built, from the start |
| Buff jhol | Rs. 260 | Flour, buffalo, spices | 14 s | Built, from the start |
| Veg, steamed | Rs. 120 | Flour, vegetables, spices | 12 s | Built, from the start |
| Veg jhol | Rs. 190 | Flour, vegetables, spices | 12 s | Built, Rs. 500 |
| Chicken, steamed | Rs. 180 | Flour, chicken, spices | 13 s | Built, Rs. 300 in the shop |
| Chicken jhol | Rs. 240 | Flour, chicken, spices | 13 s | Built, Rs. 900 |
| Fried | Rs. 260 | Flour, buffalo, vegetables, spices | 10 s in a pan | Built, Rs. 1,300 |
| Mixed | Rs. 280 | Flour, chicken, buffalo, spices | 14 s | Built, Rs. 1,600 |
| Kothey | Rs. 300 | Flour, chicken, vegetables, spices | 11 s in a pan | Built, Rs. 2,000 |
| Chilli | Rs. 330 | Flour, buffalo, spices | 10 s in a pan, covered in chilli sauce | Built, Rs. 2,500 |

Buff momo, steamed and in jhol, are the house specials: they come first on the board and are ordered three times as often as the others. **(wish of the project owner)** Jhol momo are served in a deep bowl of steaming soup.

**Sauces (built):** tomato from the start, sesame with chicken, chilli with fried or chilli momo, and jhol soup only for jhol momo. The other dishes can be ordered with any of the three dips the stall has. Every jhol momo is ordered more often in the rain.

**Drinks and sides (built):** about 6 in 10 customers also want one, once the stall sells any. The player adds it while the momos cook, which fills the waiting time. Tea and coffee are ordered more often in the rain.

| Item | Price | In the shop |
|---|---|---|
| Masala tea | Rs. 40 | 200 |
| Milk coffee | Rs. 60 | 250 |
| Lemon soda | Rs. 50 | 300 |
| Lassi | Rs. 70 | 500 |
| Sel roti | Rs. 50 | 350 |
| Spicy aloo | Rs. 60 | 450 |
| Jeri | Rs. 80 | 650 |

Cheese, paneer, mushroom and special momo unlock later. All values are adjustable game-balance numbers, not real market prices.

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

Missing sauce costs Rs. 30. A wrong sauce costs the whole tip and one star. Each wrong ingredient takes Rs. 10 off the tip, and the tip never goes below zero. A forgotten drink or side is not paid for, takes Rs. 20 off the tip and costs the third star.

## 5. Customers

### Built

| Type | Patience | Tip | Likes an answer that is |
|---|---|---|---|
| Student | 60 s | 0.8x | Funny |
| Office worker | 48 s | 1.3x | Quick |
| Tourist | 70 s | 1.5x | Friendly |
| Regular | 65 s | 1x | Friendly |
| Hungry customer | 42 s | 1.2x | Quick |

- **A visit:** arriving, ordering, waiting, receiving the plate, walking to the table, eating, paying, leaving. The customer stands on the far side of the counter, facing the player.
- **Two seats, up to six with more tables.** The next customer comes to the counter while earlier ones eat. If both seats are taken, a served customer waits with the plate.
- **Rush hour:** up to three people stand in line. Only the person at the counter loses patience.
- **Patience** gives 60% extra time for the first two plates. Serving with more than 45% patience left adds Rs. 10 to the tip of a good or perfect plate. Below 15% the tip is lost. At zero the customer leaves without paying.
- **Talking:** customers speak when they order and once when patience drops below 45%. Three answers show for ten seconds: friendly, quick or funny. The liked one gives back 20% patience and adds Rs. 10 to the tip, the others 6%. Answering never costs anything, and it can be ignored.
- **Looks** are chosen separately from the type, so no type is tied to one appearance.

### Planned

Family, food blogger, food critic, VIP, vegetarian, late-night customer and large group, plus budget, favourite food, spice tolerance and reputation. Humour comes from situations and personality, never from who somebody is.

### Languages, dress and the market (built)

- **Nepali guests and shopkeepers** speak Nepali in English letters, with the English meaning in small text. **Tourists** are four people of their own, and speak English.
- **Traditional dress:** half of the regular guests, five walkers and all shopkeepers wear one. The player chooses a person and a dress under "My character". Dress never changes what somebody can do, earns or says.
- **Market:** 13 stalls with seven kinds of goods, three things each. The first price is 20% above the value, rounded to Rs. 10. Asking for less works once and gives 5% below the value. Asking and leaving cost nothing.
- **What things do:** keepsakes stand on the shelf at the stall, a topi, shawl or scarf can be worn over any dress, and food or tea makes the next guest tip like after a rest. Nothing has to be bought to go on.

## 6. Events

Rush hour, rain, Dashain and Tihar are built, see section 7. Next are the extra achar request and the empty gas cylinder. VIP and food critic follow in Phase 7. Each event must be understandable, fair, and preventable or softened through upgrades or planning.

## 7. Economy and progression

### The day (built)

A day runs from 10:00 to 21:00 in about five minutes, and light changes with it. At closing time the line goes home, the last customer can finish, and a summary shows earnings, wages and plates.

| Event | When | Effect |
|---|---|---|
| Rush hour | 12:00 to 13:30 and 18:00 to 19:30, not at the first lunch | A line forms, tips +50% |
| Rain | About 3 in 10 ordinary days | More jhol orders |
| Dashain | Day 5, then every 10 days | Kites and coloured flags, tips +25% |
| Tihar | Day 10, then every 10 days | Oil lamps, marigolds and lights, tips +25% |

### Goals, streaks and titles (built)

- **Three goals a day**, such as five plates, two perfect plates in a row, neat folds, answers customers like, or losing nobody. Each pays Rs. 50 plus Rs. 10 per day, up to Rs. 200. Missing one costs nothing.
- **Perfect plates in a row** add Rs. 10 to the tip from the second one, up to Rs. 50. A lesser plate or a lost customer ends the row.
- **Titles** come with the number of goals reached: New stall, Street favourite (3), Neighbourhood star (8), Talk of the city (16) and Momo Master (30). Each gives 5% better tips.

### Shop (built)

| Item | Price | Effect |
|---|---|---|
| Better steamer | 400, 1,200 | Cooks 18%, then 32% faster |
| More tables | 500, 1,500 | 4, then 6 seats |
| Nicer stall | 350, 1,100 | Tips +15%, then +30% |
| Free tea | 250, 900 | Patience +20%, then +40% |
| Cook | 1,000 and 120 a day | Mixes, folds and starts the cooking |
| Waiter | 1,400 and 140 a day | Plates, adds the sauce, brings the drink or side and serves |
| Stall in Pokhara | 6,000 | By the lake. Prices +40% |
| Stall in Chitwan | 12,000 | By a jungle river with rhinos and deer. Prices +70% |
| Stall in Namche | 20,000 | In the high mountains, with yaks and no cars. Prices +110% |

Each stall you are not at brings Rs. 400 a day. The cities can be bought in any order, and after work one chooses where to open the next day.

Helpers never pick the ingredients or take the momos out, so the player always has the two decisions that matter. Wages never push the money below zero.

### Planned

Profit = revenue - ingredients - gas - wages - rent - cleaning - packaging - waste. Costs are introduced one at a time so that a new player never faces a spreadsheet.

Progression: street stall, popular corner, small restaurant, Kathmandu Momo House, famous restaurant, Pokhara, Chitwan, Namche, more cities of Nepal, international, franchise, empire.

## 8. Visual identity

- Stylized semi-cartoon 3D with rounded shapes, warm evening light and soft shadows.
- Palette: momo cream, golden brown, brick red, terracotta, coriander green, tomato red, wood brown, steel grey.
- The street is alive: people walk past, and scooters, cars, a tempo, a microbus and a bicycle drive on the left. **(built)**
- There is no background music. The player hears the street: talking, engines, horns and birds, each engine from where it is on screen. **(built, wish of the project owner)**
- Setting: a brick street with carved lattice windows inspired by Newah woodwork, tiled eaves and string lights.
- **Two places to play (built, wish of the project owner):** the street stall, and the same stall in Basantapur. There the outlines of houses, temples and lanes come from OpenStreetMap, and their look is our own design in brick, carved wood and tiled roofs. Temples are buildings that one walks around, never a target, a shop or a joke.
- **Taking a break (built):** in Basantapur the owner leaves the stall and explores on foot, seen from behind. The day, the cooking and the patience of customers stand still, so a walk never costs anything.
- **The wide city (built, wish of the project owner):** outlines of houses, roads, rivers and parks come from OpenStreetMap. Houses stand only around the player, so phones stay smooth. The look of the houses, the food stalls and the height of the hill of Swayambhu are our own.
- **Pokhara (built, wish of the project owner):** Lakeside with Phewa Lake, its island and the trails comes from OpenStreetMap. The stall keeps its own view while cooking, and the real town opens for breaks and evenings. A boat costs Rs. 100. Each city has a home of its own. Tal Barahi, the pagoda, the boats, the mountains and the heights are our own simplified design; the peaks stand in roughly their real directions.
- **Chitwan (built, wish of the project owner):** Sauraha, the rivers and the trails come from OpenStreetMap. The jungle trees, the grass, the animals, the canoes and the watchtower are our own design. Nobody rides or hurts an animal.
- **Namche (built, wish of the project owner):** houses, trails and names come from OpenStreetMap, the slope from public height measurements (SRTM). The look of the lodges, the stupa, the monastery, the flags, the yaks and the mountains is our own design. Vehicles stay at home here.
- **Eating out (built):** dal bhat Rs. 320, chatpate 60, pani puri 80, tea 30. A meal makes the next 1 to 4 guests tip 15% more.
- **Home (built):** a house chosen on the map. After closing, the owner can go there and sleep until the next day. During a break, lying down for a moment is a rest like a bench.
- **Music of the places (built):** two pieces of our own, `src/audio/tunes.js`. They are heard only near temples, never as background music of the whole game.
- **Rides and rest (built, wish of the project owner):** the player owns a bicycle, a scooter and an electric scooter from the start, each with its own speed. An arrow shows the way to four benches. Five seconds on a bench and the next 3 guests tip 15% more, once per bench and day, for 12 guests at most. After work the same trip is possible in the evening, from both Kathmandu stalls. The rider wears a helmet, slows down by itself near people, and nobody can be hurt.
- No religious or sacred symbols as decoration.
- Interface: warm paper cards on top of the 3D world, large text, and never colour alone to carry meaning.

## 9. First playable prototype

"Kathmandu Street Stall Demo": one stall, three recipes, customers, a five-minute shift, one achar event, one gas event, two upgrades, and menu, pause and results screens. It must be playable from start to finish.

The current build has all of this except the achar and gas events, and adds helpers, festivals, Pokhara, Chitwan and Namche.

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
| 4 | Five-minute day with five recipes and results (built) |
| 5 to 7 | Upgrades and rush hour (built). Inventory and random events are missing |
| 8 | Blender models, more detailed characters, more audio |
| 9 to 11 | First version of staff and Pokhara (built early, wish of the project owner). Restaurant expansion is missing |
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
