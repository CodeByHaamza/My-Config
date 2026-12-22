"""Une piece qui s'ouvre, image par image, fond transparent (README, portfolio).
blender -b --factory-startup -P sequence.py -- <modeles> <sortie> <images> <nom:azimut1:azimut2:elevation:couleur> ..."""

import math
import os
import sys

import bpy
from mathutils import Vector

args = sys.argv[sys.argv.index("--") + 1:]
src, out, count = os.path.abspath(args[0]), os.path.abspath(args[1]), int(args[2])


def light(loc, power, color, size, target):
    d = bpy.data.lights.new("l", "AREA")
    d.energy, d.color, d.size = power, color, size
    o = bpy.data.objects.new("l", d)
    o.location = loc
    o.rotation_euler = (Vector(target) - Vector(loc)).to_track_quat("-Z", "Y").to_euler()
    bpy.context.scene.collection.objects.link(o)


def pose(parts, t):
    for o, home, way in parts:
        o.location = home + way * t
    bpy.context.view_layer.update()


def box(parts):
    pts = [o.matrix_world @ Vector(c) for o, _, _ in parts for c in o.bound_box]
    lo, hi = Vector(map(min, zip(*pts))), Vector(map(max, zip(*pts)))
    # Une piece ouverte en hauteur demande plus de recul qu'une piece large.
    return (lo + hi) / 2, max((hi - lo).length / 2, (hi - lo).z)


def setup(sc):
    w = bpy.data.worlds.new("w")
    sc.world = w
    w.use_nodes = True
    w.node_tree.nodes["Background"].inputs[0].default_value = (0.16, 0.17, 0.2, 1)
    sc.render.engine = "BLENDER_EEVEE"
    sc.eevee.taa_render_samples = 24
    sc.render.film_transparent = True
    sc.render.resolution_x, sc.render.resolution_y = 1000, 660
    sc.view_settings.view_transform = "AgX"
    sc.view_settings.look = "AgX - Medium High Contrast"
    sc.render.image_settings.file_format = "WEBP"
    sc.render.image_settings.color_mode = "RGBA"
    sc.render.image_settings.quality = 80


for spec in args[3:]:
    name, a0, a1, el, tint = spec.split(":")
    a0, a1, el = float(a0), float(a1), math.radians(float(el))
    tint = [(int(tint[i:i + 2], 16) / 255) ** 2.2 for i in (0, 2, 4)]
    bpy.ops.wm.read_factory_settings(use_empty=True)
    bpy.ops.import_scene.gltf(filepath=os.path.join(src, name + ".glb"))
    sc = bpy.context.scene
    parts = [(o, o.location.copy(), Vector((o.get("ex", 0), -o.get("ez", 0), o.get("ey", 0))))
             for o in sc.objects if o.type == "MESH"]
    pose(parts, 0)
    c0, r0 = box(parts)
    pose(parts, 1)
    c1, r1 = box(parts)
    cam = bpy.data.objects.new("cam", bpy.data.cameras.new("cam"))
    cam.data.lens = 70
    sc.collection.objects.link(cam)
    sc.camera = cam
    k = r0 * r0
    light(c0 + Vector((-2.2, -2.2, 2.6)) * r0, 300 * k, (1, 1, 1), 2.5 * r0, c0)
    light(c0 + Vector((3, -0.6, 0.8)) * r0, 420 * k, tint, 1.6 * r0, c0)
    light(c0 + Vector((-1.5, 2.6, 1.6)) * r0, 520 * k, tint, 1.8 * r0, c0)
    light(c0 + Vector((0.4, -3, -1.2)) * r0, 60 * k, (1, 1, 1), 2 * r0, c0)
    setup(sc)
    folder = os.path.join(out, name)
    os.makedirs(folder, exist_ok=True)
    for i in range(count):
        t = i / (count - 1)
        s = t * t * (3 - 2 * t)
        pose(parts, s)
        a = math.radians(a0 + (a1 - a0) * s)
        d = Vector((math.sin(a) * math.cos(el), -math.cos(a) * math.cos(el), math.sin(el)))
        # Fermee, la piece est tout pres : un peu plus de recul, puis juste assez pour l'ouvrir.
        c, r = c0.lerp(c1, s), r0 + (r1 - r0) * s
        cam.location = c + d * r * (4.75 - 0.45 * s)
        cam.rotation_euler = (-d).to_track_quat("-Z", "Y").to_euler()
        sc.render.filepath = os.path.join(folder, f"{i:02d}.webp")
        bpy.ops.render.render(write_still=True)
