# Games

Card games, puzzles, word games and party games, in one web page. Play it at
[dekensoftware.github.io/Mobile_Games](https://dekensoftware.github.io/Mobile_Games/). For Game Night on a TV, open `.../Mobile_Games/tv` in the TV's browser.

## What's where

| Folder | What it is |
| --- | --- |
| `src/` | The source. **Edit here.** |
| `src/core/` | What every game shares: saving, dailies, the menu, settings, taps |
| `src/games/` | The single-player games, one file each |
| `src/net/` | Game Night: passing messages, the TV and phone screens, the game list |
| `src/party/` | The Game Night games, one file each |
| `src/css/`, `src/img/tv/`, `src/words.txt` | Styles, pictures of each game on the TV, the dictionary |
| `Mobile_Game/` | The built web copy that GitHub Pages serves. Don't edit it; `build.py` writes it |
| `pi/` | The small server for running Game Night at home on a Raspberry Pi |
| `tests/` | Automatic tests |
| `tools/` | The check for clashing names, which `build.py` runs |

## Building

Needs only Python 3.

    python3 build.py                  # the web copy, in Mobile_Game/
    python3 build.py --pi build/pi    # one self-contained index.html for the Pi

It stops, and says where, if two games clash:

* **Names.** All the JavaScript is joined into one script, so every game has a prefix for its own top-level names (`mjFree` is Mahjong's). A new game needs a line in `OWN` in `tools/names.py`. What several games share is in `src/core/shared.js`.
* **Styles.** A selector that's one class and nothing else, like `.big`, reaches into every game, so another game can't be using that class. If it's on purpose, say so in `LEND` in the same file.

## Testing

Needs Node and [Playwright](https://playwright.dev).

    python3 tests/run.py              # build, then everything, two at a time (about half an hour)
    python3 tests/run.py tables solo  # just these; a test's name is its file in tests/

`tests/page.js` is what they share: a copy of the page a test can look inside, a place to serve it from, and a phone that's past the welcome screens.

* **solo** opens and plays all the single-player games at high speed.
* **lawn** has a computer player try every level of Get Off My Lawn many times.
* **tables** plays every Game Night game with random people, watching for crashes, stuck games, lost pennies and cards shown to the wrong person.
* **online** joins two phones by code over a stand-in for Firebase.
* **family** plays Who Said It?, Two Truths and a Lie (both ways), a round of Caveman Clues bonks, and Who's in the Photo? with 16 people and two TVs, and checks that no photo is left anywhere.
* **study** reads all kinds of spreadsheets, plays Class Quiz with a teacher and 24 students, and studies alone. **import** tries the Import switch in every game that has one, and checks that nothing imported stays in the online database.
* **door** is the TV's welcome box, and **houses** plays every game on two TVs in two houses and compares the pictures. **pi** goes through the real `server.py`: joining by the QR code's address, and the Doodle Telephone reveal.
* **web** checks that the web copy works offline and that an update downloads only what changed.
* `node tests/compare.js old.html new.html` compares two builds screen by screen. Use it after restructuring.

## Adding a game

**Single player:** write `src/games/my-game.js`, end it with `addGame({...})`, and add its name to `ORDER` in `build.py`. The list of what a game can say about itself is at the top of `src/core/state.js`; `src/games/rummy.js` is a good one to copy. (It also holds 500 Rum, a second game with its own modes that sits `under` Rummy in the list.) Saves are filed under the mode keys, so never rename one.

**Embers** (the empire game) keeps its rules apart from its screen: `src/games/embers/rules.js` has every number that affects balance in `EM_DIALS`, `rivals.js` is how the computer governors think, and `node tests/embers.js x 100 '{"years":60}' e2` plays 100 games with changed numbers in a few seconds.

**Family Farm** is built the same way: `src/games/farm/rules.js` has its numbers in `AG_DIALS`, `families.js` is how the other families think, and `node tests/farm.js x 100 '{"cgrow":20}' a2 more` plays 100 games and shows how the farms grew. The county is 7 by 7; `G.w` holds the size, so games saved on the old 6 by 6 map keep it.

`node tests/deep.js page.html 20` plays every single-player game for 20 seconds each at high speed, looking for lost cards, bad scores, freezes, and saves that come back different. When a game ends with an animation, use `celebrate(...)` or `endLater(...)` (in `src/core/flow.js`) for the result, never a bare `setTimeout`, or it can land on whatever game is opened next.

**Get Off My Lawn** keeps its rules in `src/games/lawn/rules.js`: `LW_DEF` is what you can put out, `LW_FOE` is who comes, and `LW_LV` is the 20 levels. `art.js` has the drawings and `view.js` the screens and the jokes. After changing a number, `node tests/lawn.js x 40` shows how often a decent player wins each level.

**Questions, words and cards** are in files that end in `-data.js`, apart from the code. A Know It All category is all in one place in `src/games/shows/quiz-data.js`: its name, what's said about it, five clues, their answers and the wrong choices.

**The end of a game** at Game Night is the same everywhere (`src/net/kit.js`): when `T.phase` is `final` or `over`, every phone gets Play again and All games. A game's last screen only says how it came out. `T.onAgain` is for anything else it has to put away.

**Import** (`src/party/import.js`): the host can swap a game's questions, words or cards for their own, from Excel, CSV, pasted cells or a Google Sheets link. `IMP` has one entry for each kind of content: how to read it, how to check it, and its template. A game calls `netImport(T,'words')` after `netPartyKit` and reads `T.got()` when it starts. Sets are kept on the TV (or the Pi), never in the online database. The spreadsheet reader is `src/games/shows/sheet.js`; the Class Quiz template comes from `tests/template.py`.

**Class Quiz** (`src/party/study.js`): Know It All's rules and stage, with teams for players. One phone from each team is up at a time, and the host's phone runs the show.

**Games about the people in the room** (`src/party/family.js`): the questions and the cards with players' names on them are in `family-data.js`, where `{A}` and `{B}` turn into names. Classroom mode is at the end of that file: its questions and cards, the games it leaves out, and the word list. Photos stay on their owner's phone until their turn, and anything sent with `tmp:1` is taken out of the database after 25 seconds even if nobody picked it up.

**House to house** (`src/net/houses.js`): a second TV, in another house, shows the first TV's table. The first TV sends the page, its layers, the clock and any drawing as parts, and only what changed. A new TV game gets this for free if it draws with `T.paint` and `T.layer`; anything else that happens on the screen needs a `netTap([...])`, or a `T.mx` for a drawing board (see Live Sketch). While two or more TVs share a table, every phone has a 💬 button that floats a message up every TV, with a sound if they like (`netSayOpen`, `netMsgGot`).

**The game shows** (`src/games/shows`): the questions, puzzles and lists are the `-data.js` files, one to a line. `rules.js` has the first four games with no screens in it (Double Take's rules are in `pairs.js`, and its picture puzzles in `pairs-data.js`, where the top of the file shows how to write one), `screens.js` draws them three ways (a whole show on a phone, a buzzer phone, the TV), `solo.js` is playing alone, and `src/party/shows.js` is Game Night. A Know It All clue can start with a picture, such as `{flag:jp}`, `{state:MO}`, `{us:MO}`, `{land:IT}`, `{emo:🦁 👑}` or `{art:stop}`; `pics.js` draws them all, and every board gets one picture category. Holiday categories (`Name@xmas`) come up in season without being picked. In typed games the host (or you, playing alone) can count an answer as right after all. The Everybody Says points are guesses. Every Off the Charts list comes from the records it names, except the ones marked “According to Claude”, which are the longer Everybody Says questions. `tests/shows.js` plays the rules and checks the data, and `tests/showsnet.js` plays whole games on phones and a TV. Double Take ends with a race for a car (`circle` in `pairs.js`), using Price Check's cars and photos; `D.twX` on the phone or TV that runs the game is the extra seconds built up since somebody last won. When an answer is judged wrong, the host can take it back or fix it after the round: `gsUnsay` and `gsBoss` add the round up again from `G.lg`, the list of what was said.

**Mahjong for four** (Hong Kong style) is `src/party/mahjong-rules.js` (the rules, the computer players and how a hand is counted, with no screens), `src/party/mahjong.js` (the TV, the phones and the coach) and `src/games/mahjong-tutorial.js` (the tutorial, a list of chapters and steps). Playing alone uses the same table, through `src/games/cat-tables.js`. In the Games list it's under Mahjong, which is what `under` is for in `addGame`. `tests/hkmahjong.js` plays thousands of hands if you give it a bigger number, and `LV='[2,1,0,1]'` sets how good each player is.

**Mao and Meow** (`src/party/mao.js`, `meow.js`) are played on the same table. Their rules are in `mao-rules.js` and `meow-rules.js` with no screens in them. For Mao, `MAO_C` is every condition a secret rule can have, by how often it comes up, `MAO_D` is what it can make you do, and `MAO_W` says which go together. `node tests/mao.js x 200` plays 200 games (put `ALL=1` in front to see how often each rule went off), and `node tests/meow.js` does the same for Meow. `tests/cards.js` plays both through the real screens.

**Staying connected**: a phone that goes quiet keeps its place for `NET_GONE` (15 seconds; the host gets 25) before a game goes on without it, and gets it back whenever it returns. Every screen sent to a phone has a number (`vn`), phones say which one they have, and one that got lost is sent again. A phone that stops hearing from the table says "Reconnecting…" and makes a fresh connection (`netWatchdog` in `src/net/transport.js`). `tests/drops.js` pulls the plug on phones and on the table.

**Typed answers**: `dtNorm`, `dtNum` and `dtMatch` in `src/party/doodle-telephone.js` decide what counts as the same word or number, for every game. Long answers get longer clocks (`gsMore`), and nobody runs out in the middle of typing (`gsTyping`), both in `src/games/shows/rules.js`. A game that lists its judged answers in `T.rules()` and can change one with `T.rerule(id)` gets a Rulings button on the host's phone, which always asks first.

**Price Check** (`src/party/price.js`): the things and prices are in `price-data.js`, one `Name|picture|price` a line, with `PRC_WHEN` for when they were checked. Where they came from is at the top of that file: mostly Amazon by way of shopping articles, Walmart for groceries, and 2027 starting prices for cars. The photos in `src/img/price` are from Wikimedia Commons, each under its own license (mostly CC BY-SA), and `price-photos.js` credits them all. The rules, the first eleven stage games (`PRC_G`), the big wheel, the bonus round and the computers are in `price-rules.js`. One Good Putt uses Mini Golf's rolling ball and pull-back putt on its own greens (`PRC_GREEN`). Ten more, mostly about the digits of a price, are in `price-more.js`, which is the example to follow for a new one: rules in `PRC_G`, what a screen may know in `PRC_SEE`, the picture in `PRC_UI`. Playing alone goes through `src/games/cat-tables.js`.

**Mineflinger and Not Me!** (`src/party/mineflinger.js`, `not-me.js`) are built like Mahjong: the rules and the computer players are in `mineflinger-rules.js` and `not-me-rules.js` with no screens in them, and playing alone is the same table through `src/games/cat-tables.js`. `MF_BT` is what each boat is worth and `MF_T` how long things take; `NM_WORD` is every word a spin can land on. `tests/mineflinger.js` plays both alone, `tests/minesparty.js` with other people.

**Little Monster** (`src/games/pet`) lives in real time: `rules.js` works out what happened since the last look, and `node tests/pet.js` raises a few hundred monsters under different kinds of care to check the balance. The monster is `D.pet`, not a saved game. `post.js` is the trading post, which uses the mailbox of a room code Game Night never gives out (PETS), so it needs no database rules of its own. `tests/monster.js` has two phones trade.

The cat deck in `src/party/cat-cards.js` is shared by Mao and Meow. Playing them alone is `src/games/cat-tables.js`: the same game code at a table of its own, with a clock that stops while a menu is open.

**Hamster Roundup and Pipe Panic** (`src/games/arcade`) share `kit.js`: the clock, canvas, sounds and the boxes between levels. Their rules are in files of their own so `tests/arcade.js` can play them without a screen.

**Game Night:** write `src/party/my-game.js`, end it with `addPartyGame({...})` (described at the top of `src/net/kit.js`), and add it to `ORDER`. `src/party/great-minds.js` is a short example. For a card game that already exists as a single-player game, `src/party/rummy.js` shows how little is needed.
