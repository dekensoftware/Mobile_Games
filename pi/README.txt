Games server for the Raspberry Pi  (server version 2)
=====================================================

This folder holds everything:
  index.html  - all the games. To update the games, just replace this file.
                No restart needed; reload the TV and phones.
  words.txt   - the word list for the word games
  server.py   - serves the games and passes messages between the TV and phones.
                It doesn't know anything about any particular game, so it
                shouldn't need changing when games change.
  setup.sh    - run once to make the server start every time the Pi boots
  data/       - made by the server: things the games save (voted word matches,
                the TV's table so it can pick back up after a reload) and the
                phones' drawings (cleared out after 14 days). Safe to delete.

Phones:  http://<Pi address>:8090   then tap "TV table ... Join" (or scan the code on the TV to go straight in)
TV:      http://<Pi address>:8090/tv

After replacing server.py:      sudo systemctl restart games
If the server stops working:   sudo systemctl restart games
To see what it's doing:        journalctl -u games -f      (Ctrl+C to stop watching)
