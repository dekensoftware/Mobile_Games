"""Who may use which name. All the game's JavaScript is joined into one script, so two files can't both have a name at the top level, and a stylesheet's class
applies to every game. build.py runs this check first and stops if something clashes. Names inside a function don't matter.

Every game has a prefix of its own (mjFree and MJ_ART are Mahjong's). A new file under games/ or party/ needs a line in OWN: file or folder, then its prefixes.
Shared code (core/ and net/) may use any name, as long as nobody else has it. Party files can also have net... names,
which is how a game lends something to the rest of Game Night, and isHH() is a fine name for asking which game is on.
"""
import os, re

OWN = {
    'games/tripeaks': 'tp', 'games/minesweeper': 'ms', 'games/nonogram': 'ng', 'games/sudoku': 'sd', 'games/sayings-data': 'cg', 'games/cryptogram': 'cg', 'games/go-figure': 'fg', 'games/word-guess': 'wg',
    'games/flush-rush': 'fr', 'party/flush-rush': 'fr', 'games/word-wheel': 'ww', 'games/mahjong': 'mj', 'games/hearts': 'hh', 'games/spades': 'spade', 'games/oh-hell': 'oh',
    'games/bullshit': 'bs', 'games/rummy': 'ru', 'games/canasta': 'ca', 'games/sergeant-major': 'sm', 'party/sergeant-major': 'sm', 'games/trump-table': 'tb', 'games/euchre': 'eu',
    'games/pitch': 'pn', 'games/gin': 'gi', 'games/poker': 'pk', 'games/tripoli': 'tr', 'party/tripoli': 'tr', 'games/dominoes': 'dom', 'party/dominoes': 'dom', 'games/cat-tables': 'ct mao meow mf nm prc',
    'games/embers/': 'em', 'games/farm/': 'ag', 'games/lawn/': 'lw', 'games/pet/': 'pt pet',
    'games/arcade/kit': 'ac', 'games/arcade/hamster-rules': 'hr', 'games/arcade/hamster': 'hr', 'games/arcade/pipe-rules': 'pp', 'games/arcade/pipe': 'pp',
    'games/arcade/golf-rules': 'gf', 'games/arcade/golf': 'gf', 'party/golf': 'gf', 'games/arcade/bowl-rules': 'bw', 'games/arcade/bowl': 'bw', 'party/bowl': 'bw',
    'games/arcade/space-rules': 'sp', 'games/arcade/space': 'sp', 'party/space': 'sp', 'party/arcade': 'ar',
    'games/shows/sheet': 'ka sheet', 'games/shows/': 'gs ka kp ll es oc tw', 'party/shows': 'gs', 'party/study': 'std', 'party/import': 'imp', 'party/doodle-telephone-data': 'dt', 'party/doodle-telephone': 'dt', 'party/great-minds-data': 'gm_', 'party/great-minds': 'gm_', 'party/most-likely-data': 'ml', 'party/most-likely': 'ml',
    'party/live-sketch': 'sk lsk', 'party/picture-reveal-data': 'peek', 'party/picture-reveal': 'peek', 'party/kaboom': 'kb', 'party/caveman-data': 'cv', 'party/caveman': 'cv', 'party/fill-the-blank-data': 'fb', 'party/fill-the-blank': 'fb', 'party/family-data': 'fam class', 'party/family': 'fam',
    'party/critter-pass': 'cp', 'party/cat-cards': 'cat', 'party/mao-rules': 'mao', 'party/mao': 'mao', 'party/mahjong-rules': 'hk', 'party/mahjong': 'hk', 'games/mahjong-tutorial': 'hk', 'party/meow-rules': 'meow', 'party/meow': 'meow', 'party/mineflinger-rules': 'mf', 'party/mineflinger': 'mf', 'party/not-me-rules': 'nm', 'party/not-me': 'nm', 'party/price-data': 'prc', 'party/price-photos': 'prc', 'party/price-rules': 'prc', 'party/price': 'prc', 'party/price-more': 'prc', 'party/card-table': 'net', 'party/pictures': 'net',
}


# Styles. These sheets are for everybody; every other one belongs to its game, and LEND says who else may use it
SHARED = {'app', 'table', 'party/party', 'party/overlays', 'party/menu', 'party/phones-only', 'games/flush-rush-solo', 'games/trumps'}
LEND = {'party/price': 'price price-more', 'party/arcade': 'arcade golf bowl space', 'party/family': 'family whose-lie', 'party/mahjong': 'mahjong mahjong-tutorial', 'party/mao': 'mao meow', 'party/cat-cards': 'cat-cards mao meow', 'games/shows': 'shows study import', 'games/arcade': 'arcade space golf bowl',
        'party/tripoli': 'tripoli card-table gin euchre bullshit trick-games'}


def scan(js):
    """(names at the top level, {name: line}). The files are written with every top-level statement starting at the left edge; this follows strings, templates, regexes and comments to find where one ends."""
    out, i, n, depth, last, stmt = [], 0, len(js), 0, '', None
    tpl = []  # the bracket depth each open `${ goes back to
    want = False  # the next word is a name being declared

    def template(i):
        while i < n:
            if js[i] == '\\':
                i += 2
            elif js[i] == '`':
                return i + 1, False
            elif js.startswith('${', i):
                return i + 2, True
            else:
                i += 1
        return i, False
    while i < n:
        c = js[i]
        if c.isspace():
            i += 1
            continue
        if js.startswith('//', i):
            i = js.find('\n', i) if '\n' in js[i:] else n
            continue
        if js.startswith('/*', i):
            i = js.index('*/', i) + 2
            continue
        if c in '\'"':
            i += 1
            while js[i] != c:
                i += 2 if js[i] == '\\' else 1
            i, last, want = i + 1, 'x', False
            continue
        if c == '`' or c == '}' and tpl and tpl[-1] == depth:
            if c == '}':
                tpl.pop()
            i, more = template(i + 1)
            if more:
                tpl.append(depth)
            last = '(' if more else 'x'
            continue
        if c == '/' and not re.match(r'[\w$)\]x]', last[-1:] or '(') or c == '/' and last in ('return', 'typeof', 'case', 'in', 'of', 'else', 'delete', 'void'):
            i += 1
            cls = False
            while js[i] != '/' or cls:
                if js[i] == '\\':
                    i += 1
                elif js[i] == '[':
                    cls = True
                elif js[i] == ']':
                    cls = False
                i += 1
            i += 1
            while i < n and js[i].isalpha():
                i += 1
            last = 'x'
            continue
        m = re.match(r'[\w$]+', js[i:i + 80])
        if m:
            w = m.group()
            if depth == 0:
                if want:
                    out.append((w, js.count('\n', 0, i) + 1))
                    want = False
                elif w in ('const', 'let', 'var') or w in ('function', 'class') and (i == 0 or js[i - 1] in '\n;}' or last == 'async'):
                    stmt, want = w, True
            i, last = i + len(w), w
            continue
        if depth == 0 and c == ',' and stmt in ('const', 'let', 'var'):
            want = True
        elif depth == 0 and c == ';':
            stmt = None
        elif want and c in '[{' and depth == 0 and stmt != 'function':  # const [a,b]=
            e = js.index(']' if c == '[' else '}', i)
            line = js.count('\n', 0, i) + 1
            out += [(x, line) for x in re.findall(r'[A-Za-z_$][\w$]*', js[i:e])]
            i, last, want = e + 1, ')', False
            continue
        if c in '([{':
            depth += 1
        elif c in ')]}':
            depth -= 1
            if c == '}' and depth == 0 and stmt == 'function':
                stmt = None
        if not c == '*':
            want = want and c == ','
        last = c
        i += 1
    return out


def owner(f):
    return OWN.get(f) or next((OWN[k] for k in OWN if k.endswith('/') and f.startswith(k)), None)


def check(order, read):
    bad, seen, pre = [], {}, {}
    for f, p in OWN.items():
        for x in p.split():
            pre.setdefault(x, []).append(f)
    # a game's files share its prefix; two games may not
    for f in order['js']:
        own, shared = owner(f), f.startswith(('core/', 'net/', 'games/solitaire/'))
        names = scan(read(f))
        rest = [x for x in names if not (f.startswith('party/') and re.match(r'[Nn]et[A-Z_]', x[0]))]  # the game itself (NetGolfTV), and what it lends to Game Night
        if not own and not shared and rest:
            bad.append(f'{f}.js has no prefix. Give it one in tools/names.py')
        for name, line in names:
            if name in seen:
                bad.append(f'{name} is in {seen[name]} and again in {f}.js:{line}')
            seen[name] = f'{f}.js:{line}'
            if own and (name, line) in rest and not name.lower().startswith(tuple(own.split())) and not re.match(r'is[A-Z]', name):
                bad.append(f'{f}.js:{line}: {name} should start with {own.split()[0]}')
    return bad, seen


def check_css(order, sheet, script):
    """A selector that is one class and nothing else (.big) reaches into every game. So a game's sheet can't have one that another game also uses."""
    bad, bare = [], {}
    for n in order['css']:
        for sel in re.findall(r'([^{}]+)\{', re.sub(r'/\*.*?\*/', '', sheet(n), flags=re.S)):
            for s in re.split(r',(?![^(]*\))', sel):
                m = re.fullmatch(r'\.([A-Za-z][\w-]*)', s.strip())
                if m:
                    bare.setdefault(m[1], set()).add(n)
    game = lambda f: f.split('/')[1]
    ok = lambda n, g: n in SHARED or g in LEND.get(n, '').split() or n.split('/')[-1] == g
    for f in order['js']:
        if not f.startswith(('games/', 'party/')):
            continue
        js, g = script(f), game(f)
        lists = re.findall(r'class="([^"<>]*)"', js)
        whole = {x for m in lists for x in re.sub(r'[\w-]*\$\{[^}]*\}?[\w-]*', ' ', m).split()} | set(re.findall(r"classList\.\w+\('([\w-]+)'", js))
        part = {x for m in lists for x in re.findall(r'(?:^|[\s}])([A-Za-z][\w-]*)\$\{', m)} | set(re.findall(r"\+=' ([A-Za-z]\w*)'\+", js))  # class="n${i}": could be n1, n2...
        for c, sheets in bare.items():
            for n in sheets:
                if c in whole and not ok(n, g):
                    bad.append(f'{f}.js uses the class "{c}", which css/{n}.css styles for another game. Rename one, or put {g} in LEND in tools/names.py')
                num = re.fullmatch(r'([A-Za-z][\w-]*?)\d+', c)
                if num and num[1] in part and not (ok(n, g) and n not in SHARED) and not (n in SHARED and num[1].startswith(tuple((owner(f) or '-').split()))):
                    bad.append(f'{f}.js makes classes like "{c}", which css/{n}.css styles for everybody')
    for c, sheets in sorted(bare.items()):
        if len(sheets) > 1 and not any(a in SHARED or b in SHARED or b.split('/')[-1] in LEND.get(a, '').split() for a in sheets for b in sheets if a != b):
            bad.append(f'the class "{c}" is styled in ' + ' and '.join(f'css/{n}.css' for n in sorted(sheets)))
    return bad
