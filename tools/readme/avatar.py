"""L'avatar du README : ma photo GitHub, et un anneau aux couleurs des pages qui tourne.
python tools/readme/avatar.py"""

import base64
import io
import math

from PIL import Image

COULEURS = ["#a6ff3d", "#ff7033", "#ff4d94", "#3dcbff", "#ffb43d", "#35f0ac", "#ffe53d", "#c2d8ff"]
photo = Image.open("public/assets/images/avatar.webp").convert("RGB").resize((320, 320), Image.LANCZOS)
tampon = io.BytesIO()
photo.save(tampon, "JPEG", quality=88)
data = base64.b64encode(tampon.getvalue()).decode()

rayon, part = 104, 2 * math.pi / len(COULEURS)
arcs = ""
for i, couleur in enumerate(COULEURS):
    a, b = i * part + 0.07, (i + 1) * part - 0.07
    x1, y1, x2, y2 = (round(120 + rayon * f(t), 2) for t in (a, b) for f in (math.cos, math.sin))
    arcs += f'<path d="M{x1} {y1}A{rayon} {rayon} 0 0 1 {x2} {y2}" stroke="{couleur}"/>'

svg = f"""<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 240" width="240" height="240">
<style>
g {{ transform-origin: 120px 120px; animation: tour 16s linear infinite; }}
@keyframes tour {{ to {{ transform: rotate(360deg); }} }}
@media (prefers-reduced-motion: reduce) {{ g {{ animation: none; }} }}
</style>
<clipPath id="r"><circle cx="120" cy="120" r="90"/></clipPath>
<image href="data:image/jpeg;base64,{data}" x="30" y="30" width="180" height="180" clip-path="url(#r)"/>
<g fill="none" stroke-width="7" stroke-linecap="round">{arcs}</g>
</svg>
"""
with open("docs/readme/avatar.svg", "w", encoding="utf8", newline="\n") as f:
    f.write(svg)
print(len(svg) // 1024, "Ko")
