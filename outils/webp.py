"""Génère les WebP chargés par le jeu à partir des PNG de assets/ (conservés comme originaux).

Chaque image est réduite à 2x sa taille d'affichage (résolution maximale du jeu).
À relancer après avoir modifié un PNG ou une taille : python3 outils/webp.py   (nécessite Pillow)
"""
import math
import pathlib

from PIL import Image

ASSETS = pathlib.Path(__file__).resolve().parent.parent / "assets"
TAILLES = {  # taille d'affichage en px de jeu, à garder en phase avec config.js et src/sprites/
    "avionMEA": (400, 168),
    "cafe": (26.67, 30),
    "dollar": (54, 32),
    "scooter": (56, 57),
    "taxi": (130, 50),
    "hummer": (140, 62),
    "vanette": (150, 76),
    "bus": (210, 92),
    "manifestant": (120, 75.8),
    "hero": (58.2, 104),
}

total = 0
for png in sorted(ASSETS.rglob("*.png")):
    w, h = TAILLES[png.stem if png.parent == ASSETS else png.parent.name]
    img = Image.open(png).convert("RGBA")
    cible = (min(img.width, math.ceil(w * 2)), min(img.height, math.ceil(h * 2)))
    webp = png.with_suffix(".webp")
    img.resize(cible, Image.LANCZOS).save(webp, "WEBP", quality=85, method=6)
    total += webp.stat().st_size
print(f"WebP : {total / 1e6:.2f} Mo")
