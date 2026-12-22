"""Affiches des modeles (image d'attente et version mobile).
blender -b --factory-startup -P rendu.py -- <modeles> <sortie> <eclate 0..1> [nom[:azimut:elevation] ...]
Avec un eclate non nul, le fichier prend le suffixe _eclate."""

import math
import os
import sys

import bpy
from mathutils import Vector

args = sys.argv[sys.argv.index("--") + 1:]
src, out, spread = os.path.abspath(args[0]), os.path.abspath(args[1]), float(args[2])
suffix = "_eclate" if spread else ""
os.makedirs(out, exist_ok=True)


def light(loc, power, color, size, target):
    d = bpy.data.lights.new("l", "AREA")
    d.energy, d.color, d.size = power, color, size
    o = bpy.data.objects.new("l", d)
    o.location = loc
    o.rotation_euler = (Vector(target) - Vector(loc)).to_track_quat("-Z", "Y").to_euler()
    bpy.context.scene.collection.objects.link(o)


for spec in args[3:]:
    name, *ang = spec.split(":")
    az, el = (float(ang[0]), float(ang[1])) if len(ang) == 2 else (-32, 18)
    bpy.ops.wm.read_factory_settings(use_empty=True)
    bpy.ops.import_scene.gltf(filepath=os.path.join(src, name + ".glb"))
    lo, hi = Vector((1e9,) * 3), Vector((-1e9,) * 3)
    for o in [o for o in bpy.context.scene.objects if o.type == "MESH"]:
        o.location += Vector((o.get("ex", 0), -o.get("ez", 0), o.get("ey", 0))) * spread
        bpy.context.view_layer.update()
        for c in o.bound_box:
            p = o.matrix_world @ Vector(c)
            lo, hi = Vector(map(min, lo, p)), Vector(map(max, hi, p))
    c, r = (lo + hi) / 2, (hi - lo).length / 2
    a, e = math.radians(az), math.radians(el)
    d = Vector((math.sin(a) * math.cos(e), -math.cos(a) * math.cos(e), math.sin(e)))
    sc = bpy.context.scene
    cam = bpy.data.objects.new("cam", bpy.data.cameras.new("cam"))
    cam.data.lens = 70
    cam.location = c + d * r * 4.7
    cam.rotation_euler = (-d).to_track_quat("-Z", "Y").to_euler()
    sc.collection.objects.link(cam)
    sc.camera = cam
    k = r * r
    light(c + Vector((-2.2, -2.2, 2.6)) * r, 260 * k, (1, 1, 1), 2.5 * r, c)
    light(c + Vector((3, -0.6, 0.8)) * r, 160 * k, (0.55, 0.75, 1), 1.6 * r, c)
    light(c + Vector((-1.5, 2.6, 1.6)) * r, 220 * k, (1, 0.6, 0.75), 1.8 * r, c)
    light(c + Vector((0.4, -3, -1.2)) * r, 50 * k, (1, 1, 1), 2 * r, c)
    w = bpy.data.worlds.new("w")
    sc.world = w
    w.use_nodes = True
    w.node_tree.nodes["Background"].inputs[0].default_value = (0.16, 0.17, 0.2, 1)
    sc.render.engine = "BLENDER_EEVEE"
    sc.eevee.taa_render_samples = 32
    sc.render.film_transparent = True
    sc.render.resolution_x, sc.render.resolution_y = 1200, 900
    sc.view_settings.view_transform = "AgX"
    sc.view_settings.look = "AgX - Medium High Contrast"
    sc.render.image_settings.file_format = "WEBP"
    sc.render.image_settings.color_mode = "RGBA"
    sc.render.image_settings.quality = 86
    sc.render.filepath = os.path.join(out, name + suffix + ".webp")
    bpy.ops.render.render(write_still=True)
