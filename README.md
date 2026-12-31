# MOMO MASTER 3D

> Steam. Serve. Earn. Build Your Empire.

![A customer orders while traffic passes behind the stall](docs/street.png)

A stylized 3D cooking game set at a Kathmandu momo stall, built with Three.js, JavaScript and Vite. Customers walk up to the counter, order, take their plate to a table, eat and pay. The current version has one recipe, vegetable momo. See [GAME_DESIGN.md](GAME_DESIGN.md) for the full plan and [DEVELOPMENT.md](DEVELOPMENT.md) for the current state.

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
| `npm run test:e2e` | Builds the game and plays it in Microsoft Edge. Takes two to four minutes |
| `npm run sculpt` | Makes the customers again after a change in `tools/people/` |
| `npm run build` | Creates the finished game in `dist/` |
| `npm run preview` | Serves `dist/` at http://127.0.0.1:4318 |

To see the frame rate, add `?debug` to the address, for example http://localhost:5173/?debug. For testing, `?debug&speed=4` also runs the game four times as fast.

## Controls

| Action | Mouse or touch | Keyboard |
|---|---|---|
| Pick an ingredient | Click a bowl or its button | `1` to `5` |
| Main action (mix, fold, steam, plate, serve) | Click the object or the red button. Hold it to mix | `Space` or `Enter` |
| Add achar | Click the achar bowl or button | `A` |
| Pause and resume | Pause button | `Esc` |

The volume of effects and street sounds is under **Sound** in the main menu and the pause menu.

**Steaming:** take the momos out between 75 and 85 °C for a perfect plate. The number, the scale and the dial on the steamer all show the temperature.

**Saving:** money, plates and sound settings are kept in this browser on this device. Nothing is sent anywhere. Clearing the browser's site data erases them.

## Where things are

```text
src/
  core/      Game controller, events, main loop, input
  cooking/   Cooking rules and scoring (no 3D code)
  customers/ Who comes, what they order, patience and seats (no 3D code)
  economy/   Money
  save/      Saved progress and settings
  audio/     Sound effects and street sounds, made by code
  street/    How traffic and passers-by move (no 3D code)
  scenes/    Street, stall, customers, camera, lights and animations
  ui/        Menus, HUD and translation lookup
  data/      Recipes, balancing numbers and texts
  styles/    CSS
tests/
  unit/      Rule tests (Vitest)
  e2e/       Browser tests (Playwright)
tools/people/  Sculpts the customers' bodies
docs/        Testing notes and known issues
```

**Easy first changes:** edit prices and cook times in `src/data/recipes.js`, zones, temperatures, tips and customer timing in `src/data/config.js`, customer types in `src/data/customers.js`, traffic and passers-by in `src/data/street.js`, and texts in `src/data/locales/en.json`.

## Troubleshooting

| Problem | Solution |
|---|---|
| "This browser could not start 3D graphics" | Update the browser and turn on hardware acceleration in its settings |
| The game is slow | Close other 3D tabs, then check the number at `?debug` |
| Port 4318 is in use | Change `preview.port` in `vite.config.js` and the address in `playwright.config.js` |
| `npm` is not recognized | Install Node.js, then open a new terminal |
