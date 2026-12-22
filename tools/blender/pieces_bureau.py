"""Peripheriques et objets de jeu : clavier, souris, manette, ecran, baton."""

import math

import bpy
from mathutils import Vector
from mathutils.geometry import delaunay_2d_cdt

from lib import (_finish, box, circle, cyl, join, lathe, mat, palette, part, plate, ring, rrect, surface,
                 text, torus, tube)

U = 1.905  # pas d'une touche

# (code clavier, legende AZERTY, largeur). None = espace vide.
ROWS = [
    [("Escape", "esc", 1), (None, "", .25), ("F1", "F1", 1), ("F2", "F2", 1), ("F3", "F3", 1), ("F4", "F4", 1),
     (None, "", .25), ("F5", "F5", 1), ("F6", "F6", 1), ("F7", "F7", 1), ("F8", "F8", 1), (None, "", .25),
     ("F9", "F9", 1), ("F10", "F10", 1), ("F11", "F11", 1), ("F12", "F12", 1), (None, "", .5),
     ("Delete", "suppr", 1), ("PageUp", "pg up", 1), ("PageDown", "pg dn", 1)],
    [("Backquote", "²", 1), ("Digit1", "&", 1), ("Digit2", "é", 1), ("Digit3", '"', 1), ("Digit4", "'", 1),
     ("Digit5", "(", 1), ("Digit6", "-", 1), ("Digit7", "è", 1), ("Digit8", "_", 1), ("Digit9", "ç", 1),
     ("Digit0", "à", 1), ("Minus", ")", 1), ("Equal", "=", 1), ("Backspace", "retour", 2), (None, "", .25),
     ("NumLock", "num", 1), ("NumpadDivide", "/", 1), ("NumpadMultiply", "*", 1), ("NumpadSubtract", "-", 1)],
    [("Tab", "tab", 1.5), ("KeyQ", "A", 1), ("KeyW", "Z", 1), ("KeyE", "E", 1), ("KeyR", "R", 1), ("KeyT", "T", 1),
     ("KeyY", "Y", 1), ("KeyU", "U", 1), ("KeyI", "I", 1), ("KeyO", "O", 1), ("KeyP", "P", 1),
     ("BracketLeft", "^", 1), ("BracketRight", "$", 1), ("Enter", "entrée", 1.5), (None, "", .25),
     ("Numpad7", "7", 1), ("Numpad8", "8", 1), ("Numpad9", "9", 1), ("NumpadAdd", "+", 1)],
    [("CapsLock", "maj", 1.75), ("KeyA", "Q", 1), ("KeyS", "S", 1), ("KeyD", "D", 1), ("KeyF", "F", 1),
     ("KeyG", "G", 1), ("KeyH", "H", 1), ("KeyJ", "J", 1), ("KeyK", "K", 1), ("KeyL", "L", 1),
     ("Semicolon", "M", 1), ("Quote", "ù", 1), ("Backslash", "*", 1), (None, "", 1.5),
     ("Numpad4", "4", 1), ("Numpad5", "5", 1), ("Numpad6", "6", 1), (None, "", 1)],
    [("ShiftLeft", "shift", 1.25), ("IntlBackslash", "<", 1), ("KeyZ", "W", 1), ("KeyX", "X", 1),
     ("KeyC", "C", 1), ("KeyV", "V", 1), ("KeyB", "B", 1), ("KeyN", "N", 1), ("KeyM", ",", 1), ("Comma", ";", 1),
     ("Period", ":", 1), ("Slash", "!", 1), ("ShiftRight", "shift", 1.75), ("ArrowUp", "↑", 1), (None, "", .25),
     ("Numpad1", "1", 1), ("Numpad2", "2", 1), ("Numpad3", "3", 1), ("NumpadEnter", "ent", 1)],
    [("ControlLeft", "ctrl", 1.25), ("MetaLeft", "win", 1.25), ("AltLeft", "alt", 1.25), ("Space", "", 6.25),
     ("AltRight", "alt gr", 1), ("Fn", "fn", 1), ("ControlRight", "ctrl", 1), ("ArrowLeft", "←", 1),
     ("ArrowDown", "↓", 1), ("ArrowRight", "→", 1), (None, "", .25), ("Numpad0", "0", 2), ("NumpadDecimal", ".", 1),
     (None, "", 1)],
]


def keycap(w, d, h, m):
    """Capuchon sculpte : base large, dessus plus etroit et creuse."""
    def r(sx, sy, rad):
        return rrect(sx, sy, rad, k=3)
    levels = [(w, d, .12, 0), (w - .06, d - .06, .14, h * .5), (w - .42, d - .40, .22, h * .96), (w - .56, d - .54, .2, h),
              ((w - .56) * .5, (d - .54) * .5, .12, h - .05)]
    v, f = [], []
    n = 16
    for sx, sy, rad, z in levels:
        v += [(x, y + (z / h) * .10, z) for x, y in r(sx, sy, rad)]
    for i in range(len(levels) - 1):
        f += [(i * n + j, i * n + (j + 1) % n, (i + 1) * n + (j + 1) % n, (i + 1) * n + j) for j in range(n)]
    f.append(tuple(range((len(levels) - 1) * n, len(levels) * n)))
    me = bpy.data.meshes.new("cap")
    me.from_pydata(v, [], f)
    return _finish(me, m, 40)


def keyboard():
    P = palette()
    cap_a = mat("touche", (0.055, 0.058, 0.066), 0.0, 0.62)
    cap_b = mat("touche_sombre", (0.016, 0.017, 0.02), 0.0, 0.6)
    leg = mat("legende", (0.8, 0.85, 0.9), 0.0, 0.5, (0.4, 0.8, 1.0), 1.6)
    W, D = 38.2, 13.6
    x0 = -W / 2 + 0.95
    corps = [plate(rrect(W, D, 0.7), 1.5, (0, 0, 0.75), mat("chassis_alu", (0.11, 0.115, 0.125), 0.9, 0.38), face="Z", bevel=0.18),
             plate(rrect(W - 1.2, D - 1.3, 0.3), 0.3, (0, 0, 1.45), P["mat"], face="Z"),
             box((W - 2, 0.12, 0.05), (0, -D / 2 + 0.02, 0.8), P["gris"])]
    part("corps", corps, (0, 0, -1.6), 0.6, label="Châssis en aluminium")
    part("retro", [plate(rrect(W - 1.7, D - 1.7, 0.2), 0.04, (0, 0, 1.63), P["led"], face="Z")], (0, 0, 0), 0.5, led=1)
    y = D / 2 - 1.45
    for r, row in enumerate(ROWS):
        x = x0
        zt = 1.72 + [0.42, 0.3, 0.16, 0.06, 0.04, 0.08][r]
        for code, s, w in row:
            if code:
                dark = code in ("Escape", "Enter", "Space") or w > 1 or code.startswith(("Arrow", "Alt", "Fn", "Control")) or r == 0
                o = [keycap(w * U - 0.1, U - 0.1, 0.92, cap_b if dark else cap_a)]
                if s:
                    big = len(s) == 1
                    o.append(text(s, 0.62 if big else 0.36, (0, 0.10, 0.9), leg, "Z", 0.05))
                k = join(o)
                k.data.transform(__import__("mathutils").Matrix.Translation((x + w * U / 2, y, zt)))
                cx = x + w * U / 2
                part("touche_" + code, [k], (0, 0, 2.6), 0.1 + 0.4 * (cx + W / 2) / W, origin=(cx, y, zt), key=code, w=w)
            x += w * U
        y -= U + (0.35 if r == 0 else 0)
    ex, ey = W / 2 - 2.05, D / 2 - 1.45
    part("oled_cadre", [box((3.2, 1.9, 0.9), (ex, ey, 1.95), P["noir"], 0.12), cyl(0.36, 1.7, (W / 2 - 0.35, ey, 2.0), P["gris"], "Y", 24,
                                                                              bevel=0.05)], (0, 0, 1.5), 0.6)
    part("oled", [plate(rrect(2.6, 1.5, 0.1), 0.02, (ex - 0.1, ey, 2.42), P["ecran"], face="Z")], (0, 0, 1.5), 0.6, screen=1,
         label="Écran OLED tactile")
    rp = [plate(rrect(W, 8.0, 0.8, (0, -D / 2 - 4.4)), 1.5, (0, 0, 0.75), P["mat"], face="Z", bevel=0.35)]
    part("repose", rp, (0, -3, 0), 0.7, label="Repose-poignet")


# ── Logitech G502 X Plus ───────────────────────────────────────────────────
def mouse_pt(u, v, off=0.0):
    """Coque de la souris : u de l'avant (0) a l'arriere (1), v du flanc droit
    (0) au flanc gauche (1) en passant par le dessus."""
    L = 13.1
    y = -L / 2 + L * u
    s = math.sin(math.pi * min(max(u, 0.0), 1.0) ** 0.78)
    halfr = 2.75 + 0.95 * u + 0.30 * s - 2.1 * max(0, u - 0.80) ** 1.4 * 4.6
    halfl = 2.75 + 1.00 * u + 0.35 * s - 2.1 * max(0, u - 0.80) ** 1.4 * 4.6
    top = 1.55 + 2.55 * math.sin(math.pi * min(1, (u * 0.86 + 0.02)) ** 0.92) - 1.9 * max(0, u - 0.86) ** 1.3 * 7
    a = math.pi * v
    c, sn = math.cos(a), math.sin(a)
    ex = 0.62
    x = math.copysign(abs(c) ** ex, c) * (halfr if c > 0 else halfl)
    z = 0.28 + max(top, 0.3) * abs(sn) ** 0.66
    if c < 0:  # flanc gauche : creux du pouce puis aile
        low = (1 - abs(sn)) ** 1.6
        g = math.exp(-((u - 0.52) / 0.22) ** 2)
        x -= 1.65 * low * g
        mid = math.exp(-((abs(sn) - 0.45) / 0.22) ** 2)
        x += 0.75 * mid * g
    d = Vector((x / 3.5, 0, (z - 0.8) / 2.4)).normalized() * off
    return (x + d.x, y, z + d.z)


def shell(u0, u1, v0, v1, off, m, thick=0.16, nu=26, nv=26):
    """Morceau de coque decoupe dans la surface : les panneaux epousent la forme."""
    def bound(f, t):
        return f(t) if callable(f) else f
    def fn(p, q):
        v = bound(v0, p) + (bound(v1, p) - bound(v0, p)) * q
        a, b = bound(u0, v), bound(u1, v)
        return mouse_pt(a + (b - a) * p, v, off)
    return surface(fn, nu, nv, m, thick=thick, smooth=50)


def mouse():
    P = palette()
    grip = mat("grip", (0.014, 0.014, 0.016), 0.0, 0.9)
    peau = mat("coque", (0.028, 0.029, 0.033), 0.05, 0.48)
    lustre = mat("lustre", (0.012, 0.012, 0.014), 0.2, 0.16)
    base = [shell(0.02, 0.985, 0.0, 1.0, -0.22, lustre, 0.1, 40, 48),
            plate([(mouse_pt(u, 0)[0] * 0.97, mouse_pt(u, 0)[1]) for u in [i / 24 for i in range(1, 24)]]
                  + [(mouse_pt(u, 1)[0] * 0.97, mouse_pt(u, 1)[1]) for u in [i / 24 for i in range(23, 0, -1)]],
                  0.4, (0, 0, 0.22), P["mat"], face="Z")]
    part("base", base, (0, 0, -1.6), 0.6, label="Châssis allégé, 106 g")
    part("clic_droit", [shell(0.0, 0.545, 0.17, 0.455, 0.04, peau)], (1.2, -1.4, 3.4), 0.1, btn="droit", label="LIGHTFORCE")
    part("clic_gauche", [shell(0.0, 0.545, 0.545, 0.80, 0.04, peau)], (-1.2, -1.4, 3.4), 0.1, btn="gauche")
    part("dos", [shell(0.565, 0.985, 0.17, 0.83, 0.04, peau, nu=22, nv=40)], (0, 1.6, 3.6), 0.2)
    lv = lambda v: 0.70 + 0.22 * abs(v - 0.5) * 2
    for i in range(8):
        a, b = 0.23 + i * 0.0675, 0.23 + (i + 1) * 0.0675 - 0.004
        part(f"led_{i}", [shell(lambda v: lv(v) - 0.012, lambda v: lv(v) + 0.012, a, b, 0.075, P["led"], 0.05, 3, 6)], (0, 1.6, 3.9), 0.2,
             led=1, seg=i)
    part("flanc_droit", [shell(0.06, 0.95, 0.015, 0.155, 0.04, grip, nu=30, nv=12)], (3, 0, 0.4), 0.3, label="Grip")
    part("flanc_gauche", [shell(0.06, 0.95, 0.885, 0.985, 0.04, grip, nu=30, nv=12)], (-3, 0, 0.4), 0.3)
    part("g4", [shell(0.40, 0.555, 0.815, 0.868, 0.24, lustre, 0.3, 10, 6)], (-3.4, 0, 1.6), 0.25, btn="g4")
    part("g5", [shell(0.57, 0.735, 0.815, 0.868, 0.24, lustre, 0.3, 10, 6)], (-3.4, 0, 1.6), 0.25, btn="g5")
    part("sniper", [shell(0.27, 0.385, 0.850, 0.915, 0.26, P["gris"], 0.3, 10, 6)], (-3.6, 0, 1.0), 0.25, btn="sniper")
    part("g7", [shell(0.10, 0.205, 0.808, 0.850, 0.14, lustre, 0.2, 8, 5)], (-2.6, 0, 2.4), 0.25, btn="g7")
    part("g8", [shell(0.215, 0.325, 0.808, 0.845, 0.14, lustre, 0.2, 8, 5)], (-2.6, 0, 2.4), 0.25, btn="g8")
    part("arete", [shell(0.06, 0.555, 0.462, 0.538, 0.0, lustre, nu=20, nv=8)], (0, 0, 2.6), 0.15)
    wx, wy, wz = mouse_pt(0.20, 0.5)
    ro = [cyl(1.12, 0.62, (0, wy, wz - 0.42), P["mat"], "X", 40, bevel=0.06), ring(1.17, 0.95, 0.2, (0, wy, wz - 0.42), P["acier"], "X", 48)]
    for i in range(24):
        a = 2 * math.pi * i / 24
        ro.append(box((0.66, 0.08, 0.1), (0, wy + 1.13 * math.cos(a), wz - 0.42 + 1.13 * math.sin(a)), P["gris"],
                      rot=(math.degrees(a), 0, 0)))
    part("molette", ro, (0, -1, 4.6), 0.05, origin=(0, wy, wz - 0.42), btn="molette", label="Molette libre ou crantée")
    for n, u in (("g9", 0.36), ("dpi", 0.45)):
        x, yy, z = mouse_pt(u, 0.5)
        part(n, [box((0.62, 0.8, 0.26), (0, yy, z + 0.02), P["gris"], 0.09, rot=(12, 0, 0))], (0, 0, 3.6), 0.12, btn=n)
    gx, gy, gz = mouse_pt(0.87, 0.5)
    part("logo", [text("G", 1.2, (0, 0, 0), P["acier"], "Z", 0.04)], (0, 1.6, 3.6), 0.2)
    from lib import _objs
    o = _objs[-1]
    o.location = (0, gy - 0.2, gz + 0.13)
    o.data.transform(__import__("mathutils").Matrix.Rotation(math.radians(-33), 4, "X"))


# ── Manette Xbox ───────────────────────────────────────────────────────────
def spline(pts, k=8):
    out, n = [], len(pts)
    for i in range(n):
        p0, p1, p2, p3 = (Vector(pts[(i + d) % n]) for d in (-1, 0, 1, 2))
        for j in range(k):
            t = j / k
            out.append(tuple(0.5 * (2 * p1 + (p2 - p0) * t + (2 * p0 - 5 * p1 + 4 * p2 - p3) * t * t
                                    + (3 * p1 - p0 - 3 * p2 + p3) * t ** 3)))
    return out


def seg_dist(p, a, b):
    ab, ap = (b[0] - a[0], b[1] - a[1]), (p[0] - a[0], p[1] - a[1])
    t = max(0, min(1, (ap[0] * ab[0] + ap[1] * ab[1]) / (ab[0] ** 2 + ab[1] ** 2 + 1e-9)))
    return math.hypot(ap[0] - ab[0] * t, ap[1] - ab[1] * t)


def inside(p, poly):
    c, j = False, len(poly) - 1
    for i in range(len(poly)):
        (xi, yi), (xj, yj) = poly[i], poly[j]
        if (yi > p[1]) != (yj > p[1]) and p[0] < (xj - xi) * (p[1] - yi) / (yj - yi) + xi:
            c = not c
        j = i
    return c


PAD_HALF = [(0, 4.55), (2.2, 4.7), (4.2, 4.95), (5.9, 4.6), (7.0, 3.1), (7.55, 0.6), (7.75, -2.2), (7.3, -4.6), (6.1, -5.3), (4.9, -4.3),
            (3.7, -2.5), (2.3, -1.75), (0, -1.65)]


def pad_height(x, z, d):
    k = min(d / 2.5, 1)
    h = 2.3 * math.sqrt(max(0, 1 - (1 - k) ** 2))
    return h * (1 - 0.05 * max(0, -z))


def gamepad():
    P = palette()
    coque = mat("carbone", (0.02, 0.021, 0.024), 0.0, 0.52)
    dessous = mat("carbone_grain", (0.013, 0.013, 0.015), 0.0, 0.85)
    poly = spline(PAD_HALF + [(-x, z) for x, z in reversed(PAD_HALF[1:-1])], 7)
    pts = list(poly)
    n = len(poly)
    step = 0.30
    i = -8.2
    while i < 8.3:
        j = -5.6
        while j < 5.2:
            if inside((i, j), poly) and min(seg_dist((i, j), poly[q], poly[(q + 1) % n]) for q in range(n)) > step * 0.55:
                pts.append((i, j))
            j += step
        i += step
    v2, _, tri, *_ = delaunay_2d_cdt([Vector(p) for p in pts], [(q, (q + 1) % n) for q in range(n)], [], 1, 1e-5)
    dist = [min(seg_dist(p, poly[q], poly[(q + 1) % n]) for q in range(n)) for p in v2]

    def face(sign, scale, m, name, ex, order, **kw):
        me = bpy.data.meshes.new(name)
        me.from_pydata([(p[0], sign * pad_height(p[0], p[1], d) * scale, p[1]) for p, d in zip(v2, dist)], [], [tuple(t) for t in tri])
        return part(name, [_finish(me, m, 70)], ex, order, **kw)

    face(-1, 0.86, coque, "coque_avant", (0, -5, 0), 0.2, label="Coque Carbon Black")
    face(1, 1.0, dessous, "coque_arriere", (0, 4, 0), 0.4, label="Poignées texturées")

    def top(x, z):
        d = min(seg_dist((x, z), poly[q], poly[(q + 1) % n]) for q in range(n))
        return -pad_height(x, z, d) * 0.86

    ex = (0, -8.5, 0)
    for name, x, z in (("stick_g", -4.55, 2.35), ("stick_d", 2.35, -0.05)):
        y = top(x, z)
        part(name + "_puits", [lathe([(1.42, 0.25), (1.42, -0.12), (1.22, -0.2), (1.12, 0.5)], (x, y, z), P["noir"], "Y", 40)], (0, -5, 0), 0.2)
        st = [cyl(0.5, 1.1, (x, y - 0.35, z), P["mat"], "Y", 24), lathe([(0, -1.02), (0.6, -1.0), (0.78, -1.16), (0.98, -1.1), (1.02, -0.9),
                                                                    (0.9, -0.76), (0, -0.74)], (x, y, z), P["mat"], "Y", 40)]
        part(name, st, ex, 0.1, origin=(x, y + 0.5, z), pad=name, label="Joysticks" if name == "stick_g" else "")
    for n_, x, z, c in (("A", 4.55, 1.2, (0.35, 0.85, 0.25)), ("B", 5.75, 2.4, (0.9, 0.15, 0.12)), ("X", 3.35, 2.4, (0.15, 0.45, 0.95)),
                        ("Y", 4.55, 3.6, (0.95, 0.75, 0.1))):
        y = top(x, z)
        o = [lathe([(0, -0.42), (0.36, -0.40), (0.52, -0.28), (0.54, 0.3), (0, 0.3)], (x, y, z), P["noir"], "Y", 32),
             text(n_, 0.62, (x, y - 0.43, z), mat("lettre_" + n_, c, 0.0, 0.4, c, 1.2), "Y", 0.03)]
        part("btn_" + n_, o, ex, 0.12, origin=(x, y, z), pad=n_)
    x, z = -2.35, -0.05
    y = top(x, z)
    part("croix", [lathe([(0, -0.2), (0.75, -0.24), (1.15, -0.42), (1.22, -0.3), (1.22, 0.3), (0, 0.3)], (x, y, z), P["noir"], "Y", 40),
                   box((0.62, 0.3, 2.1), (x, y - 0.38, z), P["satin"], 0.1), box((2.1, 0.3, 0.62), (x, y - 0.38, z), P["satin"], 0.1)], ex, 0.12,
         origin=(x, y, z), pad="croix", label="Croix hybride")
    y = top(0, 3.55)
    part("guide", [lathe([(0, -0.14), (0.62, -0.1), (0.72, 0.1), (0, 0.1)], (0, y, 3.6), P["satin"], "Y", 40),
                   text("X", 0.95, (0, y - 0.15, 3.6), mat("guide_led", (0.9, 0.9, 0.9), 0, 0.4, (1, 1, 1), 1.6), "Y", 0.02)], ex, 0.12, pad="guide")
    for n_, x, z in (("vue", -1.15, 2.35), ("menu", 1.15, 2.35), ("partage", 0, 1.55)):
        y = top(x, z)
        part(n_, [lathe([(0, -0.16), (0.24, -0.14), (0.3, 0.1), (0, 0.1)], (x, y, z), P["gris"], "Y", 24)], ex, 0.12, origin=(x, y, z), pad=n_)
    for s, a, b in ((-1, "LB", "LT"), (1, "RB", "RT")):
        q = [(s * 1.3, 4.35), (s * 4.2, 4.62), (s * 6.3, 3.95), (s * 6.6, 4.6), (s * 5.6, 5.45), (s * 3.4, 5.55), (s * 1.3, 5.1)]
        part(a, [plate(q, 1.5, (0, -0.15, 0), mat("laque", (0.01, 0.01, 0.012), 0.1, 0.12), bevel=0.2)], (s * 1.2, -1, 4), 0.25, pad=a)
        g = [surface(lambda u, v, s=s: (s * (3.55 + 2.0 * v), 0.6 + 2.6 * math.sin(u * 1.5), 5.35 - 2.6 * (1 - math.cos(u * 1.5)) + 0.25 * math.sin(
            math.pi * v)), 10, 10, P["mat"], 0.35)]
        part(b, g, (s * 1.2, 2, 5), 0.3, origin=(s * 4.5, 0.6, 5.2), pad=b, label="Gâchettes à impulsion" if s < 0 else "")


# ── iiyama G-Master GB2771UHSU Red Eagle ───────────────────────────────────
def monitor():
    P = palette()
    W, H = 61.4, 36.0
    zc = 30.0
    part("dalle", [plate(rrect(W, H, 0.4), 1.5, (0, 0.75, zc), P["mat"], bevel=0.12), box((W, 1.2, 1.7), (0, 0.2, zc - H / 2 - 0.4), P["satin"], 0.12),
                   text("iiyama", 0.8, (0, -0.45, zc - H / 2 - 0.4), P["blanc"]), box((22, 3.4, 20), (0, 2.8, zc - 1), P["mat"], 0.8),
                   box((0.5, 0.2, 9), (-9.5, 4.55, zc + 1), P["rouge"], rot=(0, 24, 0)), box((0.5, 0.2, 9), (9.5, 4.55, zc + 1), P["rouge"],
                                                                                       rot=(0, -24, 0))], (0, 0, 0), 0.3)
    part("ecran", [box((59.7, 0.04, 33.6), (0, -0.03, zc + 0.5), P["ecran"])], (0, -10, 0), 0.1, screen=1, label="Dalle IPS 4K")
    part("pied", [box((6.0, 2.4, 33), (0, 6.0, 17.2), P["satin"], 0.5), box((1.6, 0.2, 14), (0, 4.75, 9.5), P["rouge"], 0.05),
                  plate([(-13, 13), (-11, 13.6), (11, 13.6), (13, 13), (9, -7.5), (5, -8.6), (-5, -8.6), (-9, -7.5)], 1.0, (0, 0, 0.5), P["satin"], face="Z",
                        bevel=0.2)], (0, 8, 0), 0.5, label="Pied réglable, pivot")


# ── Ruyi Jingu Bang ────────────────────────────────────────────────────────
def staff():
    P = palette()
    fer = mat("fer_noir", (0.045, 0.022, 0.018), 0.85, 0.42)
    dore = mat("or_patine", (0.78, 0.45, 0.12), 1.0, 0.3)
    braise = mat("braise", (1, 0.4, 0.08), 0.0, 0.4, (1, 0.32, 0.04), 4.0)
    L = 60.0
    fu = [cyl(1.5, L, (0, 0, 0), fer, n=40)]
    for i in range(3):
        a0 = i * 2 * math.pi / 3
        fu.append(tube([(1.52 * math.cos(a0 + t * 0.32), 1.52 * math.sin(a0 + t * 0.32), -L / 2 + L * t / 40) for t in range(41)], 0.12, dore, 2))
    part("fut", fu, (0, 0, 0), 0.5, origin=(0, 0, 0))
    gl = [text(c, 2.0, (0, -1.56, z), braise, "Y", 0.06) for c, z in ()]
    for i in range(13):
        gl.append(box((0.9, 0.08, 0.16), (0, -1.53, -18 + i * 3.0), braise))
        gl.append(box((0.16, 0.08, 1.5), (0.3 if i % 2 else -0.3, -1.53, -17.4 + i * 3.0), braise))
        gl.append(box((0.55, 0.08, 0.14), (0.1 if i % 3 else -0.2, -1.53, -16.6 + i * 3.0), braise))
    part("runes", gl, (0, 0, 0), 0.5, origin=(0, 0, 0))
    prof = [(0, 0), (1.62, 0), (2.05, 0.4), (2.05, 1.2), (1.7, 1.5), (1.7, 2.2), (2.3, 2.7), (2.3, 3.6), (1.85, 4.0), (1.85, 9.0), (2.35, 9.5),
            (2.6, 10.4), (2.35, 11.3), (1.9, 11.7), (1.9, 12.6), (2.2, 13.0), (2.0, 13.8), (1.0, 14.3), (0, 14.4)]
    for name, s in (("embout_haut", 1), ("embout_bas", -1)):
        o = [lathe([(r, s * (L / 2 + z)) for r, z in prof], (0, 0, 0), dore, "Z", 48)]
        for k in range(10):
            a = 2 * math.pi * k / 10
            o.append(torus(0.42, 0.11, (0, 0, 0), dore, "Y", 16, 6))
            m = __import__("mathutils").Matrix
            o[-1].data.transform(m.Rotation(a, 4, "Z") @ m.Translation((0, -1.9, s * (L / 2 + 6.5))))
        for z in (5.0, 8.2):
            o.append(torus(1.92, 0.12, (0, 0, s * (L / 2 + z)), dore, "Z", 48, 6))
        part(name, o, (0, 0, s * 12), 0.3, origin=(0, 0, s * L / 2))


PIECES = {"kb_azoth_96": keyboard, "mouse_g502x": mouse, "pad_xbox": gamepad, "monitor_red_eagle": monitor, "staff_ruyi": staff}
