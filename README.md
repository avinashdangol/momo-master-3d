# MOMO MASTER 3D

> Steam. Serve. Earn. Build Your Empire.

**[Play it in your browser](https://avinashdangol.github.io/momo-master-3d/)**, free, nothing to install.

![A rainy evening: mist, wet stone and the lights of the stall](docs/rain.png)

![Rush hour at the stall, with a line of customers](docs/rush-hour.png)

![The stall at night during Tihar](docs/tihar-night.png)

![The second stall, by the lake in Pokhara](docs/pokhara.png)

![The stall by the jungle river in Chitwan](docs/chitwan.png)

![The stall in Namche, high in the Himalaya](docs/namche.png)

![A walk through Basantapur, built from the real map](docs/basantapur.png)

A stylized 3D cooking game set at a Kathmandu momo stall, built with Three.js, JavaScript and Vite. Customers walk up to the counter, order, take their plate to a table, eat and pay. Each day runs from 10:00 to 21:00, about five minutes. Spend what you earn on upgrades, new momo, helpers and stalls in Pokhara, Chitwan and Namche.

**Two ways to play**, chosen on the start screen. Money, upgrades and the menu are shared.

- **Street stall:** the stall at a busy road with cars, buses and scooters.
- **Basantapur:** the same stall on the old square of Kathmandu, built from the OpenStreetMap map. Take a break from cooking, walk through the lanes between the temples, and come back to work. Go on foot, or take your own bicycle, scooter or electric scooter, and rest on one of the benches. The day stands still while you are out.
- **All of old Kathmandu:** around the square stands the real city from OpenStreetMap, 22,600 houses from Swayambhu to Dharahara and Rani Pokhari. On a break or after closing, go wherever you like on foot or by scooter. A map shows the way.
- **Pokhara at the lake:** take a break or go out after closing in Pokhara. Walk along Phewa Lake and Lakeside Road on the real map, take a boat to Tal Barahi, climb to the World Peace Pagoda, and have tea with the snow mountains in view.
- **Chitwan at the river:** take a canoe from Sauraha over the East Rapti into the jungle. Rhinos, elephants and gharials live there, and deer run away when you come too near.
- **Namche on its mountain:** walk up and down the real slope, between lodges with blue, green and red roofs. Yaks carry loads along the steps, and snow mountains stand all around. No road leads there, so everybody walks.
- **Food:** dal bhat, tea, chatpate and pani puri at 14 stalls in the city. After a good meal the next guests tip more.
- **Home:** choose your house on the map, go home after closing, go inside and sleep until the next day. The button for the next day is still there.
- **Music:** Newar drums, cymbals and a flute near Kal Bhairab and the temples, and a slow "Om Mani Padme Hum" at the stupa of Swayambhu. The nearer, the louder.

**Shops on the square:** 13 market stalls are open, each with a turquoise ring in front. Ask the shopkeeper what something costs, ask for less, then buy it with the money from your momos, or say goodbye. What you buy stands on a shelf at your stall. A topi, a shawl or a scarf is for you to wear.

**My character**, on the start screen and in the pause menu: choose who you are, from 13 people, and what you wear: the clothes of the stall, or a traditional dress of the Newar, Magar, Gurung, Tharu, Bahun, Chhetri, Tamang, Limbu, Rai, Sherpa or Madhesi. Some customers, walkers and shopkeepers wear them too. Every community has many ways to dress, and each one here is one simplified festive example.

**Two languages:** Nepali guests and shopkeepers speak Nepali, written in English letters with the meaning below. Tourists speak English. Both can also be heard.

**After work** you can go out and relax too: press "Go out and relax" when a day at either Kathmandu stall is done.

See [GAME_DESIGN.md](GAME_DESIGN.md) for the full plan and [DEVELOPMENT.md](DEVELOPMENT.md) for the current state.

## Requirements

- Node.js 22.12 or newer
- A browser with WebGL 2, such as current Edge, Chrome or Firefox

## Run the game

```powershell
npm install
```

```powershell
npm run dev
```

Open the address it prints, normally http://localhost:5173. The page updates by itself when you save a file. Press `Ctrl+C` in the terminal to stop.

## Other commands

| Command | What it does |
|---|---|
| `npm test` | Tests the game rules. Takes about a second |
| `npm run test:e2e` | Builds the game and plays it in Microsoft Edge. Takes about six minutes |
| `npm run sculpt` | Makes the customers again after a change in `tools/people/` |
| `npm run build` | Creates the finished game in `dist/` |
| `npm run preview` | Serves `dist/` at http://127.0.0.1:4318 |

To see the frame rate, add `?debug` to the address, for example http://localhost:5173/?debug. For testing, `?debug&speed=4` also runs the game four times as fast.

## Controls

| Action | Mouse or touch | Keyboard |
|---|---|---|
| Pick an ingredient | Click a bowl or its button | `1` to `5` |
| Main action (mix, fold, steam, plate, serve) | Click the object or the red button. Hold it to mix | `Space` or `Enter` |
| Add the sauce on the ticket | Click a sauce bowl or button | `1` to `4`, or `A` while you have one sauce |
| Add the drink or side on the ticket, while the momos cook | Click its button | Its place in the full list: tea `1`, coffee `2`, soda `3`, lassi `4`, sel roti `5`, aloo `6`, jeri `7` |
| Answer a customer | Click an answer above the panel | `Q`, `W` or `E` |
| Fold neatly | Tap while the marker is in the green | `Space` in the green |
| Read the menu | Menu button, or the board beside the stall | `Tab` and `Enter` |
| Goals of the day | Goals button | `Tab` and `Enter` |
| Shop | Shop button | `Tab` and `Enter` |
| Pause and resume | Pause button | `Esc` |
| Basantapur: take a break, go back to work | "Take a break", "Back to the stall" | `B`. Near the stall also `E` |
| City map, choosing a home | "Open the map" | `M` |
| Choose how to go | Tap a picture | `1` bicycle, `2` scooter, `3` electric scooter, `4` on foot |
| Walk | The round joystick on the left: move the ball to walk and turn. The Go button on the right walks straight on, hold it to run | `W` `A` `S` `D` or arrow keys, `Shift` to run |
| Ride | Left and right arrows steer, up goes, down brakes and then reverses | `W` goes, `S` brakes, `A` and `D` steer |
| Get on or off | "Get off", or "Ride" next to your vehicle | `R` |
| Rest on a bench | "Sit down and relax", in the gold ring | `E` |
| At a market stall | "Ask the shopkeeper", then the buttons | `E`, then `Tab` and `Enter`. `Esc` leaves |
| Look around | Drag with the mouse or the right thumb | |

**Settings**, in the main menu and the pause menu, has the volume, the meaning below Nepali sentences, vibration, full screen, and the switches for fog and reflections, which start switched off on phones. Turn those two off first if the game is slow.

**On a phone:** open the play link and choose "Add to home screen" in the browser menu. The game then opens in full screen, like an app. Hold the phone sideways: you see the whole counter, with the buttons under your right thumb. The game is always in landscape: when the phone is held upright, or its rotation is locked, the picture lies across the screen, also on iPhones. If you prefer to play upright, press "Landscape: on" on the start screen, or switch off "Always landscape" in the settings.

**Steaming:** take the momos out between 75 and 85 °C for a perfect plate. The number, the scale and the dial on the steamer all show the temperature.

**Sauces:** the ticket shows which one the customer wants. A wrong sauce costs the tip and a star.

**Talking:** customers speak when they order and once more when they get restless. Every answer gives back some patience. The answer their type enjoys gives back more and adds Rs. 10 to the tip.

**Sound:** the game has no spoken voices. What people say is shown as text, with a small sound. Every step of cooking, money, steps, vehicles and the street have sound effects, all made by code.

**Rush hour** is 12:00 to 13:30 and 18:00 to 19:30. A line forms and tips are 50% higher. The first lunch is quiet, so that you can learn.

**Saving:** money, purchases, the day and sound settings are saved after every sale, every purchase and at the end of the day. They are kept in this browser on this device. The game itself sends nothing anywhere. One thing to know: some browsers, such as Edge and Chrome, have voices that are made online. They send the sentence that is being spoken, for example "Namaste!", to the maker of the browser. Turn "Voices" down to zero if you do not want that. Clearing the browser's site data erases them.

## Where things are

```text
src/
  core/      Game controller, events, main loop, input
  cooking/   Cooking rules and scoring (no 3D code)
  customers/ Who comes, what they order, patience and seats (no 3D code)
  economy/   Money, purchases, prices at the market and the end of the day
  staff/     What the cook and the waiter do
  world/     Clock, rush hour, weather, festivals, walking and riding (no 3D code)
  progress/  Goals of the day, titles, perfect plates in a row, and rest
  save/      Saved progress and settings
  audio/     Sound effects and street sounds, made by code
  street/    How traffic and passers-by move (no 3D code)
  physics/   Falling, bouncing and swinging things (no 3D code)
  scenes/    Street, stall, customers, camera, lights and animations
  ui/        Menus, HUD and translation lookup
  data/      Recipes, balancing numbers and texts
  styles/    CSS
tests/
  unit/      Rule tests (Vitest)
  e2e/       Browser tests (Playwright)
tools/people/  Sculpts the customers' bodies
tools/map/     Turns OpenStreetMap data into src/assets/basantapur.json, and shows the town without the game
               build-city.mjs makes the map of the wide cities, src/assets/kathmandu.city.gz, pokhara.city.gz, chitwan.city.gz and namche.city.gz
docs/        Testing notes and known issues
```

**Easy first changes:** edit prices and cook times in `src/data/recipes.js`, zones, temperatures, tips and customer timing in `src/data/config.js`, customer types in `src/data/customers.js`, what a good answer is worth in `src/data/replies.js`, shop prices in `src/data/shop.js`, daily goals and titles in `src/data/goals.js`, day length, rush hours and festivals in `src/data/day.js`, traffic and passers-by in `src/data/street.js`, temples, towers and shop signs of Basantapur in `src/data/basantapur.js`, speeds of the vehicles, the benches and what a rest is worth in `src/data/rides.js`, dresses in `src/data/dresses.js`, what the market sells in `src/data/market.js`, Nepali sentences in `src/data/nepali.js`, and English texts in `src/data/locales/en.json`.

## Troubleshooting

| Problem | Solution |
|---|---|
| "This browser could not start 3D graphics" | Update the browser and turn on hardware acceleration in its settings |
| The game is slow | Turn off fog and reflections in the settings, and close other 3D tabs. `?debug` shows the frame rate |
| Port 4318 is in use | Change `preview.port` in `vite.config.js` and the address in `playwright.config.js` |
| `npm` is not recognized | Install Node.js, then open a new terminal |
