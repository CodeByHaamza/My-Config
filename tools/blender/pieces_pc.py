"""Composants internes : carte graphique, processeur, memoire, watercooling,
alimentation, stockage, carte mere, boitier. Cotes reelles, en centimetres."""

import math

from lib import (blades, box, circle, cyl, join, lathe, mat, palette, part, plate, ring, rrect,
                 text, torus, tube)


def fan120(P, r=5.75, prefix="fan", c=(0, 0, 0), size=12.0, thick=2.5, order=0.5, explode=(0, 0, 0),
           n=9, led=True, hub="", spin=6.0):
    """Ventilateur de boitier : cadre, anneau lumineux, rotor."""
    x, y, z = c
    h = size / 2 - 0.75
    holes = [circle(r + 0.12, n=56)] + [circle(0.22, (sx * h, sz * h), 12)
                                        for sx in (-1, 1) for sz in (-1, 1)]
    frame = [plate(rrect(size, size, 0.9), 0.4, (x, y - thick / 2 + 0.2, z), P["noir"], holes),
             plate(rrect(size, size, 0.9), 0.4, (x, y + thick / 2 - 0.2, z), P["noir"], holes),
             ring(r + 0.32, r + 0.12, thick, (x, y, z), P["noir"], "Y", 56),
             cyl(1.9, 0.5, (x, y + thick / 2 - 0.3, z), P["noir"], "Y", 32)]
    for a in (45, 135, 225, 315):
        ca, sa = math.cos(math.radians(a)), math.sin(math.radians(a))
        frame.append(box((r - 1.6, 0.35, 0.45), (x + ca * (r + 1.7) / 2, y + thick / 2 - 0.25,
                                                 z + sa * (r + 1.7) / 2), P["noir"], rot=(0, -a, 0)))
    part(f"{prefix}_cadre", frame, explode, order)
    if led:
        part(f"{prefix}_led", [torus(r - 0.02, 0.16, (x, y - thick / 2 + 0.25, z), P["led"], "Y", 64, 8)],
             explode, order, led=1)
    rotor = [blades(n, 1.7, r - 0.25, 0.62, 1.7, 0.55, P["fumee"], "Y", (x, y - 0.1, z), 0.18),
             lathe([(0, -1.0), (1.6, -1.0), (1.85, -0.7), (1.85, 0.9), (0, 0.9)], (x, y, z), P["noir"],
                   "Y", 40)]
    rotor.append(cyl(1.2, 0.06, (x, y - 1.02 + 2.02 * 0, z), P["gris"], "Y", 40))
    if hub:
        rotor.append(text(hub, 0.42, (x, y - 1.06, z), P["blanc"]))
    part(f"{prefix}_rotor", rotor, explode, order, origin=(x, y, z), spin=spin)


def extra(P):
    P["fumee"] = mat("pale_fumee", (0.10, 0.10, 0.12), 0.0, 0.35)
    return P


# ── Gigabyte GeForce RTX 5080 GAMING OC ────────────────────────────────────
def gpu():
    P = extra(palette())
    P["carter"] = mat("carter", (0.085, 0.09, 0.105), 0.55, 0.45)
    P["ailette"] = mat("ailette", (0.42, 0.42, 0.44), 1.0, 0.4)
    L, H = 34.0, 14.0
    fx = (-10.9, 0.0, 10.9)
    R = 5.15
    out = [(-16.6, -5.6), (-15.2, -7), (13.6, -7), (16.9, -4.4), (17, 4.6), (15.2, 7), (-14.6, 7),
           (-17, 5.4), (-17, -3.8)]
    # Carter avant, decoupe des trois ventilateurs.
    sh = [plate(out, 0.9, (0, -2.9, 0), P["carter"], [circle(R + 0.18, (x, 0), 72) for x in fx], 0.16),
          plate([(x * 0.985, y * 0.965) for x, y in out], 2.0, (0, -1.6, 0), P["noir"],
                [circle(R + 0.45, (x, 0), 56) for x in fx])]
    for x in fx:
        sh.append(ring(R + 0.42, R + 0.18, 0.35, (x, -3.35, 0), P["satin"], "Y", 72))
    for sx in (-5.45, 5.45):
        for s in (-1, 1):
            sh.append(plate([(-1.5, 0), (1.5, 0), (0.5, 1.6), (-0.5, 1.6)], 0.16, (sx, -3.42, s * 5.0),
                            P["satin"], rot=(0, 0 if s < 0 else 180, 0)))
    sh += [box((3.2, 0.12, 0.10), (-15.0, -3.38, 5.9), P["acier"], rot=(0, -18, 0)),
           box((3.2, 0.12, 0.10), (15.0, -3.38, -5.6), P["acier"], rot=(0, -38, 0)),
           text("GAMING", 0.8, (13.9, -3.37, 6.0), P["blanc"], spacing=1.15)]
    part("carter", sh, (0, -9, 0), 0.0, label="Carter WINDFORCE")
    for i, x in enumerate(fx):
        part(f"halo_{i}", [torus(R + 0.02, 0.13, (x, -3.2, 0), P["led"], "Y", 88, 8)], (0, -9, 0), 0.0,
             led=1)
        hub = [lathe([(0, -0.95), (1.45, -0.95), (1.75, -0.7), (1.8, 0.4), (0, 0.4)], (x, -2.5, 0),
                     P["noir"], "Y", 48),
               cyl(1.38, 0.05, (x, -3.47, 0), P["acier"] if i == 2 else P["gris"], "Y", 48),
               text("GIGABYTE" if i == 0 else ("G" if i == 1 else ""), 0.44 if i == 0 else 1.7,
                    (x, -3.52, 0), P["blanc"])if i < 2 else None,
               blades(11, 1.6, R - 0.12, 0.72, 1.25, 0.95, P["noir"], "Y", (x, -2.55, 0), 0.12,
                      -1 if i == 1 else 1)]
        part(f"ventilo_{i}", hub, (0, -15, 0), 0.12, origin=(x, -2.5, 0), spin=-9.0 if i == 1 else 9.0)
    # Radiateur : ailettes serrees, caloducs.
    fins = []
    for x0, x1 in ((-15.6, -1.2), (-0.2, 15.6)):
        n = int((x1 - x0) / 0.36)
        fins += [box((0.05, 2.7, 12.2), (x0 + (x1 - x0) * i / (n - 1), 0.05, 0), P["ailette"])
                 for i in range(n)]
    for z in (-4.6, -3.0, -1.4, 1.4, 3.0, 4.6):
        fins.append(tube([(-15.4, 1.0, z), (-6, 1.0, z), (-3, 1.35, z * 0.55), (3, 1.35, z * 0.55),
                          (6, 1.0, z), (15.4, 1.0, z)], 0.32, P["cuivre"], 3))
    part("radiateur", fins, (0, -3.4, 0), 0.25, label="Radiateur et caloducs")
    part("chambre", [box((8.6, 0.5, 8.2), (-2, 1.6, 0), P["cuivre"], 0.1),
                     box((5.0, 0.12, 5.0), (-2, 1.9, 0), P["alu"], 0.03)], (0, -0.6, 0), 0.35,
         label="Chambre à vapeur")
    # Circuit imprime
    pb = [plate([(-15.8, -6), (-9, -6), (-9, -7.1), (-0.6, -7.1), (-0.6, -6), (8.8, -6), (8.8, 5.4),
                 (7.4, 6.4), (-15.8, 6.4)], 0.18, (0, 2.3, 0), P["pcb"]),
          box((4.6, 0.12, 4.6), (-2, 2.15, 0), P["gris"], 0.04)]
    for i in range(41):
        pb.append(box((0.13, 0.22, 0.7), (-8.75 + i * 0.2, 2.3, -6.72), P["or"]))
    for x, z in ((-6.1, 2.6), (-6.1, 0.4), (-6.1, -1.8), (2.1, 2.6), (2.1, 0.4), (2.1, -1.8), (-3.2, 4.3),
                 (-0.8, 4.3)):
        pb.append(box((1.4, 0.14, 1.15), (x, 2.14, z), P["puce"], 0.03))
    for i in range(12):
        pb.append(box((0.8, 0.45, 0.8), (4.4 + (i % 2) * 1.2, 2.0, 4.6 - (i // 2) * 1.5), P["gris"], 0.08))
        pb.append(cyl(0.33, 0.7, (7.4, 1.85, 4.6 - i * 0.82), P["alu"], "Y", 16))
        pb.append(box((0.75, 0.3, 0.8), (-9.4 - (i % 2) * 1.2, 2.05, 4.6 - (i // 2) * 1.5), P["gris"], 0.06))
    pb.append(box((1.9, 1.0, 0.95), (6.3, 1.8, 6.1), P["mat"], 0.08))
    part("circuit", pb, (0, 3.6, 0), 0.4, label="PCB et 16 Go de GDDR7")
    part("puce", [box((2.35, 0.12, 2.35), (-2, 2.05, 0), P["die"] if "die" in P else mat(
        "die", (0.25, 0.32, 0.42), 1.0, 0.12), 0.02)], (0, 2.3, 0), 0.4, label="GPU GB203, Blackwell")
    # Plaque arriere, avec l'ouverture traversante.
    win = [(6.2, -4.4), (14.2, -4.4), (14.2, 5.2), (6.2, 5.2)]
    bk = [plate([(x, y) for x, y in out], 0.22, (0, 2.95, 0), P["carter"],
                [win, rrect(4.3, 4.3, 0.4, (-5.2 + 3.2, 0))], 0.05)]
    for i in range(24):
        bk.append(box((7.8, 0.06, 0.06), (10.2, 2.92, -4.2 + i * 0.4), P["ailette"]))
    bk += [text("GIGABYTE", 1.05, (-9.4, 3.08, 1.4), P["blanc"], "-Y"),
           text("GAMING", 1.3, (-9.4, 3.08, -4.9), P["noir"], "-Y", shear=0.25),
           text("GEFORCE RTX", 0.95, (15.6, 3.08, 0.3), P["blanc"], "-Y", rot=(0, 90, 0)),
           ring(2.3, 1.9, 0.12, (-2, 3.1, 0), P["noir"], "Y", 4)]
    part("dos", bk, (0, 8.6, 0), 0.55, label="Plaque arrière traversante")
    br = [box((0.12, 6.2, 12.2), (-17.2, 0.2, 0.4), P["acier"], 0.02),
          box((1.2, 6.2, 0.12), (-17.6, 0.2, 6.6), P["acier"], 0.02)]
    for i in range(7):
        br.append(box((0.05, 1.9, 0.75), (-17.28, -1.4, -4.4 + i * 1.35), P["noir"]))
    for i in range(4):
        br.append(box((0.3, 0.55, 1.6), (-17.3, 1.7, -4.2 + i * 2.6), P["mat"], 0.05))
    part("equerre", br, (-4.5, 0, 0), 0.3, label="3 × DisplayPort 2.1b, 1 × HDMI 2.1b")


# ── AMD Ryzen 9 9950X3D ────────────────────────────────────────────────────
def cpu():
    P = palette()
    P["substrat"] = mat("substrat", (0.01, 0.032, 0.026), 0.1, 0.45)
    P["ihs"] = mat("ihs", (0.66, 0.67, 0.69), 1.0, 0.33)
    P["grave"] = mat("gravure", (0.05, 0.05, 0.055), 0.2, 0.7)
    P["silicium"] = mat("silicium", (0.16, 0.17, 0.22), 1.0, 0.1)
    P["vcache"] = mat("vcache", (0.9, 0.35, 0.08), 0.6, 0.25, (1.0, 0.28, 0.03), 1.6)
    P["coeur"] = mat("coeur", (0.35, 0.36, 0.4), 0.9, 0.2, (1.0, 0.35, 0.08), 0.4)
    sub = [plate(rrect(4, 4, 0.08), 0.12, (0, 0, 0), P["substrat"], face="Z", bevel=0.01)]
    for i in range(38):
        for j in range(38):
            if abs(i - 18.5) < 6 and abs(j - 18.5) < 5:
                continue
            sub.append(box((0.062, 0.062, 0.012), (-1.79 + i * 0.0967, -1.79 + j * 0.0967, -0.064), P["or"]))
    for i in range(12):
        for s in (-1, 1):
            sub.append(box((0.1, 0.05, 0.045), (s * 1.82, -1.4 + i * 0.255, 0.08), P["alu"]))
    part("substrat", sub, (0, 0, -1.1), 0.7, label="Substrat LGA 1718")
    # Capot a encoches, comme tous les AM5.
    a, b = 1.88, 1.3
    c = [(-b, a), (-0.75, a), (-0.75, 1.62), (-0.35, 1.62), (-0.35, a), (0.35, a), (0.35, 1.62),
         (0.75, 1.62), (0.75, a), (b, a), (b, b + 0.1), (a, b + 0.1), (a, 0.62), (1.62, 0.62),
         (1.62, 0.2), (a, 0.2), (a, -0.2), (1.62, -0.2), (1.62, -0.62), (a, -0.62), (a, -b - 0.1),
         (b, -b - 0.1), (b, -a)]
    outl = c + [(-x, y) for x, y in reversed(c) if y < 0] + []
    left = [(-x, y) for x, y in reversed(c) if x > 0 and y > -a]
    outl = c + [(0.75, -a), (0.75, -1.62), (0.35, -1.62), (0.35, -a), (-0.35, -a), (-0.35, -1.62),
                (-0.75, -1.62), (-0.75, -a), (-b, -a)] + [p for p in left if p[0] <= -b]
    cap = [plate(outl, 0.12, (0, 0, 0.26), P["ihs"], bevel=0.02, face="Z"),
           plate(rrect(2.98, 2.98, 0.12), 0.10, (0, 0, 0.35), P["ihs"], bevel=0.03, face="Z"),
           text("AMD", 0.34, (-0.95, 1.0, 0.402), P["grave"], "Z", 0.006),
           text("RYZEN 9", 0.42, (-0.42, 0.52, 0.402), P["grave"], "Z", 0.006),
           text("9950X3D", 0.62, (0, -0.05, 0.402), P["grave"], "Z", 0.006),
           text("100-000000719   DIFFUSED IN TAIWAN", 0.14, (0, -0.62, 0.402), P["grave"], "Z", 0.006),
           text("AM5", 0.2, (1.05, -1.1, 0.402), P["grave"], "Z", 0.006)]
    part("capot", cap, (0, 0, 3.0), 0.0, label="Capot nickelé")
    part("soudure", [box((0.95, 0.72, 0.02), (-0.55, y, 0.205), P["or"], 0.004) for y in (0.55, -0.55)],
         (0, 0, 2.1), 0.15, label="Soudure indium et or")
    for d, y in enumerate((0.55, -0.55)):
        for k in range(8):
            part(f"coeur_{d * 8 + k}", [box((0.17, 0.25, 0.03), (-0.85 + (k % 4) * 0.2, y + (
                0.15 if k < 4 else -0.15), 0.19), P["coeur"], 0.01)], (0, 0, 1.25), 0.3, core=d * 8 + k)
        part(f"ccd_{d}", [box((0.92, 0.70, 0.05), (-0.55, y, 0.16), P["silicium"], 0.008)], (0, 0, 1.25),
             0.3, label="CCD Zen 5, 8 cœurs" if d == 0 else "")
    part("vcache", [box((0.92, 0.70, 0.035), (-0.55, 0.55, 0.115), P["vcache"], 0.006)], (0, 0, 0.55), 0.45,
         label="3D V-Cache, 64 Mo sous les cœurs")
    part("iod", [box((0.95, 1.75, 0.07), (0.65, 0, 0.1), P["silicium"], 0.008)], (0, 0, 0.55), 0.45,
         label="Puce d’entrées-sorties")


# ── G.Skill Trident Z5 Neo RGB ─────────────────────────────────────────────
def ram():
    P = palette()
    P["brosse"] = mat("brosse", (0.03, 0.03, 0.034), 0.8, 0.42)
    L = 13.35
    for k, y0 in enumerate((-0.75, 0.75)):
        pcb = [plate([(-6.67, -1.56), (-0.35, -1.56), (-0.35, -1.2), (-0.05, -1.2), (-0.05, -1.56),
                      (6.67, -1.56), (6.67, 1.56), (-6.67, 1.56)], 0.13, (0, y0, 0), P["pcb"])]
        for s in (-1, 1):
            for i in range(8):
                x = (-5.5 + i * 1.35) + (1.55 if i > 3 else 0)
                pcb.append(box((1.0, 0.11, 1.15), (x, y0 + s * 0.11, 0.1), P["puce"], 0.02))
            for i in range(72):
                x = -6.4 + i * 0.178
                if -0.45 < x < 0.05:
                    continue
                pcb.append(box((0.11, 0.02, 0.32), (x, y0 + s * 0.07, -1.38), P["or"]))
        pcb.append(box((0.5, 0.12, 0.5), (0, y0 - 0.11, 0.5), P["puce"], 0.02))
        out = (0, -5.0 + k * 10.0, 0)
        part(f"circuit_{k}", pcb, (0, out[1] * 0.62, 0), 0.3, label="Puces DDR5 et PMIC" if k == 0 else "")
        bot, top = -1.12, 1.55
        for j, s in enumerate((-1, 1)):
            y = y0 + s * 0.27
            hx = lambda p: [(x * -s if s > 0 else x, z) for x, z in p]
            sh = [plate(hx([(-6.67, bot), (6.67, bot), (6.67, 2.85), (4.7, 2.85), (3.1, 2.1), (-6.67, 2.1)]),
                        0.14, (0, y, 0), P["brosse"], bevel=0.03),
                  plate(hx([(-6.67, 1.55), (1.6, 1.55), (3.4, 2.55), (5.6, 2.85), (4.7, 2.85), (3.1, 2.1),
                            (-6.67, 2.1)]), 0.05, (0, y + s * 0.09, 0), P["noir"])]
            f = "Y" if s < 0 else "-Y"
            m = -s
            yy = y + s * 0.09
            sh += [tube([(m * -6.6, yy, 1.52), (m * 1.6, yy, 1.52), (m * 3.3, yy, 2.42), (m * 6.6, yy, 2.42)], 0.022,
                        P["blanc"], 1, False),
                   tube([(m * -2.4, yy, -1.08), (m * -1.2, yy, -0.5), (m * 6.6, yy, -0.5)], 0.022, P["blanc"], 1,
                        False),
                   text("TRIDENT", 0.52, (m * 2.55, yy, 0.72), P["blanc"], f, shear=0.25),
                   text("Z", 0.78, (m * 4.22, yy, 0.78), P["rouge"], f, shear=0.25),
                   text("5", 0.52, (m * 4.72, yy, 0.72), P["blanc"], f, shear=0.25),
                   text("NEO RGB", 0.28, (m * 4.2, yy, 0.22), P["blanc"], f, shear=0.25)]
            part(f"dissipateur_{k}{j}", sh, (0, out[1] * (0.62) + s * 2.6, 0), 0.1,
                 label="Dissipateur en aluminium" if (k, j) == (0, 0) else "")
        n = 12
        for i in range(n):
            x0 = -6.55 + i * (9.5 / n)
            w = 9.5 / n - 0.015
            hz = 0.52 if x0 + w < 1.8 else 0.52 - 0.0
            part(f"led_{k}_{i:02d}", [box((w, 0.44, hz), (x0 + w / 2, y0, 2.36), P["led"], 0.05)],
                 (0, out[1] * 0.62, 1.7), 0.2, led=1, seg=i, stick=k)


# ── ASUS ROG Ryuo IV SLC 360 ───────────────────────────────────────────────
def aio():
    P = extra(palette())
    rad = [box((39.4, 0.5, 14.0), (0, 1.2 + s * 1.4, 7.5), P["noir"], 0.1) for s in ()]
    rad += [box((2.0, 3.2, 14.0), (-18.7, 1.6, 7.5), P["noir"], 0.35), box((1.6, 3.2, 14.0), (18.9, 1.6, 7.5),
                                                                        P["noir"], 0.3),
            box((36.4, 3.2, 0.5), (0, 1.6, 0.75), P["noir"], 0.08), box((36.4, 3.2, 0.5), (0, 1.6, 14.25),
                                                                       P["noir"], 0.08)]
    for i in range(12):
        rad.append(box((35.9, 1.9, 0.22), (0, 1.6, 1.6 + i * 1.07), P["satin"]))
    for i in range(120):
        rad.append(box((0.04, 1.7, 13.0), (-17.85 + i * 0.3, 1.6, 7.5), P["mat"]))
    rad += [cyl(0.75, 1.4, (18.4, -0.4 + 0.4, z), P["satin"], "Y", 24) for z in (5.2, 8.0)]
    part("radiateur", rad, (0, 5.5, 0), 0.3, label="Radiateur 360 mm")
    for i, x in enumerate((-12, 0, 12)):
        fan120(P, c=(x, -1.4, 7.5), prefix=f"ventilo{i}", explode=(x * 0.25, -4.5, 0), order=0.1, hub="ROG")
    # Bloc pompe et son grand ecran.
    cx, cy, cz = 0, -13.0, -1.2
    W, H, D = 15.6, 9.6, 5.6
    corps = [plate(rrect(W, D, 0.9, (cx, cy)), H, (0, 0, cz), P["satin"], face="Z", bevel=0.18),
             plate(rrect(W + 0.2, D + 0.2, 1.0, (cx, cy)), 0.35, (0, 0, cz + H / 2 - 0.1), P["gris"], face="Z",
                   bevel=0.08),
             plate(rrect(W + 0.2, D + 0.2, 1.0, (cx, cy)), 0.35, (0, 0, cz - H / 2 + 0.1), P["gris"], face="Z",
                   bevel=0.08)]
    part("pompe", corps, (0, -4, 0), 0.35, label="Bloc pompe")
    part("ecran_cadre", [plate(rrect(14.9, 8.9, 0.5), 0.16, (cx, cy - D / 2 - 0.08, cz), P["noir"], bevel=0.04)],
         (0, -8.5, 0), 0.15)
    part("ecran", [plate(rrect(14.3, 8.3, 0.35), 0.03, (cx, cy - D / 2 - 0.19, cz), P["ecran"])], (0, -8.5, 0), 0.15,
         label="AMOLED 6,67\" 2K", screen=1)
    pl = [cyl(3.1, 0.35, (cx, cy + D / 2 + 0.2, cz), P["cuivre"], "Y", 8), text("ROG", 1.5, (
        cx, cy + D / 2 + 0.4, cz), P["gris"], "-Y")]
    part("plaque", pl, (0, 1.6, 0), 0.4, label="Plaque froide en cuivre")
    fx = []
    for sx in (-1, 1):
        for sz in (-1, 1):
            fx.append(box((4.4, 0.4, 0.9), (cx + sx * 2.9, cy + D / 2 + 0.05, cz + sz * 2.6), P["noir"], 0.12,
                          rot=(0, -sx * sz * 42, 0)))
            fx.append(cyl(0.5, 1.4, (cx + sx * 4.3, cy + D / 2, cz + sz * 3.9), P["gris"], "Y", 16))
    part("fixation", fx, (0, 0.2, 0), 0.4)
    # Un tuyau par sens de circulation : le site y fait couler le liquide.
    for i, (dx, sens) in enumerate(((-1.1, "chaud"), (1.1, "froid"))):
        tb = [cyl(0.85, 0.9, (cx + dx, cy + 0.6, cz + 5.1), P["gris"], n=24)]
        tb.append(tube([(cx + dx, cy + 0.6, cz + 4.6), (cx + dx, cy + 0.6, cz + 9.0), (cx + 4 + dx, cy + 2, cz + 11.5),
                        (14, cy + 5, cz + 11 - i), (19.5, cy + 7, 9.5 - i * 2.8 + 0.5), (18.4, -4.2, 8.0 - i * 2.8),
                        (18.4, -0.3, 8.0 - i * 2.8)], 0.62, mat("tuyau_" + sens, (0.02, 0.021, 0.025), 0.0, 0.6), 5))
        part("tuyau_" + sens, tb, (0, 0, 0), 0.5, label="Liquide " + sens)


def fan():
    """Light Wings 140 mm, les ventilateurs du boitier."""
    fan120(extra(palette()), r=6.65, size=14.0, prefix="ventilo", explode=(0, 0, 0))


# ── ASUS ROG Strix 1000P ───────────────────────────────────────────────────
def psu():
    P = extra(palette())
    W, D, H = 15.0, 16.0, 8.6
    t = 0.14
    cage = [box((W, D, t), (0, 0, -H / 2), P["satin"], 0.03), box((t, D, H), (-W / 2, 0, 0), P["satin"], 0.03),
            box((t, D, H), (W / 2, 0, 0), P["satin"], 0.03)]
    back = [[(-7.3 + 0.95 * i + (0.47 if j % 2 else 0) + 0.36 * math.cos(math.radians(60 * k + 30)),
              -3.4 + 0.82 * j + 0.36 * math.sin(math.radians(60 * k + 30))) for k in range(6)]
            for i in range(1, 15) for j in range(9) if not (i > 9 and j < 5)]
    cage.append(plate([(-W / 2, -H / 2), (W / 2, -H / 2), (W / 2, H / 2), (-W / 2, H / 2)], t, (0, D / 2, 0),
                      P["satin"], back))
    cage += [box((2.8, 0.6, 2.2), (4.9, D / 2 + 0.05, -2.2), P["mat"], 0.1), box((1.4, 0.4, 2.0), (2.6, D / 2 + 0.15,
                                                                                                -2.2), P["mat"], 0.08)]
    for s, f in ((-1, "-X"), (1, "X")):
        x = s * (W / 2 + 0.08)
        cage += [box((0.05, 11, 0.12), (x, 0, 2.6), P["acier"]), box((0.05, 11, 0.12), (x, 0, -2.6), P["acier"]),
                 text("ROG STRIX", 1.9, (x, 0, 0.35), P["alu"], f, shear=0.2), text("1000W  PLATINUM", 0.75, (
                     x, 0, -1.4), P["blanc"], f)]
    part("cage", cage, (0, 0, -3.4), 0.5, label="Châssis 16 cm")
    R = 6.5
    top = [plate([(-W / 2, -D / 2), (W / 2, -D / 2), (W / 2, D / 2), (-W / 2, D / 2)], t, (0, 0, H / 2), P["satin"],
                 [circle(R, n=72)], face="Z", bevel=0.03)]
    for r in (1.7, 2.9, 4.1, 5.3, 6.5):
        top.append(torus(r, 0.1, (0, 0, H / 2 + 0.1), P["gris"], "Z", 64, 6))
    for a in range(0, 180, 45):
        top.append(box((R * 2, 0.24, 0.14), (0, 0, H / 2 + 0.02), P["gris"], rot=(0, 0, a + 22)))
    top += [cyl(1.6, 0.25, (0, 0, H / 2 + 0.16), P["noir"], n=40), text("ROG", 0.9, (0, 0, H / 2 + 0.31), P["blanc"], "Z")]
    part("grille", top, (0, 0, 9.5), 0.0, label="Capot et grille")
    rot = [blades(9, 1.6, 6.2, 0.62, 1.7, 0.5, P["fumee"], "Z", (0, 0, 2.7), 0.15),
           cyl(1.9, 1.8, (0, 0, 2.7), P["noir"], bevel=0.2)]
    part("ventilo", rot, (0, 0, 6.0), 0.12, origin=(0, 0, 2.7), spin=5.0, axis="Z",
         label="Ventilateur 135 mm, mode 0 dB")
    inn = [box((14.2, 15.2, 0.16), (0, 0, -3.9), P["pcb"])]
    jaune = mat("ruban", (0.75, 0.5, 0.05), 0.0, 0.5)
    vert = mat("tore", (0.05, 0.2, 0.12), 0.2, 0.5)
    inn += [box((3.6, 4.2, 3.6), (0.6, 0.6, -2.0), jaune, 0.15), box((4.2, 3.2, 2.4), (0.6, 0.6, -2.0), P["mat"], 0.1),
            cyl(1.55, 4.4, (-5.0, 4.4, -1.6), P["mat"], n=32, bevel=0.1), cyl(1.4, 0.05, (-5.0, 4.4, 0.62), P["alu"], n=32),
            cyl(1.55, 4.4, (-1.5, 4.9, -1.6), P["mat"], n=32, bevel=0.1), cyl(1.4, 0.05, (-1.5, 4.9, 0.62), P["alu"], n=32),
            torus(1.2, 0.55, (4.6, 5.2, -2.4), vert, "Y", 28, 10), torus(1.2, 0.55, (4.6, 2.8, -2.4), vert, "Y", 28, 10),
            box((0.5, 9.5, 4.4), (-3.2, -1.6, -1.6), P["alu"], 0.05), box((0.5, 8.0, 4.4), (4.0, -2.8, -1.6), P["alu"], 0.05)]
    for i in range(10):
        inn.append(box((1.4, 0.12, 4.2), (-4.0, -6.0 + i * 0.95, -1.6), P["alu"]))
        inn.append(cyl(0.42, 2.0, (0.2 + (i % 5) * 0.95, -4.4 - (i // 5) * 1.1, -2.8), P["mat"], n=16))
        inn.append(cyl(0.38, 0.04, (0.2 + (i % 5) * 0.95, -4.4 - (i // 5) * 1.1, -1.78), P["alu"], n=16))
    part("etage", inn, (0, 0, 1.2), 0.3, label="Transistors GaN et condensateurs")
    mod = [box((W, t, H), (0, -D / 2, 0), P["satin"], 0.03)]
    for i, (x, z, w) in enumerate([(-5.6, 2.2, 2.4), (-2.6, 2.2, 2.4), (0.4, 2.2, 2.4), (3.4, 2.2, 2.4), (6.1, 2.2, 1.6),
                                  (-5.6, -0.4, 2.4), (-2.6, -0.4, 2.4), (0.4, -0.4, 2.4), (3.6, -0.4, 2.8),
                                  (-4.4, -2.8, 4.6), (0.6, -2.8, 3.0), (4.6, -2.8, 3.0)]):
        mod.append(box((w, 0.7, 1.25), (x, -D / 2 - 0.25, z), P["mat"], 0.08))
        n = int(w / 0.5)
        for a in range(n):
            for b in (-1, 1):
                mod.append(box((0.24, 0.05, 0.3), (x - w / 2 + 0.35 + a * (w - 0.7) / max(n - 1, 1), -D / 2 - 0.62,
                                                  z + b * 0.28), P["gris"]))
    part("prises", mod, (0, -5.5, 0), 0.25, label="Panneau modulaire et 12V-2x6")


# ── Samsung 990 EVO Plus ───────────────────────────────────────────────────
def ssd():
    P = palette()
    L, W = 8.0, 2.2
    pcb = [plate([(-4, -1.1), (3.65, -1.1), (3.65, -0.62), (4, -0.62), (4, -0.42), (3.65, -0.42), (3.65, -0.0),
                  (4, 0.0), (4, 1.0), (3.65, 1.1), (-4, 1.1), (-4, 0.3), (-3.8, 0), (-4, -0.3)][:0] or
                 [(-4, -1.1), (3.6, -1.1), (4, -1.0), (4, 0.42), (3.62, 0.42), (3.62, 0.58), (4, 0.58), (4, 1.0),
                  (3.6, 1.1), (-4, 1.1), (-4, 0.28), (-3.78, 0.2), (-3.78, -0.2), (-4, -0.28)], 0.08, (0, 0, 0),
                 P["pcb"], face="Z")]
    for i in range(33):
        y = -0.95 + i * 0.058
        if 0.38 < y < 0.62:
            continue
        pcb.append(box((0.32, 0.035, 0.02), (3.8, y, 0.045), P["or"]))
    for i in range(14):
        pcb.append(box((0.12, 0.07, 0.06), (3.1 + (i % 2) * 0.22, -0.85 + (i // 2) * 0.27, 0.07), P["alu"]))
    part("circuit", pcb, (0, 0, -1.0), 0.6, label="PCB M.2 2280")
    part("controleur", [box((1.1, 1.1, 0.12), (2.1, 0, 0.1), P["puce"], 0.02), box((0.98, 0.98, 0.01), (2.1, 0, 0.165),
                                                                                 P["alu"])], (0, 0, 1.0), 0.35,
         label="Contrôleur Samsung, 5 nm")
    for i, x in enumerate((0.2, -2.2)):
        part(f"nand_{i}", [box((2.0, 1.6, 0.13), (x, 0, 0.105), P["puce"], 0.02)], (0, 0, 1.0), 0.4,
             label="V-NAND TLC, 1 To par puce" if i == 0 else "")
    lab = [plate(rrect(6.9, 2.1, 0.08, (-0.45, 0)), 0.025, (0, 0, 0.19), P["noir"], face="Z"),
           text("SAMSUNG", 0.36, (-3.65, 0.6, 0.206), P["blanc"], "Z", 0.006, "LEFT"),
           text("990 EVO Plus", 0.52, (-3.65, -0.05, 0.206), P["blanc"], "Z", 0.006, "LEFT"),
           text("NVMe M.2 SSD   2 TB", 0.24, (-3.65, -0.62, 0.206), P["blanc"], "Z", 0.006, "LEFT"),
           box((0.9, 2.1, 0.01), (2.45, 0, 0.206), mat("bandeau", (0.95, 0.3, 0.12), 0.2, 0.35))]
    part("etiquette", lab, (0, 0, 2.6), 0.0, label="Étiquette dissipante")


# ── Seagate IronWolf 8 To ──────────────────────────────────────────────────
def hdd():
    P = palette()
    P["fonte"] = mat("fonte", (0.2, 0.205, 0.21), 0.8, 0.5)
    P["plateau"] = mat("plateau", (0.78, 0.79, 0.82), 1.0, 0.04)
    W, L, H = 10.16, 14.7, 2.6
    bol = circle(4.85, (0, 2.1), 64)
    base = [box((W, L, 0.5), (0, 0, -1.05), P["fonte"], 0.08),
            plate(rrect(W, L, 0.25), 1.9, (0, 0, -0.2), P["fonte"], [bol, rrect(8.2, 4.6, 0.9, (0.2, -4.5)),
                                                                   rrect(4, 2, 0.6, (2, -2.4))], face="Z", bevel=0.05)]
    for x in (-4.6, 4.6):
        for y in (-6.8, 0, 6.8):
            base.append(cyl(0.22, 0.1, (x, y, 0.78), P["acier"], n=12))
    part("chassis", base, (0, 0, 0), 0.6, label="Châssis en fonte d'aluminium")
    for i in range(4):
        z = -0.62 + i * 0.34
        part(f"plateau_{i}", [ring(4.72, 1.25, 0.09, (0, 2.1, z), P["plateau"], "Z", 96)], (0, 0, 1.0 + i * 0.95),
             0.35, origin=(0, 2.1, z), spin=14.0, axis="Z", label="Plateaux à 7200 tr/min" if i == 3 else "")
    part("moyeu", [cyl(1.24, 1.55, (0, 2.1, -0.05), P["acier"], n=48, bevel=0.05)] + [
        cyl(0.13, 0.06, (0.8 * math.cos(a * math.pi / 3), 2.1 + 0.8 * math.sin(a * math.pi / 3), 0.76), P["noir"], n=12)
        for a in range(6)], (0, 0, 5.6), 0.3, origin=(0, 2.1, 0), spin=14.0, axis="Z")
    px, py = 3.0, -3.6
    arm = [cyl(0.95, 1.7, (px, py, -0.1), P["alu"], n=32, bevel=0.06)]
    tx, ty = -0.6, 0.6
    dx, dy = tx - px, ty - py
    ln = math.hypot(dx, dy)
    ang = math.degrees(math.atan2(dy, dx))
    for i in range(5):
        z = -0.8 + i * 0.34
        arm.append(plate([(0, -0.75), (ln * 0.62, -0.2), (ln, -0.1), (ln, 0.1), (ln * 0.62, 0.2), (0, 0.75)], 0.06,
                         (px, py, z), P["alu"], face="Z", rot=(0, 0, ang)))
        arm.append(box((0.3, 0.2, 0.05), (tx, ty, z + 0.05), P["mat"], rot=(0, 0, ang)))
    arm.append(ring(1.25, 0.7, 0.5, (px - dx / ln * 1.9, py - dy / ln * 1.9, -0.1), P["cuivre"], "Z", 32))
    part("bras", arm, (0, 0, 3.4), 0.3, origin=(px, py, 0), label="Bras et têtes de lecture", arm=1)
    part("aimant", [plate([(-2.2, -1.2), (2.2, -1.2), (2.4, 0.4), (0, 1.1), (-2.4, 0.4)], 0.35, (3.6, -5.6, 0.6), P["acier"],
                          face="Z", bevel=0.04)], (0, 0, 5.2), 0.2, label="Aimant néodyme")
    vert = mat("etiquette_ironwolf", (0.55, 0.03, 0.04), 0.1, 0.45)
    lid = [plate(rrect(W, L, 0.3), 0.16, (0, 0, 0.92), P["alu"], face="Z", bevel=0.04),
           ring(4.4, 4.2, 0.03, (0, 2.1, 1.01), P["acier"], "Z", 72),
           plate(rrect(8.6, 9.4, 0.25, (0, -0.6)), 0.03, (0, 0, 1.03), P["blanc"], face="Z"),
           plate(rrect(8.6, 3.4, 0.25, (0, 2.4)), 0.035, (0, 0, 1.035), vert, face="Z"),
           text("IronWolf", 1.55, (0, 2.6, 1.06), P["blanc"], "Z", 0.01),
           text("SEAGATE", 0.55, (0, 1.35, 1.06), P["blanc"], "Z", 0.01, spacing=1.2),
           text("8 TB", 1.3, (-2.2, -1.0, 1.05), P["noir"], "Z", 0.01),
           text("NAS HDD   7200 RPM   256 MB", 0.42, (0, -2.4, 1.05), P["noir"], "Z", 0.01),
           text("ST8000VN004", 0.6, (0, -3.5, 1.05), P["noir"], "Z", 0.01)]
    for x in (-4.6, 4.6):
        for y in (-6.8, 0, 6.8):
            lid.append(cyl(0.24, 0.12, (x, y, 1.04), P["noir"], n=6))
    part("capot", lid, (0, 0, 8.6), 0.0, label="Capot scellé")
    part("electronique", [box((9.4, 9.0, 0.14), (0, -2.4, -1.4), P["pcb"]), box((2, 2, 0.16), (-1, -1.6, -1.52), P["puce"], 0.03),
                          box((1.4, 1.0, 0.16), (2.4, -3.4, -1.52), P["puce"], 0.03),
                          box((4.2, 0.8, 0.5), (-1.0, -7.0, -1.2), P["mat"], 0.05)], (0, 0, -2.6), 0.6,
         label="Carte contrôleur SATA")


# ── Gigabyte B850 AORUS ELITE WIFI7 ────────────────────────────────────────
# Carte vue de face : X vers la droite, Z vers le haut, composants vers -Y.
MB_W, MB_H = 24.4, 30.5
SOCKET = (-1.6, 7.6)


def mobo():
    P = palette()
    P["strie"] = mat("strie", (0.055, 0.058, 0.068), 0.75, 0.36)
    P["trace"] = mat("trace", (0.03, 0.034, 0.038), 0.3, 0.5)
    y = -0.08
    pcb = [box((MB_W, 0.16, MB_H), (0, 0, 0), P["pcb"], 0.03)]
    for i in range(44):
        a = -11 + (i * 7.3) % 22
        b = -14 + (i * 11.7) % 28
        pcb.append(box((0.04 if i % 2 else 2.6, 0.02, 2.6 if i % 2 else 0.04), (a, y - 0.01, b), P["trace"]))
    for x in (-11.5, 3.9, 11.6):
        for z in (14.6, -0.9, -14.6):
            pcb.append(ring(0.36, 0.2, 0.03, (x, y - 0.02, z), P["or"], "Y", 20))
    for i in range(70):
        x, z = -10 + (i * 5.1) % 21, -13.5 + (i * 8.9) % 27
        pcb.append(box((0.22, 0.12, 0.12), (x, y - 0.06, z), P["alu"] if i % 3 else P["puce"]))
    pcb.append(text("B850 AORUS ELITE WIFI7", 0.5, (-1.6, y - 0.03, 3.6), P["blanc"]))
    part("circuit", pcb, (0, 2.5, 0), 0.7, label="PCB 8 couches")
    sx, sz = SOCKET
    so = [plate(rrect(6.0, 6.0, 0.3, (sx, sz)), 0.45, (0, y - 0.2, 0), P["mat"], [rrect(4.1, 4.1, 0.1, (sx, sz))]),
          plate(rrect(5.4, 5.0, 0.3, (sx, sz)), 0.12, (0, y - 0.5, 0), P["acier"], [rrect(3.2, 3.2, 0.15, (sx, sz))], 0.03),
          tube([(sx + 2.9, y - 0.5, sz + 2.6), (sx + 2.9, y - 0.5, sz - 2.8), (sx + 3.3, y - 0.5, sz - 3.0)], 0.07, P["acier"], 2,
               False)]
    for i in range(20):
        for j in range(20):
            so.append(box((0.07, 0.05, 0.07), (sx - 1.9 + i * 0.2, y - 0.1, sz - 1.9 + j * 0.2), P["or"]))
    for s in (-1, 1):
        so.append(box((5.6, 0.9, 0.9), (sx, y - 0.45, sz + s * 4.0), P["noir"], 0.15))
    part("socket", so, (0, -2.5, 0), 0.55, label="Socket AM5", hot="cpu")
    dm = []
    for i in range(4):
        x = 5.2 + i * 0.98
        dm += [box((0.62, 0.85, 14.0), (x, y - 0.42, 7.2), P["noir"] if i % 2 == 0 else P["gris"], 0.05),
               box((0.14, 0.3, 13.4), (x, y - 0.8, 7.2), P["mat"]), box((0.6, 1.5, 0.7), (x, y - 0.75, 14.4), P["noir"], 0.08)]
    part("slots_ram", dm, (0, -2.0, 0), 0.5, label="4 emplacements DDR5", hot="ram")
    ch = []
    for i in range(12):
        ch.append(box((0.95, 0.75, 0.95), (-7.15, y - 0.37, 12.2 - i * 1.02), P["gris"], 0.08))
    for i in range(5):
        ch.append(box((0.95, 0.75, 0.95), (-4.4 + i * 1.08, y - 0.37, 12.6), P["gris"], 0.08))
        ch.append(cyl(0.38, 0.95, (-6.2, y - 0.5, 11.2 - i * 0.9), P["alu"], "Y", 20))
    for i in range(8):
        ch.append(cyl(0.38, 0.95, (-4.7 + i * 0.86, y - 0.5, 11.7), P["alu"], "Y", 20))
    part("vrm", ch, (0, -1.0, 0), 0.6, label="Étage d’alimentation 14+2+2")
    # Radiateurs : bloc de gauche au-dessus des ports, bloc du haut.
    hs = [plate([(-12.0, 14.6), (-8.7, 14.6), (-7.9, 13.2), (-7.9, 1.2), (-9.4, 0.2), (-12.0, 0.2)], 3.0, (0, y - 1.9, 0), P["satin"],
                bevel=0.2),
          plate([(-11.6, 14.0), (-9.3, 14.0), (-8.6, 12.8), (-8.6, 6.5), (-11.6, 9.5)], 0.12, (0, y - 3.45, 0), P["strie"],
                bevel=0.03),
          text("AORUS", 1.15, (-10.1, y - 3.5, 4.6), P["blanc"], rot=(0, -90, 0), shear=0.2)]
    for i in range(5):
        hs.append(box((3.2, 0.06, 0.14), (-10.2, y - 3.45, 1.0 + i * 0.34), P["strie"], rot=(0, 32, 0)))
    part("radiateur_vrm", hs, (-1.5, -6.0, 0), 0.25, label="Dissipateur VRM et capot E/S")
    ht = [plate([(-6.6, 14.9), (3.2, 14.9), (3.2, 13.6), (-6.0, 13.6)], 2.6, (0, y - 1.6, 0), P["satin"], bevel=0.18)]
    for i in range(9):
        ht.append(box((0.12, 2.0, 1.4), (-5.4 + i * 1.0, y - 1.9, 14.3), P["strie"]))
    part("radiateur_haut", ht, (0, -5.0, 1.5), 0.3)
    m2 = [plate([(-7.6, 2.4), (3.6, 2.4), (3.6, 0.4), (-7.6, 0.4)], 0.9, (0, y - 0.75, 0), P["satin"], bevel=0.1)]
    part("bouclier_m2_haut", m2, (0, -4.4, 0), 0.2, label="Dissipateur M.2 PCIe 5.0", hot="ssd")
    pc = [plate(rrect(9.4, 1.0, 0.1, (-2.6, -1.4)), 1.1, (0, y - 0.55, 0), P["acier"], bevel=0.06),
          box((8.8, 0.06, 0.16), (-2.6, y - 1.12, -1.4), P["mat"]), box((0.8, 1.0, 1.0), (2.6, y - 0.6, -1.4), P["mat"], 0.08)]
    part("pcie_x16", pc, (0, -2.6, 0), 0.45, label="PCIe 5.0 x16 renforcé", hot="gpu")
    ar = [plate([(-7.8, -2.8), (7.6, -2.8), (11.6, -5.8), (11.6, -11.8), (-7.8, -11.8)], 0.9, (0, y - 0.75, 0), P["satin"], bevel=0.12)]
    for i in range(9):
        ar.append(plate([(0, 0), (0.42, 0), (3.6 + 0.2, 6.6), (3.6 - 0.1, 6.6)], 0.05, (-6.8 + i * 1.5, y - 1.22, -11.0 + 0.2), P["strie"]))
    ar += [text("AORUS", 2.0, (5.6, y - 1.24, -7.0), P["blanc"], shear=0.25), box((15.2, 0.07, 0.06), (-0.2, y - 1.21, -7.6), P["noir"])]
    part("bouclier_m2_bas", ar, (0, -5.6, -0.5), 0.15, label="Bouclier M.2 et chipset B850")
    lo = [box((9.2, 1.1, 0.75), (-2.6, y - 0.55, -12.6), P["noir"], 0.06), box((9.2, 1.1, 0.75), (-2.6, y - 0.55, -14.0), P["noir"], 0.06)]
    for i in range(6):
        lo.append(cyl(0.32, 0.9, (-10.6 + (i % 2) * 0.9, y - 0.45, -13.6 + (i // 2) * 1.0), P["or"], "Y", 16))
    lo += [cyl(1.0, 0.35, (9.4, y - 0.2, -13.0), P["alu"], "Y", 32)]
    part("slots_bas", lo, (0, -2.2, 0), 0.5)
    cn = [box((0.95, 1.2, 5.2), (11.4, y - 0.6, 4.6), P["mat"], 0.06), box((3.6, 1.2, 0.95), (-9.4 + 2.6, y - 0.6, 14.7), P["mat"], 0.06),
          box((1.8, 1.2, 0.95), (-3.6 - 0.2, y - 0.6, 14.72), P["mat"], 0.06), box((1.0, 1.1, 2.0), (11.6, y - 0.55, 0.4), P["mat"], 0.05)]
    for i in range(2):
        cn.append(box((1.2, 1.2, 1.5), (11.5, y - 0.6, -2.6 - i * 1.7), P["mat"], 0.05))
    for i in range(12):
        for s in (-1, 1):
            cn.append(box((0.2, 0.05, 0.24), (11.4 + s * 0.21, y - 1.22, 2.3 + i * 0.42), P["gris"]))
    part("connecteurs", cn, (2.5, -1.4, 0), 0.5, label="ATX 24 broches, USB-C, SATA")
    io = [box((1.8, 2.2, 1.5), (-11.9, y - 1.2, 13.2 - i * 1.75), P["acier"], 0.05) for i in range(7)]
    for i in range(7):
        io.append(box((0.06, 1.5, 0.35), (-12.82, y - 1.2, 13.45 - i * 1.75), P["mat"]))
        io.append(box((0.06, 1.5, 0.35), (-12.82, y - 1.2, 12.85 - i * 1.75), P["rouge"] if i in (3, 4) else P["mat"]))
    part("ports", io, (-3.6, -1.2, 0), 0.45, label="USB-C, 2.5 GbE, antennes WiFi 7")


# ── be quiet! Shadow Base 800 FX ───────────────────────────────────────────
# Face avant vers +X, vitre vers -Y : on regarde l'interieur de face.
CASE = (55.0, 24.7, 50.3)


def case():
    P = extra(palette())
    P["mesh"] = mat("maille", (0.016, 0.017, 0.02), 0.2, 0.7)
    L, W, H = CASE
    x0, x1 = -L / 2 + 1, L / 2 - 4.5
    y0, y1 = -W / 2 + 0.6, W / 2 - 0.6
    z0, z1 = -H / 2 + 2.4, H / 2 - 2.2
    cx = (x0 + x1) / 2
    fr = [box((x1 - x0, W - 1.2, 0.3), (cx, 0, z0), P["mat"], 0.03), box((x1 - x0, 0.7, 0.9), (cx, y0, z1), P["mat"], 0.05),
          box((x1 - x0, 0.7, 0.9), (cx, y1, z1), P["mat"], 0.05)]
    for x in (x0 + 0.3, x1 - 0.3):
        for y in (y0, y1):
            fr.append(box((0.8, 0.8, z1 - z0), (x, y, (z0 + z1) / 2), P["mat"], 0.05))
    # Plateau de carte mere, avec ses passages de cables.
    tray = [rrect(2.4, 8.5, 1.0, (9.8, 9.0)), rrect(2.4, 8.5, 1.0, (9.8, -3.0)), rrect(9, 11, 1.0, (-13.5, 9.5))]
    fr.append(plate([(x0, z0), (x1, z0), (x1, z1), (x0, z1)], 0.14, (0, 5.2, 0), P["mat"], tray))
    part("ossature", fr, (0, 0, 0), 0.6, label="Châssis E-ATX")
    fan_c = (x0 + 0.15, -1.6, 13.6)
    slots = [rrect(1.5, 11.4, 0.1, (-7.0 + 3.1, 0)) for _ in ()]
    back = plate([(-(W - 1.2) / 2, z0), ((W - 1.2) / 2, z0), ((W - 1.2) / 2, z1), (-(W - 1.2) / 2, z1)], 0.14, (x0, 0, 0), P["mat"],
                 [circle(6.6, (fan_c[1], fan_c[2]), 48), [(-4.6, -23), (4.2 + 4, -23), (8.2, -14.4), (-4.6, -14.4)],
                  [(0.6, 4.4), (4.9, 4.4), (4.9, 20.6), (0.6, 20.6)][:0] or rrect(0.5, 0.5, 0.1, (10.5, 21.5))] + slots, face="X")
    bk = [back]
    for i in range(8):
        bk.append(box((0.16, 11.5, 1.6), (x0 - 0.1, -2.6, 3.2 - i * 2.03), P["gris"], 0.03))
    part("arriere", bk, (-8, 0, 0), 0.4, label="Panneau arrière")
    # Facade en maille, encadree de deux filets lumineux.
    fx = L / 2 - 2.4
    fa = []
    hx = []
    for j in range(40):
        z = -21.0 + j * 1.07
        for i in range(16):
            hx.append(rrect(0.52, 0.74, 0.12, (-8.0 + i * 1.066, z), 1))
    fa.append(plate(rrect(17.4, 44.4, 0.6), 0.16, (fx + 1.5, 0, 0), P["mesh"], hx, face="X"))
    for s in (-1, 1):
        fa.append(plate([(0, 0), (4.0, 0), (4.0, 1.3), (1.6, 2.9), (0, 2.9)][:0] or [
            (fx - 1.6, s * 12.2), (fx + 0.4, s * 12.2), (fx + 1.9, s * 9.6), (fx + 1.9, s * 8.7), (fx - 1.6, s * 8.7)], 47.6, (0, 0, 0),
            P["satin"], face="Z", bevel=0.12))
    fa += [box((3.5, 17.6, 1.7), (fx + 0.15, 0, 22.95), P["satin"], 0.1), box((3.5, 17.6, 1.7), (fx + 0.15, 0, -22.95), P["satin"], 0.1),
           box((0.12, 3.6, 0.95), (fx + 1.66, 0, -19.8), P["blanc"], 0.05),
           text("be quiet!", 0.72, (fx + 1.74, 0, -19.8), P["noir"], "X")]
    part("facade", fa, (17, 0, 0), 0.1, label="Façade en maille filtrée")
    part("filets", [box((0.16, 0.3, 45.6), (fx + 1.75, s * 9.15, 0), P["led"], 0.05) for s in (-1, 1)], (17, 0, 0), 0.1, led=1)
    tp = [plate(rrect(L - 6.5, W - 0.6, 1.0, (-1.5, 0)), 0.9, (0, 0, H / 2 - 1.3), P["satin"], [rrect(38, 16.4, 0.8, (-3.4, 0))], 0.12,
                face="Z")]
    for i in range(52):
        tp.append(box((0.24, 16.4, 0.12), (-22.1 + i * 0.735, 0, H / 2 - 1.3), P["mesh"]))
    for i in range(18):
        tp.append(box((38, 0.12, 0.1), (-3.4, -8.0 + i * 0.94, H / 2 - 1.36), P["mesh"]))
    tp += [box((3.0, 2.0, 0.25), (22, 0, H / 2 - 0.85), P["acier"], 0.08), box((0.7, 1.3, 0.1), (22, 4, H / 2 - 0.82), P["mat"]),
           box((0.7, 1.3, 0.1), (22, -4, H / 2 - 0.82), P["mat"]), box((0.5, 0.95, 0.1), (22, -6.2, H / 2 - 0.82), P["mat"])]
    part("toit", tp, (0, 0, 13), 0.15, label="Toit aéré")
    vt = [plate(rrect(x1 - x0 + 1.2, z1 - z0 + 2.2, 0.5, (cx, 0.1)), 0.4, (0, -W / 2 + 0.2, 0), P["verre"])]
    part("vitre", vt, (0, -26, 0), 0.0, label="Verre trempé teinté", glass=1)
    vb = [plate(rrect(x1 - x0 + 1.25, z1 - z0 + 2.25, 0.5, (cx, 0.1)), 0.06, (0, -W / 2 + 0.42, 0), P["noir"],
                [rrect(x1 - x0 - 1.6, z1 - z0 - 0.6, 0.4, (cx, 0.1))])]
    part("vitre_cadre", vb, (0, -26, 0), 0.0)
    part("flanc", [plate(rrect(x1 - x0 + 1.2, z1 - z0 + 2.2, 0.5, (cx, 0.1)), 0.3, (0, W / 2 - 0.2, 0), P["mat"], bevel=0.06)], (0, 12, 0), 0.3,
         label="Panneau insonorisé")
    # Carenage d'alimentation
    cr = [box((x1 - x0 - 3.0, 17.4, 0.25), (cx - 1.4, -3.4, -12.9), P["satin"], 0.05),
          box((x1 - x0 - 3.0, 0.25, 9.6), (cx - 1.4, y0 + 0.5, -17.8), P["satin"], 0.05)]
    for i in range(9):
        cr.append(box((0.35, 8, 0.05), (4 + i * 1.1, -3.4, -12.75), P["mat"]))
    cr.append(text("be quiet!", 1.7, (7, y0 + 0.34, -18.4), P["gris"]))
    part("carenage", cr, (0, -13, -1), 0.25, label="Carénage d’alimentation")
    pt = []
    for x in (-19, 17):
        pt.append(box((8, W - 1.5, 1.7), (x, 0, -H / 2 + 1.2), P["satin"], 0.35))
        pt.append(box((7, W - 3, 0.4), (x, 0, -H / 2 + 0.2), P["mat"], 0.1))
    part("pieds", pt, (0, 0, -5), 0.5)


PIECES = {"gpu_rtx5080": gpu, "cpu_9950x3d": cpu, "ram_trident_z5": ram, "aio_ryuo4": aio, "psu_strix_1000p": psu,
          "ssd_990_evo_plus": ssd, "hdd_ironwolf": hdd, "mobo_b850_aorus": mobo, "case_shadow_base": case, "fan_140": fan}
