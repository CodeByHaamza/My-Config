# Les modèles 3D

Aucun modèle n'a été téléchargé. Les quinze `.glb` du site sont construits par
des scripts Python lancés dans Blender, à partir des dimensions réelles des
pièces (voir [config.md](config.md)).

| Fichier                 | Pièce                         | Script             |
| ----------------------- | ----------------------------- | ------------------ |
| `gpu_rtx5080.glb`       | Gigabyte RTX 5080 GAMING OC   | `pieces_pc.py`     |
| `cpu_9950x3d.glb`       | AMD Ryzen 9 9950X3D           | `pieces_pc.py`     |
| `ram_trident_z5.glb`    | G.Skill Trident Z5 Neo RGB    | `pieces_pc.py`     |
| `aio_ryuo4.glb`         | ROG Ryuo IV SLC 360           | `pieces_pc.py`     |
| `fan_140.glb`           | Ventilateur 140 mm du boîtier | `pieces_pc.py`     |
| `ssd_990_evo_plus.glb`  | Samsung 990 EVO Plus          | `pieces_pc.py`     |
| `hdd_ironwolf.glb`      | Seagate IronWolf 8 To         | `pieces_pc.py`     |
| `mobo_b850_aorus.glb`   | B850 AORUS ELITE WIFI7        | `pieces_pc.py`     |
| `psu_strix_1000p.glb`   | ROG Strix 1000P               | `pieces_pc.py`     |
| `case_shadow_base.glb`  | be quiet! Shadow Base 800 FX  | `pieces_pc.py`     |
| `monitor_red_eagle.glb` | iiyama Red Eagle GB2771UHSU   | `pieces_bureau.py` |
| `kb_azoth_96.glb`       | ROG Azoth 96 HE, AZERTY       | `pieces_bureau.py` |
| `mouse_g502x.glb`       | Logitech G502 X Plus          | `pieces_bureau.py` |
| `pad_xbox.glb`          | Manette Xbox                  | `pieces_bureau.py` |
| `staff_ruyi.glb`        | Le bâton de la page Wukong    | `pieces_bureau.py` |

## Règles

- Une unité vaut dix centimètres. Tout le monde est à la même échelle, donc les
  pièces rentrent vraiment dans le boîtier.
- Chaque morceau démontable est un nœud à part. Sa position « démontée » voyage
  dans le fichier (`extras`), et `src/shared/three/ExplodedModel.jsx` fait le
  trajet entre les deux.
- Les géométries sont compressées avec Draco. Le plus lourd, le clavier et ses
  98 touches, pèse 282 Ko.

## Refaire un modèle

```sh
blender -b --factory-startup -P tools/blender/build.py -- public/assets/models gpu_rtx5080
blender -b --factory-startup -P tools/blender/rendu.py -- public/assets/models public/assets/posters 0 gpu_rtx5080
```

La première commande construit, la seconde rend l'image d'attente (celle du
téléphone, où la 3D ne se charge pas). Avec `0.7` à la place de `0`, elle rend la
vue éclatée.

## Refaire les animations du README

`tools/blender/sequence.py` rend une pièce qui s'ouvre en trente images. Les
scripts de `tools/readme/` en font la bannière, filment la visite et dessinent
l'avatar. Chacun commence par la commande à lancer.
