"""Construit les modeles : blender -b --factory-startup -P build.py -- <sortie> [noms...]"""

import importlib
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
sys.dont_write_bytecode = True
import lib  # noqa: E402

args = sys.argv[sys.argv.index("--") + 1:]
out, names = args[0], args[1:]
PIECES = {}
for module in ("pieces_pc", "pieces_bureau"):
    try:
        PIECES.update(importlib.import_module(module).PIECES)
    except ModuleNotFoundError as e:
        if e.name != module:
            raise
os.makedirs(out, exist_ok=True)
for name in names or PIECES:
    lib.reset()
    PIECES[name]()
    lib.export(name, out)
