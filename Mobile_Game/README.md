# Mobile_Game

A phone-friendly collection of games in one web page: Solitaire (Draw 1 and Draw 3), FreeCell (the original numbered deals 1–32000), Spider (1, 2 and 4 suits), Minesweeper, Nonograms, Word wheel, Hearts, and Dominoes (Draw, All Fives, and partners versions), plus daily games everyone gets the same on the same day, a daily playlist, and results you can text.

## Play it

Open the GitHub Pages link on a phone. To keep it like an app (and keep your progress safe from iOS clearing website data), tap **Share → Add to Home Screen** in Safari.

Progress is saved on each device. Use **Settings → Back up progress** to copy it, and **Restore from a backup** to bring it back on a new phone.

## Files

| File | What it is |
| --- | --- |
| `index.html` | The whole game |
| `words.txt` | Word wheel dictionary (`+`, `*`, `^` mark answer words by how common they are) |
| `sw.js` | Offline support and update notices |
| `manifest.webmanifest`, `icon-*.png`, `apple-touch-icon.png` | Home Screen app name and icons |

## Publishing an update

1. Replace `index.html` (and `words.txt` if it changed).
2. In `sw.js`, change `VERSION` to something new, for example the date.
3. Commit. GitHub Pages republishes in a minute or two, and phones offer **New version available · tap to update** the next time the game is opened.

Keep the repository name and Pages address the same, since each phone's saved progress is tied to the address.
