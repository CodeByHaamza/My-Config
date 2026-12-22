"""Assemble des captures en WebP anime (docs/readme).
python tools/readme/assembler.py <dossier de png> <sortie.webp> [largeur] [qualite]

Les durees sont lues dans durees.json, a cote des images."""

import json
import sys
from pathlib import Path

from PIL import Image

dossier, sortie = Path(sys.argv[1]), Path(sys.argv[2])
largeur = int(sys.argv[3]) if len(sys.argv) > 3 else 0
qualite = int(sys.argv[4]) if len(sys.argv) > 4 else 82

images = []
for f in sorted(dossier.glob("*.png")):
    im = Image.open(f).convert("RGBA")
    if largeur:
        im = im.resize((largeur, round(im.height * largeur / im.width)), Image.LANCZOS)
    images.append(im)
durees = json.loads((dossier / "durees.json").read_text())
assert len(durees) == len(images), (len(durees), len(images))
images[0].save(sortie, save_all=True, append_images=images[1:], duration=durees, loop=0,
               quality=qualite, method=3, minimize_size=False, kmax=30)
print(sortie, len(images), "images", sortie.stat().st_size // 1024, "Ko")
