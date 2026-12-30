# Testing

| Command | Covers |
|---|---|
| `npm test` | Ingredients, mistakes, mixing, folding, every steaming zone and border, payment, single payment per plate, starting again |
| `npm run test:e2e` | The production build in Microsoft Edge: a full plate by mouse, a full plate by keyboard, burnt momos, pause, tab switching, graphics recovery, clicking 3D objects, and five screen sizes. The plate, pause, layout and tab tests also fail on any console error or warning |
| `node tests/measure-fps.mjs` | Frame rate while idle and while mixing. Run `npm run build` and `npm run preview` first, and close other 3D pages |

Browser tests save screenshots in `test-results/shots/`. Look at them after visual changes, because a test cannot tell whether the stall looks good.

The browser tests run one page at a time, because three at once used up the memory of an 8 GB PC. Never judge performance from a test run; use the measuring script.

## Manual check, about two minutes

1. Run `npm run dev` and open the address.
2. Start a game and click the wrong bowl once. A message appears and the bowl shakes.
3. Finish a plate and take the momos out in the green zone. With one mistake you should earn Rs. 140 and two stars.
4. Choose "Cook another plate". The money stays. Choose "Restart" from the pause menu. The money returns to Rs. 0.
5. Open the browser console with `F12`. There should be no red messages.
