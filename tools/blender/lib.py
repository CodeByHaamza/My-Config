"""Petite boite a outils de modelisation : tout le materiel du site est
construit par script, a l'echelle reelle (on ecrit en centimetres, le fichier
exporte est en decimetres).

Repere : X = largeur, Z = haut, -Y = face visible (devient +Z dans three.js).
Chaque piece mobile est un objet nomme qui porte ses consignes d'animation dans
ses proprietes (`ex/ey/ez`, `order`, `spin`) ; le site les lit dans `userData`.
"""

import math
import os

import bmesh
import bpy
from mathutils import Matrix, Vector

SCALE = 0.1  # cm -> dm
_mats = {}
_objs = []

FONT_BOLD = "C:/Windows/Fonts/bahnschrift.ttf"


def reset():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    _mats.clear()
    _objs.clear()


# ── Matieres ───────────────────────────────────────────────────────────────
def mat(name, color=(0.1, 0.1, 0.1), metal=0.0, rough=0.5, emit=None, power=1.0, alpha=1.0):
    if name in _mats:
        return _mats[name]
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    b = m.node_tree.nodes["Principled BSDF"]
    b.inputs["Base Color"].default_value = (*color, 1)
    b.inputs["Metallic"].default_value = metal
    b.inputs["Roughness"].default_value = rough
    if emit:
        b.inputs["Emission Color"].default_value = (*emit, 1)
        b.inputs["Emission Strength"].default_value = power
    if alpha < 1:
        b.inputs["Alpha"].default_value = alpha
        m.surface_render_method = "BLENDED"
    m.use_backface_culling = False
    _mats[name] = m
    return m


def palette():
    """Matieres communes : on les garde identiques d'une piece a l'autre."""
    return {
        "noir": mat("noir", (0.012, 0.013, 0.016), 0.1, 0.55),
        "mat": mat("noir_mat", (0.02, 0.021, 0.025), 0.0, 0.8),
        "satin": mat("noir_satin", (0.03, 0.032, 0.038), 0.6, 0.38),
        "gris": mat("gris_fonce", (0.075, 0.08, 0.092), 0.7, 0.42),
        "acier": mat("acier", (0.55, 0.56, 0.58), 1.0, 0.28),
        "alu": mat("alu", (0.72, 0.73, 0.75), 1.0, 0.35),
        "cuivre": mat("cuivre", (0.85, 0.42, 0.25), 1.0, 0.25),
        "or": mat("or", (0.95, 0.68, 0.25), 1.0, 0.28),
        "pcb": mat("pcb", (0.012, 0.016, 0.018), 0.2, 0.55),
        "puce": mat("puce", (0.018, 0.018, 0.02), 0.1, 0.35),
        "blanc": mat("marquage", (0.8, 0.81, 0.83), 0.0, 0.5),
        "rouge": mat("rouge", (0.7, 0.02, 0.03), 0.1, 0.4),
        "led": mat("led", (0.9, 0.9, 0.9), 0.0, 0.4, (1, 0.1, 0.42), 1.3),
        "ecran": mat("ecran", (0.01, 0.01, 0.012), 0.0, 0.15, (0.05, 0.08, 0.12), 0.5),
        "verre": mat("verre", (0.05, 0.055, 0.065), 0.0, 0.05, alpha=0.22),
    }


# ── Primitives ─────────────────────────────────────────────────────────────
def _finish(mesh, material, smooth=35):
    obj = bpy.data.objects.new(mesh.name, mesh)
    bpy.context.scene.collection.objects.link(obj)
    if material:
        mesh.materials.append(material)
    if smooth:
        mesh.shade_smooth()
        mesh.set_sharp_from_angle(angle=math.radians(smooth))
    return obj


def _place(obj, loc, rot):
    m = Matrix.Translation(Vector(loc))
    if rot:
        e = Matrix.Rotation(math.radians(rot[2]), 4, "Z") @ Matrix.Rotation(
            math.radians(rot[1]), 4, "Y"
        ) @ Matrix.Rotation(math.radians(rot[0]), 4, "X")
        m = m @ e
    obj.data.transform(m)
    return obj


def box(size, loc=(0, 0, 0), m=None, bevel=0.0, seg=2, rot=None):
    me = bpy.data.meshes.new("box")
    bm = bmesh.new()
    bmesh.ops.create_cube(bm, size=1)
    bmesh.ops.scale(bm, vec=size, verts=bm.verts)
    if bevel:
        bmesh.ops.bevel(
            bm, geom=list(bm.edges), offset=min(bevel, min(size) * 0.49), segments=seg,
            profile=0.5, affect="EDGES", clamp_overlap=True,
        )
    bm.to_mesh(me)
    bm.free()
    return _place(_finish(me, m), loc, rot)


AXES = {"Z": None, "Y": (-90, 0, 0), "X": (0, 90, 0)}


def cyl(r, h, loc=(0, 0, 0), m=None, axis="Z", n=40, r2=None, bevel=0.0, rot=None):
    me = bpy.data.meshes.new("cyl")
    bm = bmesh.new()
    bmesh.ops.create_cone(
        bm, cap_ends=True, segments=n, radius1=r, radius2=r if r2 is None else r2, depth=h
    )
    if bevel:
        edges = [e for e in bm.edges if len(e.link_faces) == 2
                 and any(len(f.verts) > 4 for f in e.link_faces)]
        bmesh.ops.bevel(bm, geom=edges, offset=bevel, segments=2, affect="EDGES",
                        clamp_overlap=True)
    bm.to_mesh(me)
    bm.free()
    return _place(_place(_finish(me, m), (0, 0, 0), AXES[axis]), loc, rot)


def lathe(profile, loc=(0, 0, 0), m=None, axis="Z", n=48):
    """Tourne un profil [(rayon, hauteur), ...] autour de l'axe."""
    me = bpy.data.meshes.new("lathe")
    v, f = [], []
    k = len(profile)
    for i in range(n):
        a = 2 * math.pi * i / n
        v += [(r * math.cos(a), r * math.sin(a), z) for r, z in profile]
    for i in range(n):
        j = (i + 1) % n
        f += [(i * k + p, j * k + p, j * k + p + 1, i * k + p + 1) for p in range(k - 1)]
    me.from_pydata(v, [], f)
    bm = bmesh.new()
    bm.from_mesh(me)
    bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=1e-4)
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    bm.to_mesh(me)
    bm.free()
    return _place(_place(_finish(me, m), (0, 0, 0), AXES[axis]), loc, None)


def ring(r_out, r_in, h, loc=(0, 0, 0), m=None, axis="Z", n=64):
    p = [(r_in, -h / 2), (r_out, -h / 2), (r_out, h / 2), (r_in, h / 2), (r_in, -h / 2)]
    return lathe(p, loc, m, axis, n)


def torus(r, t, loc=(0, 0, 0), m=None, axis="Z", n=64, k=8):
    p = [(r + t * math.cos(2 * math.pi * i / k), t * math.sin(2 * math.pi * i / k))
         for i in range(k + 1)]
    return lathe(p, loc, m, axis, n)


def circle(r, c=(0, 0), n=48):
    return [(c[0] + r * math.cos(2 * math.pi * i / n), c[1] + r * math.sin(2 * math.pi * i / n))
            for i in range(n)]


def rrect(w, h, r, c=(0, 0), k=5):
    pts = []
    for cx, cy, a0 in ((w / 2 - r, h / 2 - r, 0), (-w / 2 + r, h / 2 - r, 90),
                       (-w / 2 + r, -h / 2 + r, 180), (w / 2 - r, -h / 2 + r, 270)):
        for i in range(k + 1):
            a = math.radians(a0 + 90 * i / k)
            pts.append((c[0] + cx + r * math.cos(a), c[1] + cy + r * math.sin(a)))
    return pts


def _curve_mesh(cu, material, smooth=35):
    tmp = bpy.data.objects.new("tmp", cu)
    bpy.context.scene.collection.objects.link(tmp)
    dg = bpy.context.evaluated_depsgraph_get()
    me = bpy.data.meshes.new_from_object(tmp.evaluated_get(dg))
    bpy.data.objects.remove(tmp)
    me.materials.clear()
    return _finish(me, material, smooth)


def plate(outer, depth, loc=(0, 0, 0), m=None, holes=(), bevel=0.0, face="Y", rot=None):
    """Plaque decoupee : contour 2D + trous. face='Y' : dessinee vue de face
    (X, Z) ; face='Z' : vue de dessus (X, Y) ; face='X' : vue de cote (Y, Z)."""
    cu = bpy.data.curves.new("plate", "CURVE")
    cu.dimensions = "2D"
    cu.fill_mode = "BOTH"
    cu.extrude = max(depth / 2 - bevel, 0)
    cu.bevel_depth = bevel
    cu.offset = -bevel
    cu.bevel_resolution = 1
    for pts in (outer, *holes):
        s = cu.splines.new("POLY")
        s.points.add(len(pts) - 1)
        for p, (x, y) in zip(s.points, pts):
            p.co = (x, y, 0, 1)
        s.use_cyclic_u = True
    o = _curve_mesh(cu, m)
    if face == "Y":
        _place(o, (0, 0, 0), (90, 0, 0))
    elif face == "X":
        o.data.transform(Matrix(((0, 0, 1, 0), (1, 0, 0, 0), (0, 1, 0, 0), (0, 0, 0, 1))))
    return _place(o, loc, rot)


def text(s, size, loc, m, face="Y", depth=0.02, align="CENTER", rot=None, spacing=1.0, shear=0):
    cu = bpy.data.curves.new("txt", "FONT")
    cu.body = s
    cu.size = size
    cu.extrude = depth / 2
    cu.align_x = align
    cu.align_y = "CENTER"
    cu.space_character = spacing
    cu.shear = shear
    cu.resolution_u = 2
    if os.path.exists(FONT_BOLD):
        cu.font = bpy.data.fonts.load(FONT_BOLD, check_existing=True)
    o = _curve_mesh(cu, m, 0)
    if face == "Y":
        _place(o, (0, 0, 0), (90, 0, 0))
    elif face == "-Y":
        _place(o, (0, 0, 0), (90, 0, 180))
    elif face == "X":
        _place(o, (0, 0, 0), (90, 0, 90))
    elif face == "-X":
        _place(o, (0, 0, 0), (90, 0, -90))
    return _place(o, loc, rot)


def tube(points, r, m=None, k=4, smooth=True):
    cu = bpy.data.curves.new("tube", "CURVE")
    cu.dimensions = "3D"
    cu.bevel_depth = r
    cu.bevel_resolution = k
    cu.resolution_u = 8
    cu.use_fill_caps = True
    s = cu.splines.new("NURBS" if smooth else "POLY")
    s.points.add(len(points) - 1)
    for p, c in zip(s.points, points):
        p.co = (*c, 1)
    if smooth:
        s.use_endpoint_u = True
        s.order_u = 4
    return _curve_mesh(cu, m, 60)


def surface(fn, nu, nv, m=None, thick=0.0, close_v=False, smooth=60):
    """Surface parametrique fn(u, v) -> (x, y, z), u et v dans [0, 1]."""
    me = bpy.data.meshes.new("surf")
    v = [fn(i / nu, j / nv) for i in range(nu + 1) for j in range(nv + (0 if close_v else 1))]
    w = nv + (0 if close_v else 1)
    f = [(i * w + j, i * w + (j + 1) % w, (i + 1) * w + (j + 1) % w, (i + 1) * w + j)
         for i in range(nu) for j in range(nv)]
    me.from_pydata([tuple(p) for p in v], [], f)
    if thick:
        bm = bmesh.new()
        bm.from_mesh(me)
        bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
        bmesh.ops.solidify(bm, geom=list(bm.faces), thickness=thick)
        bm.to_mesh(me)
        bm.free()
    return _finish(me, m, smooth)


def blades(n, r0, r1, chord, pitch, sweep, m, axis="Y", loc=(0, 0, 0), curve=0.0, direction=1):
    """Pales de ventilateur, balayees et vrillees."""
    out = []
    for b in range(n):
        a0 = 2 * math.pi * b / n

        def fn(u, v, a0=a0):
            r = r0 + (r1 - r0) * u
            c = chord * (0.75 + 0.25 * u)
            a = a0 + direction * (sweep * u * u + c * (v - 0.5))
            z = pitch * (v - 0.5) * (1 - 0.35 * u) + curve * math.sin(math.pi * v)
            return (r * math.cos(a), r * math.sin(a), z)

        out.append(surface(fn, 7, 5, m, thick=0.09))
    o = join(out)
    _place(o, (0, 0, 0), AXES[axis])
    return _place(o, loc, None)


# ── Assemblage ─────────────────────────────────────────────────────────────
def join(objs):
    objs = [o for o in objs if o]
    if len(objs) == 1:
        return objs[0]
    with bpy.context.temp_override(
        active_object=objs[0], selected_editable_objects=objs, selected_objects=objs
    ):
        bpy.ops.object.join()
    return objs[0]


def part(name, objs, explode=(0, 0, 0), order=0.5, origin=None, spin=0.0, axis="Y", **props):
    """Fusionne des formes en une piece animable du modele."""
    o = join(list(objs))
    o.name = name
    o.data.name = name
    if origin is None:
        c = [sum(p[i] for p in o.bound_box) / 8 for i in range(3)]
        origin = c
    o.data.transform(Matrix.Translation(-Vector(origin)))
    o.location = Vector(origin)
    # Consignes d'animation, deja converties dans le repere de three.js.
    o["ex"], o["ey"], o["ez"] = (explode[0] * SCALE, explode[2] * SCALE, -explode[1] * SCALE)
    o["order"] = float(order)
    if spin:
        o["spin"] = float(spin)
        o["axis"] = {"X": "x", "Y": "z", "Z": "y"}[axis]
    for k, v in props.items():
        o[k] = v
    _objs.append(o)
    return o


def export(name, out_dir, draco=True):
    for o in _objs:
        o.data.transform(Matrix.Scale(SCALE, 4))
        o.location = o.location * SCALE
    bpy.context.view_layer.update()
    tris = sum(len(p.vertices) - 2 for o in _objs for p in o.data.polygons)
    path = os.path.join(out_dir, f"{name}.glb")
    bpy.ops.export_scene.gltf(
        filepath=path,
        export_format="GLB",
        export_extras=True,
        export_yup=True,
        export_apply=False,
        export_animations=False,
        export_texcoords=False,
        export_draco_mesh_compression_enable=draco,
        export_draco_mesh_compression_level=7,
        export_draco_position_quantization=13,
        export_draco_normal_quantization=9,
    )
    print(f"@@ {name}: {len(_objs)} pieces, {tris} triangles, {os.path.getsize(path) // 1024} Ko")
