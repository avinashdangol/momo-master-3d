# Development log

## Current state

- **Phase:** 0 to 4 complete, with parts of 5 to 7 and 9 to 11 built early.
- **Playable:** full days with ten momo, four sauces, seven drinks and sides, conversations with customers, daily goals and titles, a shop, rush hour, weather, festivals, helpers and more stalls in Pokhara, Chitwan and Namche, at the roadside or in Basantapur with walks, rides and rests in the town. Everything is saved.
- **Online:** https://avinashdangol.github.io/momo-master-3d/, served from the `gh-pages` branch.
- **Next milestone:** more details in Basantapur, a link to the real square, then balancing after real play.

## 2026-12-31: Setup, first scene and first cooking cycle

### Environment

| Item | Found |
|---|---|
| Windows 11, Node.js 24.14.0, npm 11.9.0, Git 2.55.0 | Ready |
| VS Code | Installed |
| pnpm, Yarn, Bun | Not installed, not needed. This project uses npm |
| Blender | Not found on the command line. Needed from Phase 8 |
| Memory | 7.7 GB, which limits browser tests to one page at a time |

The parent folder had no Git repository. Its other folder, `smart-nepal`, was not touched.

### Added

- Vite project with Three.js as the only package shipped to players
- Kathmandu-inspired street and momo stall, made entirely by code
- Cooking rules, scoring, money, menu, HUD, pause, result screen and restart
- Mouse, touch and keyboard input
- Rule tests, browser tests and a frame-rate script

### Problems found and fixed

| Problem | Cause | Fix |
|---|---|---|
| Browser tests could not reach the game | Another program on this PC uses port 4173 | The preview has its own port, 4318 |
| 402 draw calls per frame | Every small part was drawn separately, and shadows were redrawn every frame | Fixed parts are merged by material, and shadows are redrawn only while something moves. Now 79 when idle |
| Steel looked beige, sign cut off, windows hidden | No reflections, camera too high | Added soft reflections, moved the camera, lowered the windows |
| Reflections would be lost after a graphics driver reset | They exist only on the graphics card | They are created again on recovery, covered by a test |
| Vegetables appeared in the bowl when only flour was added | All pieces shared one switch | Each piece appears with its own ingredient |
| Browser tests stalled | Three browsers at once used up the memory | One browser at a time |

### Decisions

- JavaScript instead of TypeScript, and no React yet. Reasons are in `GAME_DESIGN.md`.
- If the frame rate stays below 42 fps for about four seconds, the picture is drawn at a slightly lower resolution.
- Commits use the GitHub no-reply address, set for this project only.

### Test results

| Check | Result |
|---|---|
| `npm test` | 31 of 31 passed |
| `npm run test:e2e` | 11 of 11 passed in 3.5 minutes on the production build, in Edge |
| `npm run dev` | Started. Opened in a browser, no console messages |
| `npm run build` | Succeeded, about 630 kB of JavaScript before compression |
| `npm audit` | 0 vulnerabilities |

Frame rate on this PC (Intel UHD graphics, headless Edge). The second run shared the PC with another project's browser and dev server, with under 1 GB of memory free. The first run came before the final lighting changes and did not measure mixing.

| Size | First run, idle | Second run, idle | Second run, mixing |
|---|---|---|---|
| 1280x720 | 60 | 56 to 61 | 41 |
| 1920x1080 | 59 to 60 | 26 to 40 | 23 |
| Phone-sized window (not a real phone) | 60 | 34 to 60 | 33 |

Measure 1920x1080 again on a quiet PC before relying on these numbers.

### Known problems

See [docs/KNOWN_ISSUES.md](docs/KNOWN_ISSUES.md).

## 2026-12-31: Sign spelling

Changed the momo sign to मःमः, as corrected by the project owner. Checked in a screenshot. Re-ran the browser tests for a full plate, the phone layout and graphics recovery: all passed.

## 2026-12-31: Customers, temperature, sound and saving

### Added

- Customers who face the player across the counter, carry the plate to a table with two seats, sit, eat, pay and leave
- Five customer types with their own patience, tips and lines
- Temperature from 0 to 100 °C as a number, a scale and a dial on the steamer. Perfect is 75 to 85 °C
- Sound effects and music made by code, with volume and mute
- Saved progress, with Continue and New game
- `npm run sculpt`, which makes the customers' bodies

### Problems found and fixed

| Problem | Cause | Fix |
|---|---|---|
| The game stopped with an error before the first order | It asked how well the momos were cooked while there was no recipe | No order now means no result. Covered by a unit test |
| The first customers looked like wooden puppets | Separate body parts with visible gaps | One smooth body that bends at the joints |
| Making the bodies took 5 to 23 seconds | Sculpting is heavy work for a browser | It is done once, by `npm run sculpt`, and stored in `src/assets/people.bin` |
| About 400 draw calls with two customers | Every finger and button was drawn separately | Parts are joined. About 110 with one customer waiting |
| Serve button stayed after serving | Only the text was refreshed | Hidden between orders |
| Enter did nothing in the first menu | A hidden button had the keyboard focus | Focus is set after the menu is ready |
| Speech bubble covered people | Fixed position beside the head | Seated people speak to the left, and on narrow screens the bubble sits above the head |

### Test results

| Check | Result |
|---|---|
| `npm test` | 63 of 63 passed |
| Browser tests | All 15 passed, run in small groups. After the last fixes (keyboard focus, phone bubble, loading message), only the keyboard, phone and loading tests were run again |
| Frame rate at 1280x720 | 53 to 60 idle, 57 mixing |
| Frame rate at 1920x1080 | 41 to 58 idle, 33 mixing, at reduced resolution |
| Frame rate, phone-sized window | 60 idle, 57 mixing |

The frame rates were measured with one customer waiting. Two moving customers are heavier and were not measured separately.

## 2026-12-31: Street life instead of music

### Changed

- Removed the background music. The Music slider is now Street sounds
- New street sounds: distant city, talking, birds, horns, a bicycle bell and an engine for every vehicle on screen, louder and panned as it passes
- A road with traffic in two lanes, passers-by on both pavements, and small lit shops. The houses moved back to make room, and the camera is slightly lower
- Passers-by are customers simplified into one mesh each

### Test results

| Check | Result |
|---|---|
| `npm test` | 76 of 76 passed |
| Browser tests | 15 of 15 passed |
| Street sound level | About -28 dB average, peak 0.24, so it never distorts |
| Frame rate, old and new version in turns on a busy PC, 1280x720 | Old 32 and 34, new 31 and 33 |

The PC was at about 64% load from other programs, so only the difference between the two versions means something, not the numbers themselves.

## 2026-12-31: Shop, menu, rush hour, days, helpers and Pokhara

### Added

- Shop with upgrades, four new momo, two helpers and a stall in Pokhara. Purchases are visible at the stall
- Four sauces. The ticket shows the one the customer wants
- Frying pan for fried momo, soup for jhol momo
- A clock from 10:00 to 21:00 with changing light, rush hours, rain, Dashain and Tihar, and a summary at closing time
- Saved games from the version before keep their money

### Problems found and fixed

| Problem | Cause | Fix |
|---|---|---|
| Mountains in Pokhara were hidden | They were higher than the picture | Lower peaks and hills |
| Order bubble covered the line of customers | It stayed until the plate was served | It disappears after 6 seconds. The ticket keeps the order |
| `A` always added the right sauce | The key existed before there was a choice | It works only while there is one sauce |
| Number keys did nothing for sauces | The keys were checked for ingredients first | Sauces come first once the momos are on the plate. Covered by a browser test |
| The panel showed the last plate's temperature for a moment | It was refreshed one frame late, which also made a browser test fail about half the time | Refreshed at once. The test then passed 10 of 10 times |
| Money was hidden behind the ticket on phones | The new clock made the corner wider | Narrower corner |

### Test results

| Check | Result |
|---|---|
| `npm test` | 100 of 100 passed |
| Browser tests | 18 of 18 passed in one run on the final version, 5.5 minutes |
| Frame rate at 1280x720, idle, start of a new game | 60 |
| Frame rate shown at `?debug` with every upgrade | 40 to 57 at 1280x720, 52 to 58 at 1920x1080 in rain and rush hour |

The keyboard test failed once in the first full run and passed every time after that. The cause was not found, because its message was not kept. The test for impatient customers looked for a message that is very short at high speed, so the test now checks every frame.

Prices were chosen by calculation. Nobody has played several days in a row yet, so expect to adjust them.

## 2026-12-31: Faster start

The project owner reported that the game was slow to open. At that moment the log showed shader errors with empty messages, which fits a graphics reset in the browser while loading.

| Cause | Fix |
|---|---|
| 27 shader programs were compiled one after another while the page was frozen | The menu shows first. Then the scene's shaders compile side by side in the background, also after a graphics reset |
| The page waited for shader messages | They are read only with `?debug` |

Old and new build in turns, five times each, on a busy PC, 1280x720, median: menu after 4.8 s before and 2.5 s now, longest freeze 2.3 s before and 1.2 s now. Rule tests 100 of 100, browser tests 18 of 18 in 9.3 minutes.

## 2026-12-31: Talking with customers, more food and drinks, and online

### Added

- Customers speak when they order and when they get restless, and the player can answer in three ways
- Mixed, kothey and chilli momo
- Veg, chicken and buff each come steamed and in jhol, as the project owner asked. Jhol momo from earlier saved games is now chicken jhol, without vegetables
- Three drinks and three sides, prepared while the momos cook. They stand next to the plate and go to the table with the customer
- The menu board fits more lines
- The code is on GitHub and the game can be played online

### Publishing a new version

`main` holds the source. `gh-pages` holds only the finished build. Build from a commit that passed all tests, copy `dist/` over the files on `gh-pages`, keep `.nojekyll`, commit and push. GitHub shows the new version about a minute later.

### Problems found and fixed

| Problem | Cause | Fix |
|---|---|---|
| The panel hid the counter while cooking | The new buttons were as tall as the ingredient buttons | One low line of buttons |
| On a phone held sideways the answers covered the order | Both used the same place | The bubble stays above the answers |
| Nothing showed that drinks and helpers were further down in the shop | The list fitted the window exactly up to the last momo | The groups fill two columns, with a soft lower edge |
| The new browser test failed on the second plate | It read "Perfect" from the plate before, while the scale was hidden | It waits until the scale is visible |

### Test results

| Check | Result |
|---|---|
| `npm test` | 110 of 110 passed |
| Browser tests | 19 of 19 passed in one run on the final version, 5.7 minutes. In an earlier run the first full order ran out of its 90 seconds during a screenshot on a busy PC |

## 2027-01-01: Physics, fog, reflections and richer surfaces

The project owner asked for eight graphics features.

| Feature | In the game |
|---|---|
| Web physics | Own module in `src/physics/`, about 150 lines, instead of a library of two megabytes. Ingredients fly into the bowl and settle, coins bounce on counter, table and ground, and the lamps swing when traffic passes |
| Procedural geometry | Everything was already made by code: stall, houses, vehicles, momo and people |
| Skeletal rig | Customers, helpers and passers-by already had bones and skinned bodies |
| PBR materials | New normal and roughness maps for stone, asphalt, planks and steel, calculated from the existing pictures. The brick walls have normal maps. Wet stone gets darker and smoother |
| Emissive maps | Carved windows shine more after dark, and the sign now lights up too |
| Volumetric fog | Mist drifts through the street in the morning, in the evening and in rain. Sun and stall lamp light it up |
| Rain particles | Falling drops as before, now with rings where they hit the ground |
| Screen space reflections | The wet street mirrors the stall, people and traffic. In Pokhara the lake does too |

Fog and reflections share one pass in `src/scenes/ScreenEffects.js` and can be switched off in the settings. When both are off, the picture is drawn exactly as before. If the frame rate stays low at the smallest picture size, they switch themselves off until the game is opened again.

### Problems found and fixed

| Problem | Cause | Fix |
|---|---|---|
| Effects took 15 ms per picture, too much for a laptop | A detailed in-between picture with multisampling, not the effects themselves | A smaller number format, and edges smoothed in the pass: about 3 ms |
| Small letters became fuzzy | The edge smoothing was too strong | Shorter blur, mixed with the original |
| The menu would have appeared later | Bumps were calculated before it was shown | They are calculated afterwards, one per picture |
| Long names touched the price on the menu board | "Chicken steam momo" is wider than the old names | Long names are drawn narrower |

### Test results

| Check | Result |
|---|---|
| `npm test` | 117 of 117 passed |
| Browser tests | Each of the 20 passed at least once on this version, but no full run was clean: 17 of 20, then 16 of 20, with different tests running out of time. Windows had the laptop in standby during these runs, which is the likely cause. Repeat a full run on an awake PC |
| Time to draw one picture, 1280x720, Intel UHD | 6 to 8.5 ms without effects, 10 to 11 ms in rain with both |
| Frame rate in the game, 1280x720 | 60 in rain, by day and at night; 55 on a dry morning while the PC was busy |
| Opening, version before and this one in turns, five times each, median | Menu after 3.4 s before and 2.1 s now, longest freeze 1.5 s before and 1.4 s now. The PC was busy, so this only shows that it did not get slower |

## 2027-01-01: Phones, buff momo first, menu board and goals

The project owner asked for a rating, smooth play on phones, buff momo with soup and steam first, and a menu board that is sharp and complete.

### Added

- **Buff steam and buff jhol momo from the first day**, first on the board and ordered most. Old saves that had bought them get the money back.
- **Soup bowl:** jhol momo lie in a deep bowl of broth with coriander, sesame and chilli oil. Finished dishes steam.
- **Menu board** with all ten dishes, larger and sharp, locked ones with a padlock. It opens as a large menu with prices and drinks.
- **Milk coffee**, a new drink, asked for by the project owner.
- **Folding in time**, **three goals a day**, **titles** and a **bonus for perfect plates in a row**.
- **Feedback:** words that jump up, sparks, rising notes, and vibration on phones that offer it.
- **Phones:** a closer camera that follows the work, one row of buttons, larger touch areas, a screen that stays on, and a home-screen icon.
- **Less to draw:** momos, coins, filling and flames are drawn as groups (`Swarm.js`). On phones, everybody who is not at the counter is one simple mesh (`simpleBody.js`). A smaller picture is kept only when it really helps.

### Problems found and fixed

| Problem | Cause | Fix |
|---|---|---|
| The board was blurry and nearly empty | Small letters on a small board, and only bought dishes were listed | Larger board, finer texture, all dishes |
| The picture on slow phones became blurry without getting faster | The resolution was lowered although something else was slow | The change is undone when it does not help |
| The goal for perfect plates in a row could be missed unfairly | Plates from yesterday were still subtracted after the row had ended | Counts from zero after a break |
| Preparing simple people froze the picture | All the work happened in a few frames | Shared parts are calculated once, in slices |

### Test results

| Check | Result |
|---|---|
| `npm test` | 135 of 135 passed |
| Browser tests | First run 17 of 22. The other five stopped on a mistake in the test helper, and passed after it was corrected. Coffee was added after that, and the drinks and menu tests were repeated with it |
| Emulated phone, 390x844, processor four times slower, old and new version in turns, one round | Ordinary scene 14 and 47 frames per second, busy scene 21 and 28. In the busy scene the old picture had shrunk to a scale of 0.75, the new one stayed at 1.49 |
| Work per picture in the same scenes | 180 and 117 draw calls, busy 369 and 235 |
| First order after pressing Start on that phone | About 10 seconds in both versions |
| Memory | About 40 MB, not growing over two orders. Two pages at once crashed when the PC had under 600 MB free |
| Real phone | Not tested |

## 2027-01-01: Cartoon people and Basantapur

The project owner asked for one cartoon style for all people, and for a second way to play: the stall on the real Basantapur square, with breaks to walk around. Only free services may be used.

### Added

- **People:** new faces with moods, fingers, different ages, bodies, hair and clothes, and more things to do, such as eating, drinking, using a phone and paying.
- **Two ways to play** on the start screen, remembered in the settings. The street stall is unchanged.
- **Basantapur** from OpenStreetMap: `tools/map/build-map.mjs` makes a small file of outlines and lanes, and `src/scenes/basantapur/` builds houses, temples, the palace, its towers, shops and market stalls from it. It is loaded only when it is chosen.
- **Walking:** `Walker.js` and `Obstacles.js` (rules, no 3D), `Explorer.js` (owner and camera), `WalkPanel.js` (keys, mouse, thumbs).
- **Street life there:** walkers, bicycles and slow scooters follow the real lanes. No cars or buses.

### How it stays fast

All surfaces share one material with one layered texture, and houses are merged into blocks of about 46 metres, so each block in view is one draw call.

### Problems found and fixed

| Problem | Cause | Fix |
|---|---|---|
| The stall looked at a plain wall | It faced the nearest palace wall | Turned to the white hall and the temples, and the camera stands lower |
| The square was grey with mist | Mist was made for a narrow street | Thinner on the square |
| Two browser tests for loading failed | They waited for the old name of the file with the bodies | New name in the tests |

### Test results

| Check | Result |
|---|---|
| `npm test` | 147 of 147 passed |
| Browser tests | 25 of 25 passed, in groups. Two for loading failed first, see above |
| Frame rate at 1280x720 on Intel UHD graphics, both places one after the other, one round, with other programs running | Street 31, Basantapur 43 frames per second. The goal of 45 was not reached in this round |
| Real phone | Not tested |

## 2027-01-01: Phones held sideways

The project owner asked for smooth play on phones in landscape mode.

- **Layout:** facts in one row at the top, the ticket at the left, all buttons in a column at the right, answers at the bottom. The camera moves the stall into the free space (`sideColumn` in `core/device.js`, `setViewOffset` in `SceneManager.js`).
- **Full screen** when Start or Continue is pressed on a phone held sideways.

### What made it slow

| Cause | Fix |
|---|---|
| The speech bubble asked the page for its size in every frame, and the browser laid out the page again each time. This was over a third of the processor time | Measured four times a second, and the size of the picture is remembered |
| Skin and the cloth of passers-by used one material for shapes with and without a skeleton, so the program was looked up again for every part | One material for each kind |
| Hidden people and people out of sight were still moved | They rest until they are seen |

### Test results

| Check | Result |
|---|---|
| Imitated phone, 844x390, processor four times slower, before and after, one round of 5 seconds each | Street 19 and 41 frames per second, Basantapur 17 and 39, a walk 29 and 56. Longest pause between two pictures in the walk 255 and 47 ms |
| Every cooking step at 844x390 and 667x331 | No button cut off, looked at in pictures |
| `npm test` | 147 of 147 passed |
| Browser tests | All 26 passed, in two rounds. First round 20 of 26, while a recording program kept the processor at 100 percent. The other six ran out of time then, and passed when repeated on the calm computer, without any change to the game |
| Real phone | Not tested. The PC's graphics chip did the drawing, so a phone with a weak one can be slower |

## 2027-01-01: Rides, own character, two languages, open shops, always landscape

The project owner asked for vehicles and places to relax on breaks and after work, arrow buttons and landscape on phones, a choice of character and traditional dress, guests who speak Nepali or English with a voice, and shops where one asks the price before buying.

### Added

- **Rides and rest:** `data/rides.js`, `world/Rider.js`, `scenes/rides.js`, `basantapur/spots.js`, `progress/Rest.js`. Bicycle, scooter and electric scooter, four benches, and an evening out from the summary of the day.
- **Always landscape:** on a phone `main.js` opens the game in a frame (`core/turnedFrame.js`) that lies across an upright screen. The game inside needs to know nothing about it. With `?debug` the frame is left out, so that tests reach the game directly. `?debug&frame` brings it back.
- **Dress:** `data/dresses.js` says what belongs to each dress, `people/costume.js` sews it on the measured body, `people/patterns.js` draws the cloth. `data/owner.js` and `Mirror.js` are the player's choice.
- **Languages:** `data/nepali.js` has every sentence in English and Nepali letters, `ui/lines.js` puts it together, `audio/Voices.js` picks a voice of the browser.
- **Market:** `data/market.js`, `economy/Market.js` (rules, no 3D), `basantapur/keepers.js`, `ui/MarketPanel.js`, `scenes/keepsakes.js`.

### Problems found and fixed

| Problem | Cause | Fix |
|---|---|---|
| The picture sometimes never appeared after a quick change of place | Three.js kept asking for a graphics program that had been deleted | Own waiting loop in `ScreenEffects.compile` |
| A sound error when changing places | Vehicles of both places have the same numbers | Old engines are silenced first |
| Three market stalls stood in or against houses | Never noticed, because nobody could go there before | Moved, and a test checks the ground in front of and behind every stall |
| A short wrap stood out like wings on a seated man | It ended above the knee, where the cloth follows the thigh | It reaches just below the knee |
| The shopkeeper was hidden behind the player | The camera stood behind the player | A view of its own while talking |

### Test results

| Check | Result |
|---|---|
| `npm test` | 185 of 185 passed |
| Browser tests | 31 of 32 passed in the final round, in groups. "A customer who waits too long leaves" ran out of time once, and passed twice when repeated without any change. The cause is not proven: the test runs at eight times the speed and looks for a message that is visible only briefly |
| Turned picture on an imitated upright phone | Buttons, sliders and swipes follow the picture |
| Real phone, iPhone, Nepali voice | Not tested |

## 2027-01-02: Chitwan and Namche

The project owner asked for more cities. Chitwan (Rs. 12,000) and Namche (Rs. 20,000) follow Pokhara.

- **Scenery:** `scenes/cityViews.js`, with shared parts in `scenes/streetParts.js`. Each view sets its own mist, and `SIGHT` in `Game.js` says how far one can see.
- **Rules:** a new city is one line in `SHOP`, one in `CITIES`, its texts, and a view. `Business.otherCities` lists where one can travel, and every stall left behind brings its share.
- **Namche has no road:** `StreetFlow.close` keeps vehicles, and so their sounds, away.

| Problem | Cause | Fix |
|---|---|---|
| Mountains and animals could not be seen | They were hidden by houses, the sign and haze | Lower houses, an open valley, animals nearer to the road, clearer air |
| Many separate drawing jobs in Chitwan (232) | Every tree and animal had a material of its own | Shared materials, now about as many as in Pokhara |
| The travel buttons did nothing | The chosen city was not passed on | Passed on, and a browser test travels twice |

| Check | Result |
|---|---|
| `npm test` | 188 of 188 passed |
| Browser tests | 33 of 33 passed, in two groups |
| Real phone | Not tested. Both screens looked at in the size of a phone, 740 x 360 |

## 2027-01-02: Bought stalls on the start screen, and an intro

- **Start screen:** a tile with a small picture for every stall one owns (`ui/placePictures.js`). Choosing one changes the scene behind the card at once and is saved as the city to play in. On a phone held sideways all tiles stand in one row, and the card fits without scrolling down to 568 x 320.
- **Intro:** about nine seconds in three shots, `scenes/introShots.js` (times and camera, no 3D state), `SceneManager.setShot` and `ui/Intro.js`. A press, Enter, Space or Escape skips it. It is left out for people who asked their device for less movement, with `?debug`, and in the tests. `?debug&intro` brings it back.

| Problem | Cause | Fix |
|---|---|---|
| The start card was taller than a phone held sideways | Five tiles in two rows, and every button in a row of its own | One row of tiles, the two main buttons side by side |
| The intro took much longer on a busy computer | It counted at most a tenth of a second per picture | It follows the real clock |
| A press on the left half of "Take a break" did nothing on large screens | The pressed look of buttons replaced the shift that centred it, so it jumped away from the pointer | Centred with margins |
| The page crashed once during the intro in Basantapur | Not proven. A large installation was running beside it and memory was short. It passed when repeated | None |

## 2027-01-02: Sound effects instead of voices, and a joystick

- **Voices:** removed on the wish of the project owner, together with the murmur of the crowd, which also sounded like voices. `data/nepali.js` keeps the sentences in Nepali letters.
- **Sound effects:** `audio/AudioManager.js` has a sound of its own for each ingredient, the lid, boiling water that gets livelier with the heat, pouring, eating, speech bubbles, a shop door, an engine, steps and money. `audio/StreetSounds.js` adds kitchens in the neighbourhood.
- **Joystick:** `ui/WalkPanel.js`. Left: up and down to go, left and right to turn. Right: Go and Brake. The same while walking and riding, with fingers or the mouse.

## 2027-01-02: All of old Kathmandu, food, a home and temple music

- **Map:** `tools/map/build-city.mjs kathmandu <download>` writes `src/assets/kathmandu.city.gz` (300 KB). `world/cityFile.js` reads it. The detailed square keeps its own file and stays as it was.
- **City:** `scenes/basantapur/City.js` puts up blocks of 80 metres around the player, 130 metres far on phones and 190 otherwise, and takes them away again. At most one block in each picture, 5 to 16 ms on this PC. `monuments.js` has Dharahara, Swayambhu, the shikharas and Rani Pokhari.
- **Street life:** `street/CityFlow.js` leads the same people and vehicles along the real lanes, always near the player. On the square the old ways stay.
- **Food:** `data/food.js`, `eateries.js`. **Map on the screen:** `ui/MapPanel.js`. **Home:** `progress/Home.js`, `scenes/HomeRoom.js`, `ui/HomePanel.js`. The home is saved.
- **Music:** `audio/tunes.js` writes both pieces, `audio/TempleMusic.js` plays them, `data/music.js` says where.

| Problem | Cause | Fix |
|---|---|---|
| Dharahara stood twice | The map has the new tower as plain outlines | Those outlines are left out, and ours stands in their place |
| The picture jerked for 0.35 s near the temples, and the Newar tune began after more than 20 s | The browser worked on all 2,500 notes of a tune the whole time | Each bar is played into memory alone and then added. Both tunes begin within 3 s |

| Check | Result |
|---|---|
| `npm test` | 196 of 196 passed |
| Browser tests | 40 of 41 in one run. The one that failed found the late music. After the fix the 5 city tests and the 5 sound and recovery tests passed; the other 31 were not run again |
| Imitated phone, 844 x 390, processor slowed down 4 times, on the scooter | Between 24 and 36 pictures a second on the square, 28 to 50 on New Road, 32 to 60 in Asan, 22 to 60 at Swayambhu. The same build varied that much with how busy this PC was. No real phone was used |

## 2027-01-02: Pokhara from OpenStreetMap

- **Map:** `build-city.mjs pokhara <download>` writes `src/assets/pokhara.city.gz` (106 KB). Lakes made of many pieces are joined and cut at the edge of the map.
- **Any town:** `scenes/basantapur/town.js` builds a town from its map and one data file, here `data/pokhara.js`. `world/mapPlaces.js` turns places for any stall. Only one town keeps its houses in memory.
- **Water:** `world/Obstacles.js` keeps people on the shore, or on the island once they are there. The boat costs money and takes them over.
- **Breaks:** outside Kathmandu the stall keeps its own view while cooking. A break stops the day, and the real town takes its place.
- **Homes:** one in each city. Saved games keep the one in Kathmandu.

| Check | Result |
|---|---|
| `npm test` | 204 of 204 passed |
| Browser tests | 42 of 43 in one run. The one that failed found graphics messages that come when a place is left while the browser still prepares its shaders. The old place is now cleared after that. Then the 24 tests that change places or stalls passed, and the two Pokhara tests three times each; the other 17 were not run again |
| Imitated phone, 844 x 390, processor slowed down 4 times, on the scooter | Barahi Ghat 30 pictures a second, hotels 18, pagoda hill 25, Lakeside Road only 9 to 15. In the same minutes the square of Kathmandu had 10 instead of its usual 24 to 36, so this PC was busy. No real phone was used |

## 2027-01-02: Chitwan from OpenStreetMap, and faster roads

- **Map:** `build-city.mjs chitwan <download>` writes `src/assets/chitwan.city.gz` (39 KB). The rivers are so wide that the map has their shores, so they work like the lake of Pokhara. Jungle tracks are for walking only.
- **Jungle:** `data/chitwan.js` says where it grows, `City.js` plants it block by block. `scenes/animals.js` has the shapes, `basantapur/wildlife.js` lets them breathe and the deer run.
- **Speed:** the stall with its 70 parts was drawn in every town, however far away. Further than 150 metres it is hidden now.

| Check | Result |
|---|---|
| `npm test` | 209 of 209 passed |
| Browser tests | 43 of 44 in one run. The first one ran out of time while a measurement was still using the PC, and passed alone |
| Imitated phone, 844 x 390, processor slowed down 4 times, on the scooter | Lakeside Road in Pokhara 50 pictures a second instead of 9 to 15. Chitwan: river 23, street 41, in the jungle pauses of up to 3 seconds. This PC had only 0.5 GB of memory free then. Measured again with more free memory: river 43, jungle 45, street 49, longest pause in the jungle 0.1 seconds. No real phone was used |
| Long trips | After 16 jumps across Pokhara the number of shapes and the memory stay level |

## 2027-01-02: Namche from OpenStreetMap, on its real slope

- **Map:** `build-city.mjs namche <download>` writes `src/assets/namche.city.gz` (11 KB), `build-heights.mjs namche <tiles>` writes `src/assets/namche.heights.gz` (15 KB).
- **Slope:** `world/Slope.js` gives the height of every place in flat triangles of 5 metres, and makes level places for the stall, the benches and the food stalls. Zero is the height of the stall. `City.js` puts houses, trails and trees on it, and the camera looks along the slope.
- **Village:** `alpine` in the plan asks for lodges with stone walls and metal roofs, pines and dry grass. `gompas` marks monasteries. Yaks with a `trail` walk up and down together.
- **On foot:** `onFoot` in the plan hides the vehicles.

| Check | Result |
|---|---|
| `npm test` | 214 of 214 passed |
| Measured heights against the map | Museum 3,516 m (map 3,517), heritage center 3,553 m (3,563), Sagarmatha Next 3,764 m (3,775), a view point at 3,885 m is 45 metres too low |
| Browser tests | 44 of 45 in one run. The joystick test failed once: it could turn the player towards something that stands four metres away. It turns further now |
| Imitated phone, 844 x 390, processor slowed down 4 times | Bazaar 38 to 50 pictures a second, once 17 right after a build. No real phone was used |
