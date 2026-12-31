#!/usr/bin/env python3
"""Put the game together from the files in src/.

    python3 build.py              the web copy, in Mobile_Game/ (what GitHub Pages serves)
    python3 build.py --pi FOLDER  one self-contained index.html (plus words.txt) for the Raspberry Pi

Nothing to install: it only joins files. ORDER below is the order they are joined in, which is also the
order games appear in the lists. To add a game: write src/games/my-game.js (or src/party/my-game.js) and add its name.
"""
import base64, datetime, hashlib, json, os, re, shutil, sys

HERE = os.path.dirname(os.path.abspath(__file__))
SRC = os.path.join(HERE, 'src')
WEB = os.path.join(HERE, 'Mobile_Game')
ORDER = {
    'css': '''app games/flush-rush-solo games/embers games/farm games/sudoku games/cryptogram games/go-figure games/mahjong games/trumps games/lawn games/arcade games/pet games/shows games/cat-tables table party/dominoes party/party party/kaboom party/overlays party/family party/menu party/caveman
              party/fill-the-blank party/critter-pass party/tripoli party/flush-rush party/phones-only party/arcade party/mao party/meow party/cat-cards party/mahjong party/mineflinger party/not-me party/price'''.split(),
    'js': '''core/state core/shared core/screen core/flow core/save core/input
             games/solitaire/deals games/solitaire/rules games/solitaire/hints
             games/klondike games/freecell games/spider games/tripeaks
             games/minesweeper games/nonogram games/sudoku games/sayings-data games/cryptogram games/go-figure games/word-guess games/flush-rush games/word-wheel games/mahjong
             games/hearts games/spades games/oh-hell games/bullshit games/rummy games/canasta games/sergeant-major games/trump-table games/euchre games/pitch games/gin games/poker games/tripoli games/dominoes games/cat-tables games/mahjong-tutorial
             games/embers/rules games/embers/rivals games/embers/art games/embers/view games/embers/tutorial games/embers/lab
             games/farm/rules games/farm/families games/farm/art games/farm/view games/farm/lab
             games/lawn/rules games/lawn/art games/lawn/view
             games/arcade/kit games/arcade/hamster-rules games/arcade/hamster games/arcade/pipe-rules games/arcade/pipe games/arcade/golf-rules games/arcade/golf games/arcade/bowl-rules games/arcade/bowl games/arcade/space-rules games/arcade/space
             games/pet/rules games/pet/art games/pet/post games/pet/view
             games/shows/quiz-data games/shows/pics-data games/shows/pics games/shows/wheel-data games/shows/survey-data games/shows/charts-data games/shows/template-data games/shows/pairs-data games/shows/rules games/shows/pairs games/shows/sheet games/shows/screens games/shows/sound games/shows/fx games/shows/solo
             core/celebrate core/dailies core/daily-share core/app core/picker core/install core/help core/welcome core/boot
             net/qr net/transport net/kit net/houses net/phone net/phones-only
             party/arcade party/golf party/bowl party/space party/dominoes party/doodle-telephone-data party/doodle-telephone party/great-minds-data party/great-minds party/import party/shows party/study party/most-likely-data party/most-likely party/live-sketch party/picture-reveal-data party/picture-reveal party/kaboom
             party/caveman-data party/caveman party/fill-the-blank-data party/fill-the-blank party/family-data party/family party/whose-lie party/critter-pass party/tripoli party/flush-rush
             party/trick-games party/bullshit party/card-table party/rummy party/canasta party/sergeant-major party/euchre party/pitch party/gin party/tripoli-phones party/poker party/cat-cards party/mao-rules party/mao party/meow-rules party/meow party/mahjong-rules party/mahjong party/mineflinger-rules party/mineflinger party/not-me-rules party/not-me party/price-data party/price-photos party/price-rules party/price party/price-more party/pictures
             net/menu net/page'''.split(),
}
WEB_HEAD = '''<title>Games</title>
<link rel="manifest" href="manifest.webmanifest">
<meta name="theme-color" content="#0b4a2c">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">
<meta name="apple-mobile-web-app-title" content="Games">
<link rel="apple-touch-icon" href="apple-touch-icon.png">
<link rel="icon" type="image/png" href="icon-192.png">
<meta property="og:title" content="Games">
<meta property="og:description" content="Cards, puzzles, words, and party games for the TV. New dailies every day.">
<meta property="og:image" content="https://dekensoftware.github.io/Mobile_Games/Mobile_Game/thumb.png">
<meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<script data-goatcounter="https://dekensoftware.goatcounter.com/count" async src="//gc.zgo.at/count.js"></script>
'''


def read(path, mode='r'):
    with open(path, mode, **({} if 'b' in mode else {'encoding': 'utf-8'})) as f:
        return f.read()


def write(path, text):
    os.makedirs(os.path.dirname(path), exist_ok=True)
    with open(path, 'w', encoding='utf-8', newline='\n') as f:
        f.write(text)


def digest(data):
    return hashlib.sha256(data).hexdigest()[:10]


def pictures(which='tv'):
    # tv: the games on the TV's menu. price: the things in Price Check
    d = os.path.join(SRC, 'img', which)
    return {f[:-4]: read(os.path.join(d, f), 'rb') for f in sorted(os.listdir(d)) if f.endswith('.jpg')}


def check():
    """Stop before two games can trip over each other's names (tools/names.py says how they're given out)."""
    sys.path.insert(0, os.path.join(HERE, 'tools'))
    import names
    js = lambda n: read(os.path.join(SRC, n + '.js'))
    # the whole script sits in one { }, which opens in the first file and closes in the last
    bad, _ = names.check(ORDER, lambda n: js(n).replace('{\n', '', 1) if n == ORDER['js'][0] else js(n))
    bad += names.check_css(ORDER, lambda n: read(os.path.join(SRC, 'css', n + '.css')), js)
    if bad:
        sys.exit('Names that clash, so nothing was built:\n  ' + '\n  '.join(bad))


def page(shots, price, earlier=''):
    used = {os.path.normpath(os.path.join(SRC, ('css/' if k == 'css' else '') + n + '.' + k)) for k in ORDER for n in ORDER[k]}
    have = {os.path.join(d, f) for d, _, fs in os.walk(SRC) for f in fs if f.endswith(('.js', '.css'))}
    if have - used:
        sys.exit('Not in ORDER, so they would be left out: ' + ', '.join(sorted(os.path.relpath(x, SRC) for x in have - used)))
    check()
    css = ''.join(read(os.path.join(SRC, 'css', n + '.css')) for n in ORDER['css'])
    js = ''.join(read(os.path.join(SRC, n + '.js')) for n in ORDER['js'])
    js = js.replace('@@SHOTS@@', json.dumps(shots, separators=(',', ':'))).replace('@@PRCPICS@@', json.dumps(price, separators=(',', ':'))).replace('@@EARLIER@@', earlier)
    return read(os.path.join(SRC, 'page.html')).replace('@@CSS@@', css).replace('@@JS@@', js)


def web():
    # pictures and the word list carry their fingerprint, so an update only downloads the ones that changed
    assets, shots, price = {}, {}, {}
    for which, urls in ('tv', shots), ('price', price):
        out = os.path.join(WEB, 'img', which)
        shutil.rmtree(out, ignore_errors=True)
        os.makedirs(out)
        for name, data in pictures(which).items():
            with open(os.path.join(out, name + '.jpg'), 'wb') as f:
                f.write(data)
            assets[f'img/{which}/{name}.jpg'] = digest(data)
            urls[name] = f'img/{which}/{name}.jpg'
    shutil.copy(os.path.join(SRC, 'words.txt'), os.path.join(WEB, 'words.txt'))
    assets['words.txt'] = digest(read(os.path.join(SRC, 'words.txt'), 'rb'))
    html = page(shots, price)
    assert html.count('<title>Solitaire</title>') == 1
    html = html.replace('<title>Solitaire</title>', WEB_HEAD, 1)
    write(os.path.join(WEB, 'index.html'), html)
    version = 'games-' + datetime.datetime.now().strftime('%Y%m%d-%H%M%S')
    sw = read(os.path.join(SRC, 'sw.js.txt')).replace('@@VERSION@@', version).replace('@@ASSETS@@', json.dumps(assets, indent=2))
    write(os.path.join(WEB, 'sw.js'), sw)
    print(f'web copy: {len(html.encode()) / 1e6:.2f} MB page, {len(assets)} separate files, version {version}')


def pi(folder):
    # src/private is never committed; it can hold FreeCell deals finished in another app
    mine = os.path.join(SRC, 'private', 'earlier-freecell.txt')
    earlier = read(mine).strip() if os.path.exists(mine) else ''
    assert re.fullmatch(r'[\d, -]*', earlier)
    shots, price = ({k: 'data:image/jpeg;base64,' + base64.b64encode(v).decode() for k, v in pictures(w).items()} for w in ('tv', 'price'))
    html = page(shots, price, earlier)
    write(os.path.join(folder, 'index.html'), html)
    shutil.copy(os.path.join(SRC, 'words.txt'), os.path.join(folder, 'words.txt'))
    print(f'Pi copy: {len(html.encode()) / 1e6:.2f} MB, one file, in {folder}')


if __name__ == '__main__':
    if '--pi' in sys.argv:
        pi(os.path.abspath(sys.argv[sys.argv.index('--pi') + 1]))
    else:
        web()
