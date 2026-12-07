# FPL Team News Tracker

A personal web page for FPL team **2612117** that shows, for every player in your squad:

- 🔴🟠🟢 **Flags**: red = injured, suspended or unavailable. Amber = doubtful (25–75% chance of playing) or poor recent form (under 180 minutes or under 10 points in the last 5 gameweeks). Green = fine.
- **Injury news** taken straight from FPL.
- **Points in each of the last 5 gameweeks.**
- **Next 3 fixtures**, coloured by difficulty: dark green is easiest, dark red is hardest. Lowercase means away.
- **Transfer ideas**: up to 3 players worth selling, each with 3 in-form, fit replacements in the same position that you can afford (their price plus your bank) and that don't break the 3-players-per-club rule.

It also shows:

- **Captain picks**: your best 3 options for the next gameweek, based on FPL's expected points, form and fixture.
- **Price watch**: price changes this gameweek, plus an estimate of who's likely to rise or fall based on this gameweek's transfers. Treat it as a guide, not a guarantee.
- **Chip planner**: for each chip you haven't used, the estimated chance it pays off in each of the next 8 gameweeks, with the best week highlighted. "Pays off" means your bench scores 15+ (Bench Boost), your captain scores 12+ (Triple Captain), or you'd score 12+ more than your own team (Free Hit). The Wildcard gets a play-or-hold verdict based on how many players need replacing. These are estimates from a simple simulation of your current squad, and double gameweeks announced later will change them.
- **Free transfers**: an estimate of your banked free transfers (next to your bank balance), rebuilt from your transfer history (FPL doesn't publish the exact number).
- **Doubles & blanks**: a warning box for upcoming double and blank gameweeks in the next 8, showing which of your players are affected. Also in the email.
- **Points race**: a chart of everyone's gap to the NLLL leader, gameweek by gameweek. Tap a gameweek for the numbers, or open "Show as table".
- **Mini-leagues**: standings for New Longton Legends (shown as NLLL), which players your rivals start that you don't, who they captain, and your differentials. Pick any manager from the **Compare with** list, or tap them in the table, to see your squads side by side: only you, both, only them. The deadline email also sums up the leader and the managers just above and below you.

- **Live gameweek scores** while matches are on: your live points (with provisional bonus, auto-subs, vice-captain cover and transfer hits), each player's points, and a live New Longton Legends table with everyone's live total, captain and players left to play.

The page refreshes itself twice a day, and about every 10 minutes while matches are on. The page also reloads itself during matches. On the **morning of each deadline** it also emails you a summary.

## One-time setup (about 2 minutes)

1. On GitHub, open this repository and go to **Settings → Pages**.
2. Under **Build and deployment → Source**, choose **GitHub Actions**.
3. Go to the **Actions** tab, click **Update FPL tracker** on the left, then **Run workflow**.
4. When it shows a green tick (about a minute), your page is live at
   **https://kinapak-ux.github.io/Claude/**. Bookmark it on your phone.

## Email setup (about 5 minutes, one time)

The email is sent from your own Gmail. It needs an **app password**: a separate password that only this tracker uses and that you can delete at any time.

1. Turn on 2-Step Verification for your Google account if it isn't on already: https://myaccount.google.com/signinoptions/twosv
2. Go to https://myaccount.google.com/apppasswords, type a name like `FPL tracker`, and click **Create**. Copy the 16-letter password it shows.
3. On GitHub, open this repository and go to **Settings → Secrets and variables → Actions → New repository secret**. Add two secrets:
   - Name `GMAIL_ADDRESS`, value: your Gmail address
   - Name `GMAIL_APP_PASSWORD`, value: the 16-letter password
4. Test it: **Actions → Update FPL tracker → Run workflow**, tick **Send the deadline email now**, then **Run workflow**. Check your inbox.

Secrets are private. They never appear on the page or in the code, even though the repository is public.

## Good to know

- **Refresh now:** Actions tab → *Update FPL tracker* → *Run workflow*.
- **Transfers show after the deadline.** FPL only makes your new squad public once the gameweek deadline passes, so transfers appear after that.
- **Selling prices are approximate.** FPL doesn't publish your exact selling price, so the budget uses current price plus bank.
- **Live score timing:** GitHub's scheduled runs can be 5–20 minutes late at busy times (Saturday afternoons especially), so live scores may lag the FPL app a little.
- **Email timing:** sent by the 6–7am (UK) run on deadline day. GitHub's scheduled runs can be up to an hour late at busy times.
- **Change which mini-leagues show:** edit `LEAGUES` in `.github/workflows/update-tracker.yml`. Separate several names with commas, or leave it empty for all private leagues.
- **Change the league's short name** (currently NLLL): edit `LEAGUE_NICKNAMES` in `.github/workflows/update-tracker.yml`.
- **Change team:** edit `TEAM_ID` in `.github/workflows/update-tracker.yml`.
- **Change the chip targets** (for example, 20+ for Bench Boost): see the settings at the top of `chips.py`.
- **Change the rules** (number of fixtures, form thresholds and so on): see the settings at the top of `build.py`.

## Card Battler (card game for the kids)

A fantasy Top Trumps game that 2 to 6 players play on their own phones. It lives in `card-battler/index.html` and is published with the tracker at
**https://kinapak-ux.github.io/Claude/card-battler/** (the old `/top-trumps/` address redirects there)

- One player taps **Host a game** and gets a 4-letter code. The other players open the same page, tap **Join a game** and type the code. The host's phone runs the game, so the host needs to keep the page open.
- You can add computer players to make up the numbers, or tap **Practise against the computer** to play alone.
- 57 cards: 22 Common, 17 Rare, 11 Epic, 6 Legendary and 1 secret Mythic (Aurelion, which turns up in about 1 game in 3). Each card has six stats: Strength, Magic, Intelligence, Wit, Courage and Fear Factor. 37 cards have special powers, such as stealing cards, halving an opponent's number, making the lowest number win, switching the stat, passing everyone's card along, or a Dragon Egg that grows and hatches.
- The deck is balanced by simulation: on average Commons win about 15% of battles, Rares 27%, Epics 39%, Legendaries 50% and the Mythic 70%.
- **Hero cards:** each player can design their own card (creature, home and 280 stat points, no power). If the host switches Hero cards on, they join the deck.
- **Packs:** every game starts with each player opening their pack.
- **Album:** cards from your packs and the battles you win are collected in **Cards & album**.
- **Card style:** Classic, Halloween or Christmas. It defaults to Halloween in October and Christmas in December.
- Game length: Quick (15 rounds), Standard (30 rounds) or Epic Quest (play until one player owns every card).
- Phones connect directly to each other using PeerJS's free connection service, so nobody needs an account. It works best when everyone is on the same Wi-Fi.

## Family games (install them like apps)

All thirteen games, plus Moth Synth, are published with the tracker and can be installed on a phone's home screen, where they open full screen with their own icon:

**Family Arcade**, the front page for all the games, is at **https://kinapak-ux.github.io/Claude/games/**. Each game has its own little looping animation; tap one and it opens with a colour-wipe. It can be installed on a phone too, and it respects the phone's *Reduce motion* setting.

| Game | Address |
|---|---|
| Card Battler | https://kinapak-ux.github.io/Claude/card-battler/ |
| Scoot City | https://kinapak-ux.github.io/Claude/scoot-city/ |
| Skirmish Chess | https://kinapak-ux.github.io/Claude/chess/ |
| Hoop Shot | https://kinapak-ux.github.io/Claude/hoop-shot/ |
| Archery | https://kinapak-ux.github.io/Claude/archery/ |
| Board School (backgammon & Go) | https://kinapak-ux.github.io/Claude/board-school/ |
| Echo Wheel | https://kinapak-ux.github.io/Claude/echo-wheel/ |
| Family Quiz Night | https://kinapak-ux.github.io/Claude/family-quiz/ |
| Battleships | https://kinapak-ux.github.io/Claude/battleships/ |
| Snap Race | https://kinapak-ux.github.io/Claude/snap-race/ |
| Times Table Blaster | https://kinapak-ux.github.io/Claude/times-tables/ |
| Capy Quest (Year 5 maths adventure) | https://kinapak-ux.github.io/Claude/capy-quest/ |
| Blow Out the Pumpkin | https://kinapak-ux.github.io/Claude/pumpkin/ |
| Tee Time '99 (golf) | https://kinapak-ux.github.io/Claude/tee-time/ |
| City Heat '99 (18+, top-down crime) | https://kinapak-ux.github.io/Claude/city-heat/ |
| Turbo Cross (3D racing) | https://kinapak-ux.github.io/Claude/turbo-cross/ |
| Pixel Gaffer '96 | https://kinapak-ux.github.io/Claude/pixel-gaffer/ |
| PIXTEXT Gaffer (teletext version) | https://kinapak-ux.github.io/Claude/pixtext/ |
| Moth Synth | https://kinapak-ux.github.io/Claude/synth/ |
| Overhead (satellite tracker) | https://kinapak-ux.github.io/Claude/satellites/ |
| Photo to 3D | https://kinapak-ux.github.io/Claude/photo-3d/ |
| Compliance Board (site compliance tracker) | https://kinapak-ux.github.io/Claude/compliance/ |

**To install:** on Android, open the game in Chrome, tap **⋮** and then **Install app** (or **Add to Home screen**). On iPhone, open it in Safari, tap **Share** and then **Add to Home Screen**.

Once a game has been opened, it also works with no signal. Opening one game doesn't disturb the saved copies of the others. Board School (Backgammon and Go) is also saved as soon as the Family Games list at https://kinapak-ux.github.io/ has been opened, even if it has never been opened itself. The exception is anything that needs other phones, such as Card Battler multiplayer.

Family Quiz Night, Battleships and Snap Race also work like Card Battler: one phone hosts and shows a 4-letter code, and the others join with it. Each also has a no-internet mode (pass-the-phone quiz, Battleships against the computer, Snap practice against computer racers). Their shared code is in `party.js` (connecting phones) and `kit.css` (the look).

Blow Out the Pumpkin: tap **Light the candle**, allow the microphone, then blow on the phone and the candle flickers and goes out. Tap to light it again. Without a microphone, hold a finger on the pumpkin to blow instead. It doesn't send scores to the leaderboard.

**Board School** teaches backgammon and Go, one short lesson at a time, with an owl explaining each step.

- **Backgammon:** 9 lessons (the board, setting up the checkers, moving, blocked points, hitting, the bar, doubles, bearing off, winning and strategy), each with a real position to play. Then a full game against the computer (easy or normal) or a friend on the same phone. While you play, legal moves glow, **Hint** shows what the owl would play, and **Undo** takes back moves until you tap **End turn**. There's no doubling cube.
- **Go:** 9 lessons (stones, liberties, capturing, escaping atari, ladders, suicide, ko, eyes, scoring). Then a full game on 9×9 or 13×13 against the computer or a friend. Stones in atari get a red ring, **Hint** shows a suggested move, and when both players pass, the owl marks stones it thinks are dead (tap a group to change it) and counts the score (area scoring, 6.5 komi).
- It works with no signal after being opened just once, including the lessons and games against the computer. Scores earned offline are sent the next time the phone is online.
- Finished lessons get a tick, saved on that phone. Games against the computer (won or lost) and the number of lessons finished go to the family leaderboard; games against a friend don't.

**Capy Quest: The Number Muddle** is a maths rogue-lite for 10 and 11 year olds, built on the Year 5 maths curriculum (England). The Muddle has jumbled the numbers in Hot Spring Valley, and Capy the capybara (with Pip the bird) sets off to put them back.

- **Battles:** each turn, pick a move and answer a question to power it. *Nibble* is an Easy question (3 damage), *Splash* is Medium (6), *Mega Bonk* is Hard (10) and *Mud Bath* is Easy and gives a shield. Right answers in a row build a streak bonus. The bubble over the enemy shows what it will do next, so a Mud Bath before a big hit is a good idea. Tap Pip for a hint (rules out two wrong answers). A wrong answer misses, and Pip shows how to work it out.
- **A run:** four realms, each with its own topics, a branching map and a boss: *Riverbank Reeds* (place value, rounding, negative numbers, Roman numerals, adding and subtracting), *Mango Jungle* (times tables, written multiplication and division, ×/÷ by 10, 100 and 1000, factors, multiples, primes, square and cube numbers), *Crystal Caves* (fractions, decimals and percentages) and *Cloud Temple* (measures, perimeter, area, volume, time, money, angles, shapes, coordinates, line graphs and timetables). About a quarter of questions recap earlier realms. On the map: battles, tough battles, mystery events (maths puzzles), shops, treasure and hot springs (heal, or train a move).
- **Charms and snacks:** 18 charms (such as Lucky Clover for a second try, or Spa Towel for healing after battles) and 5 snacks to use in battle.
- **Between runs:** every run earns stars to spend at **Capy Camp** on lasting upgrades (more hearts, more hints, starting coins, a revive) and 9 hats.
- **It adapts:** topics a child gets wrong come up more often. The **Skill Book** shows how they're doing on each of the 37 topics, and any topic can be practised on its own with no enemies.
- **Settings:** sound and music, *Gentle mode* (more hearts, softer enemies, for younger or less confident players), *Mix all topics*, and switching whole topic areas on or off.
- Run scores go to the family leaderboard. Progress, stars and the current run are saved on that phone. The artwork (Capy, 20 enemies, four realms) is drawn in code in a flat cartoon style like Kenney's packs, so there are no image files to download.

**Tee Time '99** is a casual golf game in the style of late-90s console golf: chunky pixel sprites, a 3D course and a TV-style ball tracer.

- **Two 9-hole courses:** Maple Ridge CC (parkland: tree-lined fairways, autumn maples, ponds and a creek, soft greens, light wind) and Gullwing Dunes Links (seaside: firm fairways that run, pot bunkers, golden fescue, gorse bushes, the sea down the right and much stronger wind).
- **Swinging:** the classic three-click meter. Tap **SWING** to start the backswing, tap again to set power (past 100% goes further but less straight), then tap as the marker crosses the white **SNAP** line. Early hooks left, late slices right. Keyboard: ← → aim (hold Shift for fine aim), ↑ ↓ club, Space to swing, M for the big map, C for the scorecard.
- **Aiming:** the game picks a club and aims down the fairway for you; change either with ◀ ▶ (or drag the course) and ▲ ▼. The ring on the ground shows where a full swing lands without wind. Watch the wind arrow (up = behind you) and the lie: rough, fescue and bunkers cut distance.
- **Putting:** the gold line on the meter is the hole's distance; the green's slope is shown as **Break** with an arrow. Fast putts lip out.
- **Casual** has a slower meter, a wider snap zone, a putt preview line and gimmes inside 2 ft. **Pro** is faster and you hole everything. Best rounds for each course and mode are saved on that phone. It doesn't send scores to the leaderboard.

**City Heat '99 (18+)** is a top-down crime sandbox in the style of late-90s open-city games: chunky leaning buildings, a camera that pulls back as you speed up, traffic, pedestrians and police. **It's for adults:** strong violence, blood, crime and coarse language, with an 18+ confirmation on its title screen. It isn't one for the kids.

- **Goal:** make $25,000 any way you can. Ringing **payphones** (green arrow) give jobs: *Car Boost* (steal the gold car, deliver it to the docks garage), *The Hit* (take out the man in the red jacket), *Express Dash* (6 checkpoints), *Kill Frenzy* (15 kills in 40 seconds with an Uzi), *Getaway* (lose 3 stars) and *Taxi Fare*. **$ crates** appear around the city, and some people drop cash.
- **Cars:** walk up to any car and press **CAR** (E or Enter); drivers get dragged out. Sedans, vans, taxis, sports cars and police cruisers drive differently; **SLIDE** (Space) is a handbrake. Damaged cars smoke, burn and explode, with you inside if you don't get out.
- **Weapons:** fists, pistol, Uzi, shotgun and rocket launcher from weapon crates, plus health and armour. **X** / Ctrl / ✹ fires (also out of a car's windscreen), **Q** / GUN switches. You start with a pistol.
- **Heat:** crimes earn ★ stars, up to five. At one star officers try to cuff you; from two stars they shoot. Stop next to a police car and you're **busted** (a fine). Lose all your health and you're **wasted** (hospital bill, guns gone). Lose the cops or use the pink **paint shop** ($300) to wipe your stars.
- **Rampage mode** (second button on the title screen): you start with every gun, armour and a sports car, and have 2 minutes to cause as much damage as you can. Wrecked cars (police ones score double), kills and smashed-up cars score points; keep the chaos going for a combo of up to x5, and every wreck adds 3 seconds. Getting wasted or busted ends the run. Your best rampage score is kept on that phone.
- **On a phone:** the **joypad** bottom-left moves you whichever way you push it, so there's no turning on the spot first. In a car, push it the way you want to go and the car steers round and drives; if you're stuck nose-first against a wall it backs off by itself. ◼ brakes and reverses.
- **Graphics:** the streets, buildings, trees and lamps use Kenney's *Tiny City* tiles (`city-heat/tiny-city.png`), and the people are Kenney's *Mini Characters* 3D models rendered into 8-direction walking sprites (`city-heat/people.png`). Both packs are CC0 (free for any use), from kenney.nl. Cars and effects are still drawn by the game.
- Keys: on foot the arrows / WASD run in that direction; in a car ↑ gas, ↓ brake / reverse, ← → steer. Space slide, E car, X fire, Q weapon, H horn, P pause, M sound. Best stash, fastest $25k and best rampage are saved on that phone. It doesn't send scores to the leaderboard.

**Turbo Cross** is a 3D racing game with three modes: tarmac circuits, off-road cross tracks, and Pile-Up crash junctions.

- **Track Racing:** *Harbour Island GP* (flat and fast, by the sea, with grandstands, pits, kerbs and tyre walls) and *Hillside Ring* (climbs, dips and crests).
- **Off-Road Cross:** *Dust Bowl* (desert, big kicker jumps, a table-top and whoops) and *Pine Ridge Cross* (forest hills, mud pits and jumps). Dirt is looser than tarmac, mud slows everyone down, and rocks, logs and cacti beside the track are solid.
- **Pile-Up (crash mode):** each scenario is a run-up road into a busy junction. Smash into the traffic: every vehicle you wreck scores its value (a sedan $1,500 up to a fire engine $7,500), times the **chain**. Each new wreck within 3 seconds of the last raises the chain by one (×2, ×3… up to ×10); 3 seconds with no new wreck resets it. Wrecked cars tumble, crumple, smoke and catch fire, and traffic close to the junction keeps ploughing into them. Steer your wreck with ←/→ to hit more (aftertouch). Once 4 vehicles are wrecked, **BLAST** (Space, or the 💥 button) blows your car up and throws everything nearby. A gold **×2** token on the run-up doubles your final total, and green **$** tokens add $2,500. Scenarios: *Downtown Crossroads* (traffic lights), *Highway T-Bone* (six lanes of trucks), *Ramp Rampage* (jump into the junction) and *Gridlock Avenue* (long queues, three lanes each way). Bronze, silver and gold targets, and your best score for each junction is saved on the phone.
- **Cars:** 9 to pick from, each with its own top speed, acceleration, grip and off-road rating. Race cars are fastest on tarmac; SUVs and the *Mud Bull* pickup are quickest on dirt and mud. Most can be repainted.
- **2 players, split screen:** set *Players* to 2 for Track or Off-Road races. The screen splits side by side (or top and bottom on a tall screen), each player picks their own car and colour, and both race the computer rivals (or each other, with Rivals set to None). P1 drives with W A S D (Left Shift drift, R back on track), P2 with the arrow keys (Right Shift drift, Enter back on track); gamepad 1 drives P1 and gamepad 2 drives P2. On a tablet or phone held sideways, each player gets their own ◀ ▶ BRK GAS buttons. The race ends when both have finished (or 40 seconds after the first one does). Pile-Up is 1 player only.
- **Barriers:** hitting a wall costs speed (more for a head-on hit than a glancing one), and steering away turns the car off the wall even when it's going slowly.
- **Race settings:** 2, 3 or 5 laps; 0, 3 or 5 computer rivals (0 is a time trial); Easy, Normal or Hard. Rivals get a little faster when you're well ahead, and a little slower when you're well behind, so races stay close.
- **Controls:** ↑/W gas, ↓/S brake and reverse, ←/→ steer, Space handbrake (for drifting), C changes camera (chase, far chase, bumper), R puts you back on the track, P pauses, M sound. On a phone: ◀ ▶ bottom-left, GAS / BRAKE / DRIFT bottom-right. Or set **Steering → Slide finger** in the menu: put a finger down anywhere on the left side of the screen and slide it left or right to steer (further = sharper). Gamepads work too (left stick, triggers, A gas, B handbrake, Y camera, Start pause).
- Best lap and best race times are saved on that phone. It works with no signal after being opened once. It doesn't send scores to the leaderboard.
- **3D models:** Kenney's *Car Kit*, *Racing Kit* and *Nature Kit* (all CC0, free for any use, from kenney.nl), in `turbo-cross/models/`. The 3D engine is three.js, stored in `turbo-cross/lib/`. The terrain, road, sounds and dust are made by the game. Details in `turbo-cross/CREDITS.txt`.

Moth Synth is a synthesizer with a loop recorder and a drum machine.

- **Playing:** tap the keys on screen (slide your finger for a glissando; tap lower on a key to play louder), or on a computer use A to ; for the white notes, W E T Y U O P for the black ones, and Z / X to change octave. Switch the bottom bar to **Drum pads** to play 8 drums (or press 1 to 8). **Chord** (in Voice) plays a whole major, minor, 7th or power chord from one key.
- **Looper:** press **Record** (or R). You get a bar of clicks, then it records 1, 2 or 4 bars of whatever you play (keys, pads and the drum machine) and loops it. Press Record again to stack up to 6 layers on top. Each layer keeps its own sound, so change patch between layers. Mute, delete or undo layers, and **Save loop as WAV** to keep it (on a phone it opens the share menu). Space starts and stops. Tempo and loop length are locked while there are layers; clear them to change.
- **Drum machine:** a 16-step grid for kick, snare, clap, hi-hat, open hat, tom, cowbell and zap, with 7 ready-made beats, swing and volume. It plays while the looper is playing.
- **Touch pad:** drag around it to sweep the filter left to right and the resonance, wah, echo or drive up and down.
- **Sound:** two oscillators plus noise, filter with its own envelope, volume envelope, LFO for vibrato and wah, drive, echo and reverb, Poly/Mono with glide, an arpeggiator that locks to the beat (turn on **Latch** to keep it going), 9 patches and **Surprise me**. Turn knobs by dragging up and down; double-click to reset.
- Your sound, beat and settings are remembered on that device; recorded loops are not, so save the WAV if you want to keep one. A USB MIDI keyboard works in Chrome on a computer (**Connect MIDI**). On iPhone, if there's no sound, check the silent switch.

**Overhead** is a live tracker for the satellites passing over where you live.

- **Set your place** the first time you open it: use the phone's location, search for a town or postcode, tap the map, or type coordinates. It's only saved on that phone.
- **Map:** every satellite in the chosen group, moving live. Blue ones are above your horizon right now, green ones might be visible to the naked eye (lit by the Sun while your sky is dark), grey ones are elsewhere. The shaded part of the map is night, and the dashed ring around you shows how far away a satellite at ISS height can be and still be above your horizon. Tap a satellite to see its route (dotted behind, solid ahead, with +10m, +20m marks), the area of Earth that can see it, and a line to you if it's up.
- **Satellite details:** height, speed, distance from you, where it is in your sky (degrees up and which way to look), whether it's in sunlight, and the journey: roughly how far it has travelled since launch (ticking up live), how many times it has gone round the Earth, how far it has gone while you've been watching, and how much of your sky this pass covers. Plus its orbit and the next 6 passes over you, with ✦ marking the ones you might see.
- **Sky dome:** a radar-style map of your whole sky, with straight up in the middle and the horizon at the edge, showing the selected satellite's path across it.
- **Camera:** point your phone at the sky and it draws the satellites where they really are, with an arrow showing which way to turn for the selected one. **Show through the ground** also shows those below the horizon. The Sun is drawn too: if it doesn't line up with the real Sun, use ⟲ ⟳ to correct the compass. On a computer it's a virtual sky you drag around.
- **Lists:** *Above you now* (sorted by height in the sky or by distance, with a name search) and *Coming over in the next 30 min*.
- **Groups:** highlights (space stations, the brightest, and new launches), Starlink, OneWeb, GPS, Galileo, weather, Earth-watching, science, amateur radio, geostationary, or everything (over 10,000, slow on older phones).
- Orbit data comes from CelesTrak. The site downloads a fresh copy every time it rebuilds (twice a day), and the page downloads straight from CelesTrak if that copy is more than a day old. Positions are accurate to a few kilometres.

Online chess works like Card Battler: one player taps **Online** and then **Start a new game**, and the other types in the 5-character code. If either phone drops out, the game pauses until it reconnects. Whoever started the game can reopen it from **Online** and then **Resume**.

The shared high-score boards in Scoot City and Echo Wheel only work in the claude.ai versions. These copies keep scores on each phone instead.

Each game folder holds the page (`index.html`), the app details (`manifest.webmanifest`), the icons, and `sw.js`, which keeps a copy of the game on the phone for offline play.

Pixel Gaffer '96 is a 90s-style football management game with pixel graphics. Pick one of 48 made-up UK clubs across four divisions (Division Three is the easiest place to start) and press **PLAY ▶** each week. Your assistant picks the team until you change it.

- **Matches** play out on a top-down pixel pitch with a camera that follows the ball and teletext-style commentary. You can also take a quick result. At half time you give a team talk, and you can pause to make subs or change formation and style.
- **Mini-games:** when your team gets a penalty or a free kick, you take it yourself: tap to aim, tap for power (and for curl on free kicks). When the other team gets a penalty, you tap where your keeper dives. Cup ties that end level go to a shoot-out you play. You can switch this off in **CLUB → Settings**.
- **More cups as you climb:** everyone plays the Old Tin Cup. Division Two and Three clubs also play the Pixel Vase, Division One the Floodlit Cup, and the Premier Division goes into Europe: last season's top four in the Euro Champions Cup and the rest in the Euro Fairs Trophy, against 16 made-up European clubs. These are played on five midweek nights, so a season is now 33 weeks.
- **Transfer deadline day** (31 August and late January): a ticking clock to midnight, a breaking-news ticker of other clubs' deals, and five quick-fire offers with a countdown each: panic bids for your players, cut-price bargains, free loans, unhappy players wanting out and late free agents.
- **Quick-fire scenarios** (24 for each division) pop up before about one game in three: a broken tea urn or a stray dog in Division Three, up to takeover bids and Hollywood film crews in the Premier. Your answer can change the fans' mood (which affects crowds), squad morale, a player, the board or the bank balance. Some answers are a gamble.
- **The depth:** six playing styles that beat each other like rock-paper-scissors (the scout report before each game tells you which to pick), training focus and intensity, a weekly drill (keepy-uppy or free-kick practice) for a training bonus, young players who grow, transfers where you haggle with chairmen, bids for your players, contracts, ticket prices, the board's target, the Old Tin Cup, promotion and relegation, youth intakes and job offers.
- **Getting around:** five tabs along the bottom (the transfer market is inside Squad, the inbox is on Home). Swipe left and right to move between them, and the phone's back button steps back through the game. A short guided tour runs at the start of a new career (replay it from CLUB › Settings).
- **More depth:** scout players before you bid (other clubs' players show a rough rating like 55-65 until you do), compare a target with your own best player in that position, and loan youngsters out or borrow players for the season.
- **Extras:** goal celebrations, a "Watch the goals" replay after each match, a trophy-lift scene when you win something, chiptune music on the title and season screens, a season calendar with how hard each game looks, a Stats section (top scorers, assists, ratings, star men, clean sheets, discipline, form, home and away tables, best attack and defence, and your own squad's season), three save slots with backup files (CLUB › Settings › Back up this career), and 25 achievements that also go to the family leaderboard.
- **Arcade** (from the title screen) has keepy-uppy, a ten-kick free-kick challenge and a penalty shoot-out on their own.
- The career saves on the phone after every week. Manager points (sent at the end of each season), keepy-uppy and free-kick scores go to the family leaderboard.

**PIXTEXT Gaffer** is the same game as an old teletext service. Every screen is a numbered page (100 is the index, 110 match day, 200 squad, 301 to 304 the tables, 400 transfers and so on). Type the number on the on-screen remote, or tap any page number you see. The four coloured buttons do what the coloured words at the bottom of the page say, and **red** nearly always carries on to the next game. Matches are text commentary with a half-time team talk and subs. It has the league and the Old Tin Cup only (no midweek cups or Europe), and leaves out the pixel graphics, mini-games, music, deadline day, the stadium, loans, scouting and achievements. Its career is saved separately from Pixel Gaffer's and doesn't send scores to the leaderboard.

## Black Tag Trainer (Taekwon-Do grading)

A phone app for training from **red belt (2nd kup) to red with black tag (1st kup)**, at
**https://kinapak-ux.github.io/Claude/taekwondo/**. Install it like the games (Share → Add to Home Screen). Everything is saved on the phone.

- **Moves:** a card for every technique at this grade (twin knife-hand block, flying side kick, 360° jump, back piercing kick and more) with key points, common mistakes, the stance, a drill, a rep counter, your own notes and a 1–5 confidence rating.
- **Pattern:** Choong-Moo, step by step, with spoken auto-play at your chosen speed. Only the opening moves are filled in: type the rest from your club's syllabus and tick **Checked** once your instructor has confirmed each one. Also rates your earlier patterns and picks one at random for revision.
- **Videos:** on any move card, or on the Pattern tab for any pattern, tap **Record** to film yourself, or pick a clip from your gallery. Watch it back at ¼ or ½ speed, step a frame at a time, or mirror it. Mark a clip as an **Instructor demo** and use **Compare** to play it side by side with your own attempt, or compare your first clip with your latest. Videos are kept only on that phone. They aren't uploaded, and they aren't included in the backup.
- **Drill:** calls out techniques (in English or Korean) on a timer, with sets and rest. Moves you've rated lower come up more often.
- **Theory:** multiple-choice quiz and flashcards (pattern meanings, belt meanings, tenets, Korean terms).
- **Today:** countdown to your grading date, readiness score, today's three weakest moves, a grading checklist and a practice calendar.

It's written for an ITF-style syllabus. Clubs differ, so check the moves and theory against your own instructor's list.

## Family leaderboard

Every game except Blow Out the Pumpkin sends its results to one shared leaderboard at
**https://kinapak-ux.github.io/Claude/leaderboard/**. It shows each game's best scores, plus an overall Family Champion (5, 3, 2 and 1 points for the top four on each game's board).

- The scores are kept in a Google Sheet in your own Google Drive, through a small Google Apps Script (`leaderboard/apps-script.txt`). The leaderboard page shows the setup steps until it's connected. Once deployed, its web app address goes into `ENDPOINT` in `scores.js`.
- Each phone keeps its results until they've been sent, so nothing is lost while it's offline or before the sheet is connected.
- Names come from the game (Card Battler, Hoop Shot) or are asked for once per phone. Each phone's name can be changed on the leaderboard page.
- The newer games (Family Quiz, Battleships, Snap Race, Times Table Blaster, Pixel Gaffer, Archery, Board School) need version 2 of the script. To update it, paste the new `leaderboard/apps-script.txt` into the Apps Script editor, then **Deploy → Manage deployments → ✏️ → Version: New version → Deploy**. The address stays the same. Until then, those games' scores wait on the phones.
- To fix or remove a score, edit or delete its row in the sheet's **Scores** tab.
- The web app address is in this public repository, so anyone who found it could read or add scores. First names or nicknames are best.

## Photo to 3D

Turns a photo into a 3D model: **https://kinapak-ux.github.io/Claude/photo-3d/**

- **Choose a photo** (or take one, drag one in, or paste one). An AI model, Depth Anything V2, works out how far away each part of the photo is, and the page builds a 3D model from that. It runs on your own phone or computer; the photo is never uploaded. The first time, it downloads the model once (about 25 MB). After that it's saved in the browser.
- **Shapes:** *Relief* (the photo pushed out into 3D), *Solid block* (a closed block with a flat back and sides, ready to 3D print) and *Points* (a cloud of coloured dots).
- **Sliders:** how deep, remove the background (the far-away parts), cut the stretched “curtains” between a subject and what's behind it, smoothing, and detail. **Flip depth** fixes a model that comes out inside-out.
- **Save:** GLB (with colours: opens in Blender, Windows 3D Viewer and most AR viewers), STL (for 3D printing, with the size in mm you choose), OBJ (shape plus a material and a JPG of the photo; keep the three files together), PLY (coloured), a picture of the view, or the depth map as a PNG.
- One photo only shows one side of things, so you get a raised relief of what the camera saw, not the back of the object.
- If the AI can't run (an old browser, or no internet the first time), the page uses a **Quick guess** instead: a rough shape from brightness and position. You can also pick Quick guess yourself.

## Claude plugins

This repository is also a Claude Code plugin marketplace.

- **Retro Amp** (`plugins/retro-amp`): a late-90s MP3 player skin for Claude's desktop and mobile apps. Install with `/plugin install retro-amp --marketplace kinapak-ux/Claude`. See [its README](plugins/retro-amp/README.md).
