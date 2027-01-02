# Testing

| Command | Covers |
|---|---|
| `npm test` | Ingredients, mistakes, mixing, folding in time, goals, titles, perfect plates in a row, the menu board, every steaming zone and border, temperature, payment, single payment per plate, the whole customer visit, patience, seats, tips, saving, damaged save files, body shapes, shop, sauces, drinks and sides, answers to customers, clock, weather, festivals, rush hour, helpers, wages, saves from older versions, physics, traffic that never overlaps, a street closed to vehicles, travelling between all cities, the shots of the intro, street sounds that repeat cleanly, the map of Basantapur, ways that never lead through a building, walking and running against walls, riding, braking and turning, free places at every bench, the reward for a rest, every Nepali sentence with its meaning, the choice of a voice, every dress on people of different build, prices and buying at the market, and free ground around every market stall |
| `npm run test:e2e` | The production build in Microsoft Edge: a full visit by mouse with saving, a full visit by keyboard, a customer who gives up, sound settings, burnt momos, pause, tab switching, graphics recovery, switching fog and reflections off and on, clicking 3D objects, buying in the shop, new dishes with their sauces, an answer to a customer, a drink or side, the menu in large letters, a whole plate by touch on a phone, a whole day with helpers and the intro and skipping it, choosing a bought stall on the start screen, the trip to Pokhara, buying a stall in Chitwan and travelling on to Namche, five screen sizes, and in Basantapur a walk with keyboard and mouse, a walk and a ride with the joystick and the Go button on a phone, every sound effect, a ride with a rest on a bench, an evening out after work, landscape on a phone held upright with the switch for it, choosing a character and a dress, talking with a shopkeeper and buying, the language of a guest, and the change back to the street. The plate, pause, layout and tab tests also fail on any console error or warning |
| `node tests/measure-fps.mjs` | Frame rate while idle and while mixing. Run `npm run build` and `npm run preview` first, and close other 3D pages |

Browser tests save screenshots in `test-results/shots/`. Look at them after visual changes, because a test cannot tell whether the stall looks good.

The browser tests run one page at a time, because three at once used up the memory of an 8 GB PC. Never judge performance from a test run; use the measuring script.

## Manual check, about ten minutes

1. Run `npm run dev` and open the address.
2. Start a game and click the wrong bowl once. A message appears and the bowl shakes.
3. Finish a plate and take the momos out in the green zone. The number should read 75 to 85 °C.
4. Watch the customer carry the plate to the table, sit, eat and pay. The next customer comes meanwhile.
5. Reload the page and choose "Continue". The money is still there.
6. Let one customer wait until they leave. You lose no money.
7. Buy something in the shop and check that the stall changes.
8. Answer a customer with `Q`, `W` or `E`. They reply, and the answers disappear.
9. Buy a drink, wait for an order with it, and add it while the momos cook. It stands next to the plate.
10. Play until 21:00. The summary appears and the next day starts.
11. Choose Basantapur on the start screen, press "Take a break", ride the scooter to the bench the arrow shows, rest until "Refreshed" appears, and come back. The customer is still there.
12. Open the map, choose "Dal bhat, Jhochhen", follow the arrow and eat there. Choose a home on the map.
13. Close the stall, press "Go out and relax", go home, go inside and sleep. The next day begins.
14. Walk to Kal Bhairab and ride to Swayambhu. The music gets louder on the way.
12. On the same walk, go to a turquoise ring at a market stall, ask for a price, and buy something. It stands on the shelf at the stall afterwards.
13. Choose "My character", take another person and dress, and go for a walk in them.
14. Turn the sound on and listen to a Nepali guest and to a tourist.
15. Open the browser console with `F12`. There should be no red messages.
