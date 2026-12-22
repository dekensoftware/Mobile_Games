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

## Building

Needs only Python 3.

    python3 build.py                  # the web copy, in Mobile_Game/
    python3 build.py --pi build/pi    # one self-contained index.html for the Pi

## Testing

Needs Node and [Playwright](https://playwright.dev).

    python3 tests/run.py              # build, then everything (about seven minutes)
    python3 tests/run.py tables       # just one: solo, tables, online or web

* **solo** opens and plays all the single-player games at high speed.
* **tables** plays every Game Night game with random people, watching for crashes, stuck games, lost pennies and cards shown to the wrong person.
* **online** joins two phones by code over a stand-in for Firebase.
* **web** checks that the web copy works offline and that an update downloads only what changed.
* `node tests/compare.js old.html new.html` compares two builds screen by screen. Use it after restructuring.

## Adding a game

**Single player:** write `src/games/my-game.js`, end it with `addGame({...})`, and add its name to `ORDER` in `build.py`. The list of what a game can say about itself is at the top of `src/core/state.js`; `src/games/rummy.js` is a good one to copy. Saves are filed under the mode keys, so never rename one.

**Game Night:** write `src/party/my-game.js`, end it with `addPartyGame({...})` (described at the top of `src/net/kit.js`), and add it to `ORDER`. `src/party/great-minds.js` is a short example. For a card game that already exists as a single-player game, `src/party/rummy.js` shows how little is needed.
