#!/usr/bin/env python3
"""Build both copies and run every test (about half an hour).   python3 tests/run.py [embers farm lawn arcade shows mao meow pet cards mahjong golfbowl partyarcade space spaceparty ending intros quizintro monster cats-solo taps solo tables online notv showsnet door houses pi family study import web]"""
import os, subprocess, sys, tempfile
here = os.path.dirname(os.path.abspath(__file__))
root = os.path.dirname(here)
want = sys.argv[1:] or ['embers', 'farm', 'lawn', 'arcade', 'shows', 'mao', 'meow', 'pet', 'cards', 'mahjong', 'golfbowl', 'partyarcade', 'space', 'spaceparty', 'ending', 'intros', 'quizintro', 'monster', 'cats-solo', 'taps', 'solo', 'tables', 'online', 'notv', 'showsnet', 'door', 'houses', 'pi', 'family', 'study', 'import', 'web']
tmp = tempfile.mkdtemp()
subprocess.run([sys.executable, os.path.join(root, 'build.py'), '--pi', tmp], check=True)
subprocess.run([sys.executable, os.path.join(root, 'build.py')], check=True)
failed = [t for t in want if subprocess.run(['node', os.path.join(here, t + '.js'), os.path.join(tmp, 'index.html')]).returncode]
print('\nFAILED: ' + ', '.join(failed) if failed else '\nEverything passed.')
sys.exit(bool(failed))
