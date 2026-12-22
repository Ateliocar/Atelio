"""Dessine l'atelier vu de dessus, en mode sombre (Blender Cycles), pour l'écran /atelier.

Usage : python3 vue_dessus.py <meubles .glb> <voitures .glb> <sortie> <quoi> [qualité 0-1]
  quoi : veille (salles au repos), lumiere (salles allumées), salle:<id> (gros plan allumé), voitures
Repère du plan : mètres, x vers la droite, y vers le bas, origine au coin du bâtiment (40 x 22).
Les modèles 3D (meubles et voitures) ne sont plus dans le site : ils sont dans l'historique git, commit a1ad419,
sous public/atelier/meubles et public/atelier/voitures.
Les mêmes zones sont décrites dans lib/atelier/plan.ts : garder les deux d'accord.
"""
import bpy, glob, math, os, random, sys, time
from mathutils import Vector
from shapely.geometry import box, Polygon
from shapely.ops import unary_union

MEUBLES, AUTOS, SORTIE, QUOI = sys.argv[1:5]
Q = float(sys.argv[5]) if len(sys.argv) > 5 else 1
os.makedirs(SORTIE, exist_ok=True)
random.seed(7)
ALLUME = QUOI != "veille"
CADRE = (-4, -3, 44, 27)  # x0, y0, x1, y1 du dessin entier (48 x 30)
ZONES = {
    "planning": (.6, .6, 9.4, 7), "direction": (10, .6, 18.2, 7), "facturation": (18.8, .6, 26.2, 7), "equipe": (26.8, .6, 39.4, 7),
    "atelier": (.6, 7.6, 28.2, 21.4), "pieces": (28.8, 7.6, 39.4, 11.9), "conformite": (28.8, 12.5, 39.4, 16.5), "clients": (28.8, 17.1, 39.4, 21.4),
}
PORTES = [(7.2, 6.9, 8.6, 7.7), (11, 6.9, 12.4, 7.7), (23.4, 6.9, 24.8, 7.7), (26.95, 6.9, 28.05, 7.7), (28.1, 9, 28.9, 10.4), (28.1, 13.8, 28.9, 15.2), (28.1, 18.4, 28.9, 19.8),
          (8.2, 21.3, 11.8, 22.4), (13.7, 21.3, 17.3, 22.4), (19.2, 21.3, 22.8, 22.4), (33, 21.3, 34.6, 22.4)]
H = 1.7  # hauteur des murs : assez pour les ombres, assez bas pour tout voir

bpy.ops.wm.read_factory_settings(use_empty=True)
sc = bpy.context.scene
P = lambda x, y, z=0.: Vector((x - 20, 11 - y, z))


# ---------- Matières ----------
def mat(nom, c, rug=.5, metal=0., emi=None, force=0., verni=0., alpha=1.):
    m = bpy.data.materials.get(nom)
    if m: return m
    m = bpy.data.materials.new(nom); m.use_nodes = True; b = m.node_tree.nodes["Principled BSDF"]
    b.inputs["Base Color"].default_value = (*c, 1); b.inputs["Roughness"].default_value = rug; b.inputs["Metallic"].default_value = metal
    b.inputs["Coat Weight"].default_value = verni; b.inputs["Coat Roughness"].default_value = .08; b.inputs["Alpha"].default_value = alpha
    if emi: b.inputs["Emission Color"].default_value = (*emi, 1); b.inputs["Emission Strength"].default_value = force
    return m


def grain(m, taille, fort, sens=None):
    """Un relief très fin : le sol accroche la lumière sans attirer l'œil."""
    t = m.node_tree; b = t.nodes["Principled BSDF"]; c = t.nodes.new("ShaderNodeTexCoord"); n = t.nodes.new("ShaderNodeTexNoise"); r = t.nodes.new("ShaderNodeMapRange")
    k = t.nodes.new("ShaderNodeMapping"); k.inputs["Scale"].default_value = sens or (1, 1, 1)
    n.inputs["Scale"].default_value = taille; n.inputs["Detail"].default_value = 6
    t.links.new(c.outputs["Object"], k.inputs[0]); t.links.new(k.outputs[0], n.inputs["Vector"]); t.links.new(n.outputs[0], r.inputs[0])
    base = b.inputs["Roughness"].default_value; r.inputs["To Min"].default_value = base - fort; r.inputs["To Max"].default_value = base + fort
    t.links.new(r.outputs[0], b.inputs["Roughness"])
    return m


VERT, LAITON, ROUGE = (.42, 1., .74), (1., .72, .34), (1., .16, .10)
k = 1. if ALLUME else .42
M = {
    "bloc": grain(mat("bloc", (.030, .040, .037), .42, .25), 5, .08), "sol": grain(mat("sol", (.060, .072, .068), .38), 1.3, .13), "bureau": grain(mat("bureau", (.075, .082, .076), .5), 2.2, .1),
    "bois": grain(mat("bois", (.17, .105, .062), .42), 3, .1, (1, 9, 1)), "terre": grain(mat("terre", (.006, .009, .009), .8), .8, .1), "dalle": grain(mat("dalle", (.013, .018, .017), .6), 1.5, .12),
    "noir": mat("noir", (.012, .014, .014), .35, .3), "acier": mat("acier", (.42, .46, .45), .3, .9), "gris": mat("gris", (.11, .13, .125), .42, .3), "vert": mat("vert", (.018, .115, .078), .34, .1, verni=.5), "vert2": mat("vert2", (.05, .22, .155), .5),
    "laiton": mat("laiton", (.66, .46, .19), .26, .95), "rouge": mat("rouge", (.42, .03, .025), .35, .1, verni=.5), "creme": mat("creme", (.62, .59, .52), .6), "papier": mat("papier", (.8, .8, .76), .7), "jaune": mat("jaune", (.60, .42, .08), .4),
    "tapis": grain(mat("tapis", (.045, .10, .078), .95), 30, .04), "tapis2": grain(mat("tapis2", (.20, .175, .135), .95), 30, .04),
    "led": mat("led", VERT, .5, emi=(.20, 1., .58), force=3.4 * k), "led-chaude": mat("led-chaude", LAITON, .5, emi=(1, .52, .16), force=4 * k), "ecran": mat("ecran", (0, 0, 0), .2, emi=(.30, .85, .62), force=1.6 * k), "trace": mat("trace", (.35, .42, .39), .6),
    "ecran-noir": mat("ecran-noir", (.008, .014, .013), .12, verni=.6), "blanc-lum": mat("blanc-lum", (1, 1, 1), .5, emi=(1, .93, .82), force=2.6 * k),
}
for i, c in enumerate([(.48, .06, .06), (.78, .16, .12), (.32, .62, .28), (.85, .83, .76), (.25, .52, .75)]): M[f"barre{i}"] = mat(f"barre{i}", tuple(v * .5 for v in c), .5, emi=c, force=.9 * k)


# ---------- Formes ----------
def pose(o, m):
    sc.collection.objects.link(o); o.data.materials.append(M[m]); return o


def plaque(poly, z, h, m, bord=.05):
    """Volume plein tiré d'une forme du plan, aux arêtes adoucies."""
    c = bpy.data.curves.new("f", "CURVE"); c.dimensions = "2D"; c.fill_mode = "BOTH"
    for g in (poly.geoms if hasattr(poly, "geoms") else [poly]):
        for an in [g.exterior, *g.interiors]:
            pts = list(an.coords)[:-1]; s = c.splines.new("POLY"); s.points.add(len(pts) - 1); s.use_cyclic_u = True
            for q, (x, y) in zip(s.points, pts): q.co = (*P(x, y).to_2d(), 0, 1)
    c.extrude = h / 2 - bord; c.bevel_depth = bord; c.bevel_resolution = 3; c.offset = -bord
    o = pose(bpy.data.objects.new("f", c), m); o.location.z = z + h / 2
    return o


rond = lambda x0, y0, x1, y1, r: box(x0 + r, y0 + r, x1 - r, y1 - r).buffer(r, quad_segs=12)
disque = lambda x, y, r: Polygon([(x + r * math.cos(a), y + r * math.sin(a)) for a in [i * math.pi / 32 for i in range(64)]])
def bloc(x, y, w, d, h, m, z=0., r=.08, bord=.03, cap=0.):
    f = rond(x - w / 2, y - d / 2, x + w / 2, y + d / 2, min(r, w / 2.01, d / 2.01))
    if cap:
        from shapely.affinity import rotate
        f = rotate(f, cap, origin=(x, y))
    return plaque(f, z, h, m, min(bord, h / 2.2, w / 5, d / 5))
def rouleau(x, y, r, h, m, z=0., bord=.03): return plaque(disque(x, y, r), z, h, m, min(bord, h / 2.2))


def filet(poly, z, r, m):
    """Filet lumineux qui suit un contour."""
    for g in (poly.geoms if hasattr(poly, "geoms") else [poly]):
        c = bpy.data.curves.new("l", "CURVE"); c.dimensions = "3D"; c.bevel_depth = r; c.bevel_resolution = 2
        pts = list(g.exterior.coords)[:-1] if hasattr(g, "exterior") else list(g.coords)
        s = c.splines.new("POLY"); s.points.add(len(pts) - 1); s.use_cyclic_u = hasattr(g, "exterior")
        for q, (x, y) in zip(s.points, pts): q.co = (*P(x, y, z), 1)
        pose(bpy.data.objects.new("l", c), m)


modeles = {}
def glb(chemin, x, y, cap=0., s=1., z=0., teinte=None):
    """Pose un modèle .glb ; cap en degrés, 0 = l'avant vers le bas du plan. teinte : assombrit et colore ses matières."""
    if chemin not in modeles:
        avant = set(bpy.data.objects); bpy.ops.import_scene.gltf(filepath=chemin); modeles[chemin] = [o for o in bpy.data.objects if o not in avant]
        for o in modeles[chemin]:
            if o.parent is None and o.type != "EMPTY": pass
        r = bpy.data.objects.new("r", None); sc.collection.objects.link(r)
        for o in modeles[chemin]:
            if o.parent is None: o.parent = r
        modeles[chemin] = r
        if teinte:
            for o in r.children_recursive:
                for sl in getattr(o, "material_slots", []):
                    b = sl.material.node_tree.nodes.get("Principled BSDF"); e = b.inputs["Base Color"]; t = sl.material.node_tree
                    mx = t.nodes.new("ShaderNodeMix"); mx.data_type = "RGBA"; mx.blend_type = "MULTIPLY"; mx.inputs[0].default_value = 1
                    if e.links: t.links.new(e.links[0].from_socket, mx.inputs[6])
                    else: mx.inputs[6].default_value = e.default_value
                    mx.inputs[7].default_value = (*teinte, 1); t.links.new(mx.outputs[2], e)
        r.location, r.rotation_euler, r.scale = P(x, y, z), (0, 0, math.radians(cap)), (s,) * 3
        return r
    def copie(o, parent):
        n = o.copy(); sc.collection.objects.link(n); n.parent = parent; n.matrix_parent_inverse = o.matrix_parent_inverse.copy()
        for e in o.children: copie(e, n)
        return n
    r = copie(modeles[chemin], None); r.location, r.rotation_euler, r.scale = P(x, y, z), (0, 0, math.radians(cap)), (s,) * 3
    return r
meuble = lambda nom, x, y, cap=0., s=1., z=0., teinte=(.5, .55, .52): glb(f"{MEUBLES}/{nom}.glb", x, y, cap, s, z, teinte)


def lampe(x, y, w, d, force, c=(1, .90, .76), z=3.4):
    l = bpy.data.lights.new("a", "AREA"); l.shape = "RECTANGLE"; l.size, l.size_y = w, d; l.energy = force; l.color = c; l.specular_factor = .25
    o = bpy.data.objects.new("a", l); sc.collection.objects.link(o); o.location = P(x, y, z); o.visible_camera = False


# ---------- Le bâtiment ----------
def batiment():
    plaque(box(-60, -60, 100, 90), -.6, .1, "terre", .01)
    plaque(rond(-1.2, -1.2, 41.2, 24.4, 1.6), -.5, .42, "dalle", .08)
    plaque(rond(-.02, -.02, 40.02, 22.02, .9), -.1, .1, "bureau", .02)
    creux = unary_union([rond(*z, .45) for z in ZONES.values()] + [box(*p) for p in PORTES])
    plaque(rond(0, 0, 40, 22, .9).difference(creux), 0, H, "bloc", .07)
    plaque(box(*ZONES["atelier"]).buffer(.05), 0, .012, "sol", .004)
    for id in ("planning", "direction", "clients"): plaque(box(*ZONES[id]).buffer(.05), 0, .012, "bois", .004)
    for id, z in ZONES.items():
        f = rond(z[0] + .035, z[1] + .035, z[2] - .035, z[3] - .035, .42)
        filet(f.exterior.difference(unary_union([box(*p).buffer(.12) for p in PORTES])), .95, .022, "led")
    filet(rond(-.55, -.55, 40.55, 22.55, 1.2).exterior.difference(unary_union([box(p[0] - .1, 22, p[2] + .1, 24) for p in PORTES if p[3] > 22])), -.05, .02, "led")


def rangee(l, m="trace"):
    for x0, y0, x1, y1 in l: plaque(box(x0, y0, x1, y1), .012, .006, m, .002)


def atelier():
    # Trois ponts, une cabine vitrée, deux places d'attente.
    for x in (10, 15.5, 21):
        plaque(rond(x - 2, 11.6, x + 2, 18.6, .3), .012, .02, "dalle", .006)
        for c in (-1, 1):
            bloc(x + c * 1.62, 15.1, .34, .62, 1.55, "vert", r=.08); bloc(x + c * 1.62, 15.1, .2, .4, .02, "led", 1.56, .05, .005)
            for y in (13.9, 16.3): bloc(x + c * .82, y, .22, 1.5, .12, "gris", .1, cap=c * (12 if y < 15 else -12))
        filet(rond(x - 2, 11.6, x + 2, 18.6, .3), .03, .012, "led")
    x0, y0, x1, y1 = 1.5, 10.6, 6.7, 18.9
    plaque(rond(x0, y0, x1, y1, .25), .012, .03, "gris", .008)
    plaque(rond(x0, y0, x1, y1, .25).difference(rond(x0 + .14, y0 + .14, x1 - .14, y1 - .14, .16)).difference(box(x0 + 1, y1 - .4, x1 - 1, y1 + .4)), 0, 1.5, "vert", .03)
    for y in (12.2, 14.75, 17.3):
        for c in (x0 + .5, x1 - .5): bloc(c, y, .16, 1.7, .03, "blanc-lum", 1.35, .05, .008)
    rangee([(24.05, 11.6, 24.13, 18.2), (26.95 - .04, 11.6, 27.03, 18.2)]); 
    bloc(14.5, 8.35, 12, .8, .9, "gris", r=.06); bloc(14.5, 8.35, 11.8, .6, .02, "bois", .9, .04, .005)
    for i, x in enumerate((9.4, 11.6, 14, 17, 19.4)): bloc(x, 8.32, .5 + .3 * (i % 2), .36, .14, ("rouge", "acier", "noir", "vert", "acier")[i], .92, cap=8 * (i % 3) - 6)
    for x, y, c in ((12.75, 11.1, 0), (18.25, 11.1, 0), (23, 9.6, 90)): 
        bloc(x, y, .95, .6, .95, "rouge", r=.05, cap=c); bloc(x, y, .8, .46, .03, "noir", .95, .03, .006, cap=c)
    for x, y in ((25.2, 8.6), (26.1, 8.6), (25.65, 9.35)): rouleau(x, y, .4, .75, "noir", bord=.09); rouleau(x, y, .2, .02, "acier", .75)
    meuble("plant.floor-tall", 27.4, 20.6, 20, 1.7); meuble("plant.floor-tall", 1.5, 20.6, 80, 1.7)


def table(x, y, w, d, m="noir", h=.74, r=.12):
    bloc(x, y, w, d, .05, m, h, r, .015); bloc(x, y, w * .5, d * .4, h, "noir", r=.05)
def ecran(x, y, cap=0., w=.62):
    bloc(x, y, w, .05, .36, "noir", .84, .02, .01, cap); bloc(x, y, .26, .2, .02, "noir", .8, .04, .005, cap)
def poste(x, y, sens=1):
    """Bureau, écran et fauteuil ; sens 1 : on est assis en bas."""
    table(x, y, 1.9, .85, "bois"); ecran(x, y - .22 * sens); bloc(x, y + .16 * sens, .5, .17, .02, "gris", .8, .03, .005)
    bloc(x + .62, y + .1 * sens, .22, .3, .02, "papier", .8, .01, .004, 12)
    halo = plaque(rond(x - .3, y + min(-.17 * sens, -.12 * sens), x + .3, y + max(-.17 * sens, -.12 * sens), .02), .82, .02, "ecran", .004)
    meuble("chair.arm-modern", x, y + .95 * sens, 180 if sens > 0 else 0, 1)


def planning():
    # Une grande table lumineuse où la semaine s'étale.
    bloc(5.0, 3.7, 5.6, 2.3, .1, "noir", .72, .2, .03); bloc(5.0, 3.7, 3, 1, .72, "noir", r=.1); bloc(5.0, 3.7, 5.3, 2, .012, "ecran-noir", .82, .12, .004)
    for i in range(6): bloc(2.65 + i * .94, 3.7, .012, 1.7, .006, "ecran", .835, .004, .002)
    for l, (a, b, c) in enumerate([(0, 3, 0), (0, 3, 2), (0, 2, 1), (2, 5, 3), (2, 5, 4)]): bloc(2.65 + (a + b) / 2 * .94, 2.98 + l * .36, (b - a) * .94 - .12, .2, .02, f"barre{c}", .834, .08, .006)
    for x in (3.1, 5, 6.9): meuble("chair.dining", x, 5.35, 180); meuble("chair.dining", x, 2.05, 0)
    meuble("plant.floor-tall", 1.05, 1.4, 0, 1.7); meuble("plant.floor-02", 8.6, 1.4, 40, 1.7)
def direction():
    plaque(disque(14.1, 3.9, 2.35), .012, .03, "tapis", .012); filet(disque(14.1, 3.9, 2.35), .04, .012, "led-chaude")
    table(14.1, 3.1, 3, 1.1, "bois", r=.5); ecran(13.7, 2.85, 0, .8); bloc(14.9, 3.1, .3, .42, .02, "papier", .8, .01, .004, -14)
    meuble("chair.arm-modern", 14.1, 1.75, 0); meuble("chair.lounge-midcentury", 12.9, 5.1, 160); meuble("chair.lounge-midcentury", 15.3, 5.1, 200)
    bloc(10.45, 3.4, .5, 3.6, .9, "noir", r=.05); meuble("plant.floor-tall", 17.4, 1.4, 0, 1.7); meuble("plant.table", 10.45, 2.2, z=.9); meuble("decor.vase-brass", 10.45, 4.4, z=.9)
def facturation():
    poste(20.8, 3.6); poste(24, 3.6)
    bloc(22.5, 1.1, 6, .55, 1.1, "vert", r=.05)
    for i in range(6): bloc(20 + i, 1.1, .7, .36, .1 + .05 * (i % 3), "papier", 1.1, .02, .01, 3 * (i % 3) - 3)
    meuble("plant.floor-02", 19.5, 6.2, 0, 1.7)
def equipe():
    for x, y in ((30.4, 4.2), (34, 4.2)):
        rouleau(x, y, .75, .05, "bois", .72); rouleau(x, y, .1, .72, "noir")
        for a in range(3): r = a * 2.094 + x; meuble("chair.shell-stacking", x + 1.05 * math.sin(r), y + 1.05 * math.cos(r), math.degrees(r) + 180)
    for i in range(12): bloc(27.6 + i * .62, 1.1, .56, .6, 1.4, "vert" if i % 3 else "vert2", r=.03)
    bloc(37.6, 1.15, 2.4, .7, .92, "gris", r=.05); bloc(37.2, 1.1, .5, .4, .4, "noir", .92, .05); 
    for i in range(3): rouleau(38 + i * .24, 1.2, .06, .1, "creme", .92, .01)
    plaque(rond(36.3, 2.6, 39.1, 6.6, .4), .012, .03, "tapis", .012); meuble("sofa.two-seat", 38.6, 4.6, 270, teinte=(.35, .6, .48)); rouleau(37.2, 4.6, .42, .05, "bois", .36); rouleau(37.2, 4.6, .08, .36, "noir")
    meuble("plant.floor-tall", 38.7, 6.3, 0, 1.6)
def pieces():
    for j, y in enumerate((8.6, 10.9)):
        bloc(34.6, y, 8.2, .75, 1.25, "gris", r=.04)
        for i in range(12):
            c = "laiton" if (i, j) in ((3, 0), (8, 1)) else ("vert2", "vert", "noir", "vert2")[(i * 7 + j * 3) % 4]
            bloc(30.95 + i * .665, y, .54, .55, .16 + .07 * ((i * 5 + j) % 3), c, 1.25, .05, .02)
    for i in range(3): bloc(29.7, 8.5 + i * .02, .8 - i * .1, .8 - i * .1, .25, "bois", i * .26, .03, .01, 5 * i)
def conformite():
    for i in range(4): rouleau(30.2 + i * .86, 13.35, .34, .92, "vert2" if i % 2 else "noir", bord=.04); rouleau(30.2 + i * .86, 13.35, .07, .02, "acier", .92, .004)
    bloc(35.3, 13.35, 2, .8, .8, "gris", r=.38); rouleau(35.9, 13.35, .24, .3, "vert", .8); 
    for x in (37.6, 38.1): rouleau(x, 13.2, .14, .6, "rouge", bord=.05); rouleau(x, 13.2, .05, .16, "noir", .6)
    table(35.6, 14.9, 2.4, .8, "bois"); ecran(35.4, 14.7); bloc(36.3, 14.95, .22, .3, .02, "papier", .8, .01, .004, 9)
    meuble("chair.arm-modern", 35.6, 15.75, 180, .9)
    rangee([(29.8, 12.75, 33.4, 12.8), (29.8, 13.92, 33.4, 13.97)], "jaune")
def clients():
    plaque(rond(34.2, 17.6, 38.9, 20.9, .5), .012, .03, "tapis2", .012)
    f = disque(31.6, 18.6, 1.75).difference(disque(31.6, 18.6, 1.12)).intersection(box(29, 18.3, 35, 21)); plaque(f, 0, .98, "vert", .04); filet(disque(31.6, 18.6, 1.79).exterior.intersection(box(29, 18.5, 35, 21)), .12, .015, "led-chaude")
    ecran(31.6, 19.6, 0, .5); meuble("chair.arm-modern", 31.6, 18.35, 0, .85)
    meuble("sofa.three-seat", 36.6, 18.15, 0, teinte=(.35, .6, .48)); rouleau(36.6, 19.65, .5, .05, "bois", .36); rouleau(36.6, 19.65, .08, .36, "noir"); meuble("chair.lounge-midcentury", 38.3, 20, 250, .95); meuble("chair.lounge-midcentury", 35, 20.1, 110, .95)
    meuble("plant.floor-tall", 38.8, 17.7, 0, 1.7); meuble("plant.table", 36.6, 19.65, z=.42, s=.8)


# ---------- Rendu ----------
def rendu(nom, L, cadre, px, spp):
    """cadre : morceau du dessin, en mètres ; px : pixels par mètre."""
    X0, Y0, X1, Y1 = CADRE; r = sc.render; W, Hh = X1 - X0, Y1 - Y0
    r.resolution_x, r.resolution_y, r.resolution_percentage = round(W * px), round(Hh * px), 100
    r.use_border = r.use_crop_to_border = True
    r.border_min_x, r.border_max_x = (cadre[0] - X0) / W, (cadre[2] - X0) / W
    r.border_min_y, r.border_max_y = (Y1 - cadre[3]) / Hh, (Y1 - cadre[1]) / Hh
    sc.cycles.samples = max(12, int(spp * Q)); r.filepath = f"{SORTIE}/{nom}.png"
    t = time.time(); bpy.ops.render.render(write_still=True); print(nom, round(time.time() - t), "s", flush=True)


r = sc.render; r.engine = "CYCLES"; cy = sc.cycles; cy.device = "CPU"; cy.max_bounces = 5; cy.diffuse_bounces = 4; cy.sample_clamp_indirect = 3; cy.caustics_reflective = cy.caustics_refractive = False
cy.use_denoising = True; cy.denoiser = "OPENIMAGEDENOISE"; cy.use_adaptive_sampling = True; cy.adaptive_threshold = .03
r.image_settings.file_format = "PNG"; r.image_settings.color_mode = "RGB"
sc.view_settings.view_transform = "AgX"; sc.view_settings.look = "AgX - Medium High Contrast"; sc.view_settings.exposure = .35
w = bpy.data.worlds.new("w"); sc.world = w; w.use_nodes = True; w.node_tree.nodes["Background"].inputs[0].default_value = (.45, .68, .60, 1); w.node_tree.nodes["Background"].inputs[1].default_value = .035 if ALLUME else .16
cam = bpy.data.cameras.new("c"); oc = bpy.data.objects.new("c", cam); sc.collection.objects.link(oc); sc.camera = oc; cam.clip_end = 300


def soleil(force, c, incl, az, doux):
    l = bpy.data.lights.new("s", "SUN"); l.energy = force; l.color = c; l.angle = doux; o = bpy.data.objects.new("s", l); sc.collection.objects.link(o); o.rotation_euler = (0, incl, az)


if QUOI == "voitures":
    # Chaque voiture à part, vue d'aplomb, le nez vers le bas, sur fond transparent.
    r.film_transparent = True; r.image_settings.color_mode = "RGBA"
    cam.type = "ORTHO"; cam.ortho_scale = 5.2; oc.location = (0, 0, 30); r.resolution_x, r.resolution_y = 600, 1200
    lampe(20 - 1.7, 11 - 1, 1, 5, 260, (.85, 1, .94), 4); lampe(20 + 2.4, 11 + 1.5, 1.4, 3, 120, (1, .86, .66), 4); w.node_tree.nodes["Background"].inputs[1].default_value = .35
    TEINTES = {"super5": ("citadine", "#8A2032"), "205": ("gti", "#C8322B"), "2cv": ("deuxpattes", "#7FA65A"), "golf": ("gti", "#E9E6DC"), "4l": ("quatrelle", "#5C86A6"), "gtturbo": ("citadine", "#3A62A0")}
    lin = lambda h: tuple((int(h[i:i + 2], 16) / 255)**2.2 for i in (1, 3, 5))
    for nom, (sil, c) in TEINTES.items():
        avant = set(bpy.data.objects); bpy.ops.import_scene.gltf(filepath=f"{AUTOS}/{sil}.glb"); neufs = [o for o in bpy.data.objects if o not in avant]
        pivot = bpy.data.objects.new("p", None); sc.collection.objects.link(pivot)
        for o in neufs:
            if o.parent is None: o.parent = pivot
            for sl in getattr(o, "material_slots", []):
                b = sl.material.node_tree.nodes.get("Principled BSDF"); t = sl.material.node_tree
                if sl.material.name.startswith("peinture"):
                    e = b.inputs["Base Color"]; mx = t.nodes.new("ShaderNodeMix"); mx.data_type = "RGBA"; mx.blend_type = "MULTIPLY"; mx.inputs[0].default_value = 1
                    if e.links: t.links.new(e.links[0].from_socket, mx.inputs[6])
                    else: mx.inputs[6].default_value = (1, 1, 1, 1)
                    mx.inputs[7].default_value = (*lin(c), 1); t.links.new(mx.outputs[2], e); b.inputs["Coat Weight"].default_value = 1; b.inputs["Coat Roughness"].default_value = .05; b.inputs["Roughness"].default_value = .38; b.inputs["Metallic"].default_value = 0
        pivot.rotation_euler = (0, 0, -math.pi / 2)
        cy.samples = int(160 * Q); r.filepath = f"{SORTIE}/voiture-{nom}.png"; bpy.ops.render.render(write_still=True); print(nom, flush=True)
        for o in [*neufs, pivot]: bpy.data.objects.remove(o)
    sys.exit()

batiment(); atelier(); planning(); direction(); facturation(); equipe(); pieces(); conformite(); clients()
HAUT = 78; L = CADRE[2] - CADRE[0]
cam.sensor_width = 36; cam.lens = 36 * HAUT / L; oc.location = P((CADRE[0] + CADRE[2]) / 2, (CADRE[1] + CADRE[3]) / 2, HAUT)
soleil(.55 if ALLUME else 1.5, (.72, 1, .9), math.radians(-48), math.radians(-38), .12)
lampe(-8, 12, 5, 30, 900 if ALLUME else 1500, (.6, 1, .84), 7); lampe(48, 4, 4, 26, 420, (1, .74, .42), 6)
if ALLUME:
    for id, (x0, y0, x1, y1) in ZONES.items():
        n = 3 if id == "atelier" else 1
        for i in range(n):
            w_ = (x1 - x0) / n; lampe(x0 + w_ * (i + .5), (y0 + y1) / 2, w_ * (.95 if n > 1 else .5), (y1 - y0) * (.85 if n > 1 else .45), (3.6 if n > 1 else 5) * w_ * (y1 - y0), (1, .90, .78) if id != "atelier" else (.90, .98, .96), 5 if n > 1 else 4)
if QUOI in ("veille", "lumiere"): rendu(QUOI, L, CADRE, 60 * (1 if Q > .3 else .5), 220)
elif QUOI.startswith("salle:"):
    for id in (QUOI[6:].split(",") if QUOI[6:] != "toutes" else ZONES):
        x0, y0, x1, y1 = ZONES[id]; rendu("salle-" + id, L, (x0 - .6, y0 - .6, x1 + .6, y1 + .6), 84 if id == "atelier" else 160, 160)
