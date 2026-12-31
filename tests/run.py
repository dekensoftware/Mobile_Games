#!/usr/bin/env python3
"""Build both copies and run the tests, two at a time.

    python3 tests/run.py                  everything
    python3 tests/run.py golfbowl solo    just these (the names are the files in this folder)
    python3 tests/run.py -j 1             one at a time, on a slow machine

Prints a line for each test, and everything a test said if it failed.
"""
import concurrent.futures, os, subprocess, sys, tempfile, time

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
# the long ones first, so they aren't left running alone at the end
TESTS = """family houses notv study online ending tables showsnet partyarcade spaceparty import door solo lists slips mahjong hktutorial hkparty hkmahjong golfbowl quizintro crypto pairs gofigure poker rum500 high-nine mineflinger minesparty toss rulings drops price
           embers farm lawn arcade shows mao meow pet cards monster cats-solo space intros taps pi web""".split()
ALONE = {'web', 'pi'}  # these use the built web copy or the Pi's own port


def run(t, page):
    t0 = time.time()
    r = subprocess.run(['node', os.path.join(HERE, t + '.js'), page], stdout=subprocess.PIPE, stderr=subprocess.STDOUT, text=True, encoding='utf-8', errors='replace')
    print(f"{'FAILED' if r.returncode else 'ok    '} {t} ({time.time() - t0:.0f} s)", flush=True)
    if r.returncode:
        lines = r.stdout.splitlines()
        print('    ' + '\n    '.join([x for x in lines[:-40] if 'FAIL' in x] + lines[-40:]), flush=True)
    return t if r.returncode else None


def main():
    a, jobs = sys.argv[1:], 2
    if '-j' in a:
        i = a.index('-j')
        jobs = int(a[i + 1])
        del a[i:i + 2]
    want = a or TESTS
    tmp = tempfile.mkdtemp()
    page = os.path.join(tmp, 'index.html')
    subprocess.run([sys.executable, os.path.join(ROOT, 'build.py'), '--pi', tmp], check=True)
    subprocess.run([sys.executable, os.path.join(ROOT, 'build.py')], check=True)
    t0 = time.time()
    with concurrent.futures.ThreadPoolExecutor(jobs) as ex:
        failed = [t for t in ex.map(lambda t: run(t, page), [t for t in want if t not in ALONE]) if t]
    failed += [t for t in want if t in ALONE and run(t, page)]
    print(f'\n{(time.time() - t0) / 60:.0f} minutes. ' + ('FAILED: ' + ', '.join(failed) if failed else 'Everything passed.'))
    sys.exit(bool(failed))


main()
