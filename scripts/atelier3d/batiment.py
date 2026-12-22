"""Construit le bâtiment de l'atelier, ses salles et leurs équipements, puis calcule l'éclairage (Blender Cycles).

Usage : python3 batiment.py <dossier des .glb Poly Haven décompressés> <sortie> [qualité 0-1]
Produit : batiment.glb (murs, sols, équipements), lumiere-*.webp (éclairage calculé), plan.json (meubles et lampes).
Repère : x vers l'est, z vers la rue, y vers le haut, en mètres.
"""
import io, json, math, os, struct, sys, time
import numpy as np
from PIL import Image
from scipy import ndimage as ndi
from formes import Pieces
from glb import Glb

PH, SORTIE, Q = sys.argv[1], sys.argv[2], float(sys.argv[3]) if len(sys.argv) > 3 else 1
ATLAS = 2048
H_BUREAU, H_ATELIER, H_RUE = 3.1, 4.8, 5.5

# ---------- Matières : nom -> (texture Poly Haven ou None, taille du motif en m, couleur moyenne, rugosité, métal)
# texture, taille du motif, teinte moyenne voulue : les textures sont recolorées pour s'accorder à la palette du site
TEX = {
    "sol-chevron": ("floor.oak-herringbone", 1.9, "#b28a5c"), "sol-chene": ("floor.oak", 2.2, "#b48d63"), "sol-noyer": ("floor.walnut", 2.2, "#76543b"), "sol-beton": ("wall.plaster-white", 4.2, "#a5a69f"), "sol-terrazzo": ("floor.stone", 1.6, "#cbc4b5"),
    "sol-carreau": ("floor.tile", 1.8, "#cfc6b4"), "brique": ("wall.brick-red", 2.1, "#a9684b"), "brique-blanche": ("wall.brick-white", 2.1, "#ded7c8"), "enduit": ("wall.plaster-white", 3.1, "#e9e1d1"), "terre": ("wall.plaster-clay", 2.6, "#cc9a76"),
    "noyer": ("wall.walnut", 1.5, "#7a5238"), "chene": ("wall.oak", 1.5, "#bd9364"), "beton": ("wall.concrete", 2.8, "#aaa69c"), "tapis": ("floor.carpet-wool", .9, "#c9bda6"), "chene-gris": ("timber.grey-oak", 1.4, "#a8977f"),
}
UNI = {
    "vert": ((.018, .085, .058), .38, 0), "vert-clair": ((.10, .28, .19), .5, 0), "noir": ((.018, .02, .02), .45, .2), "acier": ((.55, .57, .57), .32, .9), "acier-mat": ((.32, .34, .34), .55, .7), "laiton": ((.62, .44, .18), .28, .95),
    "blanc": ((.80, .78, .73), .5, 0), "creme": ((.76, .70, .58), .6, 0), "rouge": ((.40, .035, .025), .35, 0), "bleu": ((.05, .13, .21), .4, 0), "jaune": ((.68, .40, .05), .42, 0), "cuivre": ((.45, .18, .08), .4, .3),
    "gomme": ((.022, .023, .025), .85, 0), "carton": ((.42, .27, .14), .9, 0), "papier": ((.85, .83, .78), .8, 0), "olive": ((.11, .15, .045), .5, 0), "ecran": ((.012, .02, .022), .12, 0), "plafond": ((.74, .72, .67), .9, 0),
    "led": ((1, .80, .52), .5, 0), "led-verte": ((.55, 1, .80), .5, 0), "tole": ((.62, .63, .60), .5, .4),
}
LED = {"led": 5.0, "led-verte": 2.2}


class Bati:
    """Boîtes aux faces texturées, chacune avec sa place dans l'image d'éclairage."""
    def __init__(self):
        self.f = []  # (groupe, matière, origine, u, v, normale, largeur, hauteur, décalage uv, densité)

    def face(self, g, mat, o, u, v, n, dens=1.0):
        o, u, v = (np.array(a, float) for a in (o, u, v))
        self.f.append((g, mat, o, u, v, np.array(n, float), np.linalg.norm(u), np.linalg.norm(v), dens))

    def boite(self, mat, x, y, z, w, h, d, g="bas", faces="xXzZYy", mats=None, dens=1.0):
        """Boîte posée à la hauteur y, centrée en x et z. faces : côtés dessinés ; mats : matière par côté."""
        x0, x1, y0, y1, z0, z1 = x - w / 2, x + w / 2, y, y + h, z - d / 2, z + d / 2
        m = lambda c: (mats or {}).get(c, mat)
        if y <= .001: faces = faces.replace("y", "")
        F = {"Z": ((x0, y0, z1), (w, 0, 0), (0, h, 0), (0, 0, 1)), "z": ((x1, y0, z0), (-w, 0, 0), (0, h, 0), (0, 0, -1)), "X": ((x1, y0, z1), (0, 0, -d), (0, h, 0), (1, 0, 0)),
             "x": ((x0, y0, z0), (0, 0, d), (0, h, 0), (-1, 0, 0)), "Y": ((x0, y1, z1), (w, 0, 0), (0, 0, -d), (0, 1, 0)), "y": ((x0, y0, z0), (w, 0, 0), (0, 0, d), (0, -1, 0))}
        for c in faces: self.face(g, m(c), *F[c], dens=dens)


B, O = Bati(), Pieces()
meubles, lampes, tubes_led = [], [], []
pose = lambda nom, x, z, ry=0., y=0., s=1.: meubles.append([nom, round(x, 3), round(y, 3), round(z, 3), round(ry, 3), round(s, 3)])
N, S, E_, OU = math.pi, 0., math.pi / 2, -math.pi / 2  # orientation d'un meuble dont l'avant regarde +z


def mur(x0, z0, x1, z1, bas, haut, moins, plus, trous=(), ep=.24, coiffe="vert"):
    """Mur droit. moins / plus : matière du côté des coordonnées décroissantes / croissantes. trous : (centre, largeur, bas, haut)."""
    enx = abs(x1 - x0) > abs(z1 - z0); a, b = (x0, x1) if enx else (z0, z1)
    xs = sorted({a, b, *(t[0] - t[1] / 2 for t in trous), *(t[0] + t[1] / 2 for t in trous)})
    for c, d in zip(xs[:-1], xs[1:]):
        m = (c + d) / 2; t = next((t for t in trous if abs(t[0] - m) < t[1] / 2), None)
        pleins = [(0, haut)] if not t else [(0, t[2]), (t[3], haut)]
        for p0, p1 in pleins:
            for q0, q1, g in ((p0, min(p1, bas), "bas"), (max(p0, bas), p1, "haut")):
                if q1 - q0 < .01: continue
                bord = c in (a,) or t is None and any(abs(o[0] + o[1] / 2 - c) < 1e-6 for o in trous), d in (b,) or t is None and any(abs(o[0] - o[1] / 2 - d) < 1e-6 for o in trous)
                f = ("Zz" if enx else "Xx") + ("x" if enx else "z") * bool(bord[0]) + ("X" if enx else "Z") * bool(bord[1]) + "Y" + ("y" if q0 > .01 and q0 == p0 else "")
                mats = {"z" if enx else "x": moins, "Z" if enx else "X": plus, "Y": coiffe if q1 in (bas, haut) else "enduit", "y": "enduit", **({"x": "enduit", "X": "enduit"} if enx else {"z": "enduit", "Z": "enduit"})}
                if enx: B.boite(None, m, q0, z0, d - c, q1 - q0, ep, g, f, mats)
                else: B.boite(None, x0, q0, m, ep, q1 - q0, d - c, g, f, mats)


def plinthe(x0, z0, x1, z1, n, mat="noir", led="led"):
    """Plinthe avec filet lumineux, au pied d'un mur ; n = côté de la pièce."""
    enx = abs(x1 - x0) > abs(z1 - z0); L = abs(x1 - x0) + abs(z1 - z0); cx, cz = (x0 + x1) / 2, (z0 + z1) / 2
    e = .12 + .012
    if enx: B.boite(mat, cx, .03, cz + n * e, L, .08, .024, "bas", ("Z" if n > 0 else "z") + "Y", dens=.5)
    else: B.boite(mat, cx + n * e, .03, cz, .024, .08, L, "bas", ("X" if n > 0 else "x") + "Y", dens=.5)
    if led:
        if enx: O.boite(led, (cx, .122, cz + n * (e - .004)), (L - .1, .014, .014), .003, n=1)
        else: O.boite(led, (cx + n * (e - .004), .122, cz), (.014, .014, L - .1), .003, n=1)


def fenetre(x0, z0, x1, z1, y0, y1, carreaux=3, trav=1):
    """Châssis noir d'atelier dans une ouverture."""
    enx = abs(x1 - x0) > abs(z1 - z0); L = abs(x1 - x0) + abs(z1 - z0); cx, cz = (x0 + x1) / 2, (z0 + z1) / 2
    b = lambda t, y, l, h: O.boite("noir", (cx + (t if enx else 0), y, cz + (0 if enx else t)), (l if enx else .06, h, .06 if enx else l), .006, n=1)
    for y in (y0 + .03, y1 - .03): b(0, y, L, .06)
    for i in range(carreaux + 1): b(-L / 2 + .03 + (L - .06) * i / carreaux, (y0 + y1) / 2, .045, y1 - y0)
    for i in range(1, trav + 1): b(0, y0 + (y1 - y0) * i / (trav + 1), L, .035)
    P = np.array([[(cx - L / 2, y0, cz), (cx + L / 2, y0, cz)], [(cx - L / 2, y1, cz), (cx + L / 2, y1, cz)]]) if enx else np.array([[(cx, y0, cz + L / 2), (cx, y0, cz - L / 2)], [(cx, y1, cz + L / 2), (cx, y1, cz - L / 2)]])
    O.grille("verre", P)
    B.boite("chene", cx, y0 - .04, cz, L if enx else .34, .04, .34 if enx else L, "bas" if y0 < 1.3 else "haut", "xXzZYy", dens=.6)


# ================= Gros œuvre =================
sol = lambda mat, x0, z0, x1, z1: B.boite(mat, (x0 + x1) / 2, 0, (z0 + z1) / 2, x1 - x0, .03, z1 - z0, "bas", "Y")
sol("sol-chevron", -18, -12, -11, -4); sol("sol-noyer", -11, -12, -4.5, -4); sol("sol-chene", -4.5, -12, 2, -4); sol("sol-terrazzo", 2, -12, 10, -4)
sol("sol-beton", -18, -4, 8, 12); sol("sol-beton", 8, -4, 18, 1.3); sol("sol-carreau", 8, 1.3, 18, 6); sol("sol-chevron", 8, 6, 18, 12)
B.boite("beton", -5.5, -.5, 0, 26, .5, 24.3, "bas", "xXzZ", dens=.4); B.boite("beton", 13, -.5, 4, 10.3, .5, 16.3, "bas", "xXzZ", dens=.4)

FEN = (.95, 2.55)
porte = lambda p, w=1.5: (p, w, 0, 2.35)
mur(-18, -12, -11, -12, 3.1, 3.3, "brique", "enduit", [])
mur(-11, -12, -4.5, -12, 3.1, 3.3, "brique", "noyer", [(-10.1, 1.1, *FEN), (-5.4, 1.1, *FEN)])
mur(-4.5, -12, 2, -12, 3.1, 3.3, "brique", "terre", [(-1.25, 3.4, *FEN)])
mur(2, -12, 10, -12, 3.1, 3.3, "brique", "brique-blanche", [(7.9, 3.2, *FEN)])
mur(-18, -12, -18, -4, 3.1, 3.3, "brique", "brique", [(-8, 4, *FEN)])
mur(-18, -4, -18, 12, 3.1, H_ATELIER, "brique", "brique", [(4.6, 2.6, 1.5, 2.9), (8.8, 2.6, 1.5, 2.9)])
mur(10, -12, 10, -4, 1.25, 3.3, "brique-blanche", "brique", [(-8.6, 3, .02, 2.55)])
mur(10, -4, 18, -4, 2.4, 3.3, "brique", "brique-blanche", [])
mur(18, -4, 18, 12, 1.2, 3.3, "enduit", "brique", [(9, 3.2, *FEN), (3.7, 1.6, 1.6, 2.5)])
BAIES = [-13.6, -6.6, .6]
mur(-18, 12, 8, 12, .7, H_RUE, "brique", "brique", [(x, 4.6, 0, 3.4) for x in BAIES] + [(5.4, 2.2, .9, 2.9)])
mur(8, 12, 18, 12, .7, H_RUE, "brique", "brique", [(13.4, 2.2, 0, 2.5), (10.3, 2.4, .5, 2.7), (16.3, 2.2, .5, 2.7)])
B.f = B.f  # (les salles d'accueil sont doublées en enduit plus bas)
mur(-18, -4, 8, -4, 1.25, H_ATELIER, "enduit", "brique", [porte(-13.2), porte(-6.6), porte(-.1), porte(6.8), (-15.9, 2.2, .9, 2.35), (-9.1, 2.2, .9, 2.35), (-2.7, 2.2, .9, 2.35), (4.1, 2.4, .9, 2.35)])
B.boite("brique-blanche", 9, 0, -4, 2, 1.25, .24, "bas", "zZY", {"Y": "vert"}); B.boite("brique-blanche", 9, 1.25, -4, 2, 2.05, .24, "haut", "zZY")
for x, g, d in ((-11, "enduit", "enduit"), (-4.5, "enduit", "terre"), (2, "terre", "brique-blanche")): mur(x, -12, x, -4, 1.7, H_BUREAU + .05, g, d, [], .16)
mur(8, -4, 8, 12, 1.25, H_ATELIER, "brique", "enduit", [porte(.2), porte(4.4), porte(9.2, 1.7), (-2.3, 2, .9, 2.35), (2.3, 1.6, .9, 2.35)])
mur(8, 1.3, 18, 1.3, 1.25, H_BUREAU + .05, "brique-blanche", "enduit", [], .16)
mur(8, 6, 18, 6, 1.25, H_BUREAU + .05, "enduit", "noyer", [], .16)

# Châssis vitrés
fenetre(-10.65, -12, -9.55, -12, *FEN, 1); fenetre(-5.95, -12, -4.85, -12, *FEN, 1); fenetre(-2.95, -12, .45, -12, *FEN, 4); fenetre(6.3, -12, 9.5, -12, *FEN, 4)
fenetre(-18, -10, -18, -6, *FEN, 4); fenetre(-18, 3.3, -18, 5.9, 1.5, 2.9, 4, 2); fenetre(-18, 7.5, -18, 10.1, 1.5, 2.9, 4, 2)
FEN_HAUT = Pieces(); _o = O; O = FEN_HAUT  # châssis visibles seulement quand les murs sont hauts
for x in (-15.9, -9.1, -2.7): fenetre(x - 1.1, -4, x + 1.1, -4, .9, 2.35, 3)
fenetre(2.9, -4, 5.3, -4, .9, 2.35, 3); fenetre(8, -3.3, 8, -1.3, .9, 2.35, 3); fenetre(8, 1.5, 8, 3.1, .9, 2.35, 2)
fenetre(18, 7.4, 18, 10.6, *FEN, 4); fenetre(18, 2.9, 18, 4.5, 1.6, 2.5, 2); fenetre(4.3, 12, 6.5, 12, .9, 2.9, 3, 2)
fenetre(9.1, 12, 11.5, 12, .5, 2.7, 2); fenetre(15.2, 12, 17.4, 12, .5, 2.7, 2); fenetre(10, -10.1, 10, -7.1, .02, 2.55, 3)
O = _o

# Plafonds : dalle claire, lames de bois et gorges lumineuses dans les bureaux ; charpente métallique à l'atelier.
def plafond(x0, z0, x1, z1, y, lames="chene", sens="x"):
    B.boite("plafond", (x0 + x1) / 2, y, (z0 + z1) / 2, x1 - x0, .04, z1 - z0, "haut", "y")
    if lames:
        if sens == "x":
            for x in np.arange(x0 + .5, x1 - .3, .62): B.boite(lames, x, y - .16, (z0 + z1) / 2, .07, .16, z1 - z0 - .3, "haut", "xXy", dens=.5)
        else:
            for z in np.arange(z0 + .5, z1 - .3, .62): B.boite(lames, (x0 + x1) / 2, y - .16, z, x1 - x0 - .3, .16, .07, "haut", "zZy", dens=.5)
    for z in (z0 + .16, z1 - .16): FEN_HAUT.boite("led", ((x0 + x1) / 2, y - .05, z), (x1 - x0 - .4, .02, .04), .004, n=1)
plafond(-18, -12, -11, -4, H_BUREAU); plafond(-11, -12, -4.5, -4, H_BUREAU, "noyer"); plafond(-4.5, -12, 2, -4, H_BUREAU); plafond(2, -12, 10, -4, H_BUREAU, "chene-gris")
plafond(8, -4, 18, 1.3, H_BUREAU, None); plafond(8, 1.3, 18, 6, H_BUREAU, None); plafond(8, 6, 18, 12, H_BUREAU, "chene", "z")
B.boite("plafond", -5, H_ATELIER, 4, 26, .05, 16, "haut", "y")
for x in np.arange(-16.4, 8, 3.25):
    B.boite("vert", x, H_ATELIER - .3, 4, .2, .3, 15.8, "haut", "xXy", dens=.5)
    for z, s in ((-3.7, 1), (11.7, -1)): B.boite("vert", x, 0, z, .2, H_ATELIER - .3, .34, "haut", "xX" + ("Z" if s > 0 else "z"), dens=.5)
for z in (0, 4, 8): B.boite("acier-mat", -5, H_ATELIER - .42, z, 25.8, .12, .12, "haut", "zZy", dens=.5)
for z in (-1.2, 10.2): FEN_HAUT.tour("tole", [(.24, -12.6), (.24, 12.6)], (-5, 4.15, z), "x", 20)

for s in ((-18, -12, -11, -12, 1), (-11, -12, -4.5, -12, 1), (-4.5, -12, 2, -12, 1), (2, -12, 10, -12, 1)): plinthe(*s)
for x, a, b in ((-18, -12, -4), (-18, -4, 12)): plinthe(x, a, x, b, 1, led="led" if b < 0 else None)
for x in (-11, -4.5, 2): plinthe(x, -12, x, -4, 1); plinthe(x, -12, x, -4, -1)
plinthe(8, 6, 18, 6, 1); plinthe(8, 1.3, 18, 1.3, 1, led="led-verte"); plinthe(8, 1.3, 18, 1.3, -1); plinthe(18, 6, 18, 12, -1); plinthe(8, 6, 18, 6, -1, led="led-verte"); plinthe(10, -4, 18, -4, 1)

# ================= Outils de décor =================
def plan_travail(x, z, w, d, h=.74, dessus="chene", pied="noir", ep=.045):
    B.boite(dessus, x, h - ep, z, w, ep, d, "bas", "xXzZYy")
    for sx in (-1, 1):
        for sz in (-1, 1): O.boite(pied, (x + sx * (w / 2 - .06), (h - ep) / 2 + .015, z + sz * (d / 2 - .06)), (.045, h - ep - .03, .045), .006, n=1)
        O.boite(pied, (x + sx * (w / 2 - .06), .06, z), (.04, .03, d - .1), .005, n=1)
    O.boite(pied, (x, h - ep - .03, z), (w - .12, .04, d - .2), .006, n=1)

def moniteur(x, z, y, ry=0., l=.62, h=.36, courbe=0):
    c, s = math.cos(ry), math.sin(ry); P = Pieces()
    P.boite("noir", (0, .3, 0), (l, h, .025), .01, n=1); P.boite("ecran", (0, .3, .0135), (l - .02, h - .02, .002), .001, n=1); P.boite("acier", (0, .1, -.03), (.04, .2, .02), .004, n=1); P.boite("acier", (0, .008, -.02), (.24, .014, .16), .006, n=1)
    P.boite("blanc", (0, .012, .3), (.42, .016, .13), .006, n=1); P.boite("blanc", (.3, .012, .3), (.06, .02, .1), .009, n=1)
    place(P, x, y, z, ry); ecrans.append([round(x + s * .015, 3), round(y + .3, 3), round(z + c * .015, 3), round(ry, 3), l - .02, h - .02])

def place(P, x, y, z, ry=0., dest=None):
    c, s = math.cos(ry), math.sin(ry); R = np.array([[c, 0, s], [0, 1, 0], [-s, 0, c]])
    for m, l in P.m.items():
        for v, n, f, u in zip(l[0], l[1], [None] * len(l[0]), l[3]): pass
        v, n, f, u = np.vstack(l[0]), np.vstack(l[1]), np.vstack(l[2]), np.vstack(l[3])
        (dest or O).tri(m, v @ R.T + [x, y, z], n @ R.T, f, u)

def lampe(nom, x, z, y, h_plafond, r=.3, w=40.):
    """Suspension : le bas du meuble arrive à y ; le câble rejoint le plafond."""
    haut = {"light.pendant-industrial": 1.355, "light.pendant-modern": .952}[nom]
    meubles.append([nom, x, round(y, 3), z, 0, 1, "haut"])
    if y + haut < h_plafond: FEN_HAUT.tube("noir", [(x, y + haut - .02, z), (x, h_plafond, z)], .008, 5)
    lampes.append((x, y + .1, z, r, w))
ecrans = []

# ================= Planning =================
B.boite("tapis", -14.6, .03, -8.2, 4.6, .012, 3.6, "bas", "xXzZY")
plan_travail(-14.6, -9.6, 3.2, 1.15)
for x in (-15.6, -14.6, -13.6): pose("chair.dining", x, -8.75, N)
for x in (-15.1, -14.1): pose("chair.dining", x, -10.5, S)
O.boite("papier", (-15.2, .745, -9.5), (.42, .004, .3), .001, rz=0, n=1); O.boite("vert-clair", (-14.2, .75, -9.7), (.3, .015, .21), .004, n=1)
pose("decor.vase-ceramic", -13.5, -9.6, 0, .74); pose("plant.floor-tall", -17.4, -11.4); pose("plant.floor-02", -11.6, -4.7); pose("cabinet.wood-modern", -17.55, -8.1, E_)
pose("decor.books", -17.55, -7.6, E_, .68); pose("plant.table", -17.55, -8.8, 0, .68)
for x in (-15.6, -13.6): lampe("light.pendant-industrial", x, -8.3, 2.3, H_BUREAU)

# ================= Direction =================
B.boite("tapis", -7.6, .03, -7.6, 4.4, .012, 3.8, "bas", "xXzZY")
B.boite("noyer", -8.3, .68, -9.6, 2.5, .06, 1.05, "bas", "xXzZYy"); B.boite("noyer", -9.4, 0, -9.6, .06, .68, .95, "bas", "xXzZ"); B.boite("noyer", -7.4, 0, -9.6, .45, .68, .95, "bas", "xXzZ"); B.boite("noyer", -8.4, .3, -10.0, 1.95, .38, .03, "bas", "zZ")
for y in (.24, .46): O.boite("laiton", (-7.4, y, -9.115), (.16, .012, .014), .003, n=1)
moniteur(-8.75, -9.75, .74, N + .25); moniteur(-8.0, -9.75, .74, N - .2)
pose("chair.arm-modern", -8.4, -10.75, S); pose("chair.lounge-midcentury", -6.0, -8.6, -.9); pose("sofa.two-seat", -5.15, -6.35, OU); pose("table.side-low", -5.15, -7.75, OU); pose("decor.vase-brass", -5.15, -7.75, 0, .55, .7)
for z in (-9.6, -8.3): pose("shelf.display-oak", -10.68, z, E_)
pose("decor.books", -10.68, -9.6, E_, .83); pose("plant.table", -10.68, -8.4, 0, .83); pose("decor.vase-ceramic", -10.68, -8.05, 0, 1.55, .8)
pose("plant.floor-tall", -4.98, -11.4); pose("plant.floor-02", -10.5, -4.75)
for i, z in enumerate((-9.2, -10.1)): pose("art.frame-portrait", -4.6, z, OU, 1.2)
for x in (-9.0, -7.6): lampe("light.pendant-modern", x, -9.6, 1.85, H_BUREAU)

# ================= Facturation =================
for x in (-3.0, -.3): plan_travail(x, -9.7, 1.9, .85); moniteur(x - .3, -9.8, .74, N + .2); moniteur(x + .38, -9.8, .74, N - .2); pose("chair.arm-modern", x, -10.7, S, 0, .92)
pose("shelf.steel-modern", -4.0, -7.6, E_); pose("shelf.display-oak", 1.72, -9.9, OU)
pose("decor.books", -4.0, -7.3, E_, .86); pose("decor.books", -4.0, -8.1, E_, 1.42); pose("decor.books", 1.72, -9.9, OU, .83); pose("plant.table", -3.9, -7.9, 0, .86)
O.boite("noir", (1.45, .5, -6.2), (.62, 1.0, .6), .02, n=1); O.tour("laiton", [(.09, 0), (.09, .03), (.03, .05), (.001, .05)], (1.13, .62, -6.2), "x", 20, -1)
for x in (-3.3, .1):
    for k in range(3): O.boite("papier", (x + .62, .75 + k * .012, -9.55), (.21, .01, .3), .002, n=1)
pose("plant.floor-02", -4.0, -4.8); pose("plant.floor-tall", 1.45, -11.45); pose("chair.shell-stacking", -1.2, -5.4, 2.6)
B.boite("tapis", -1.3, .03, -7.2, 3.8, .012, 2.6, "bas", "xXzZY")
for x in (-3.0, -.3): lampe("light.pendant-industrial", x, -9.6, 1.75, H_BUREAU)

# ================= Équipe =================
for i in range(6):
    x = 2.75 + i * .52; O.boite("vert" if i % 2 else "vert-clair", (x, 1.0, -11.55), (.5, 1.9, .5), .012, n=1); O.boite("acier", (x + .16, 1.05, -11.29), (.02, .13, .02), .006, n=1)
    for k in range(4): O.boite("noir", (x, 1.68 + k * .04, -11.298), (.22, .012, .004), .001, n=1)
B.boite("chene", 4.0, .42, -10.75, 2.9, .05, .38, "bas", "xXzZYy")
for x in (2.8, 5.2): O.boite("noir", (x, .21, -10.75), (.05, .42, .32), .006, n=1)
for cx, cz in ((7.6, -9.2), (6.2, -6.4)):
    pose("table.cafe-round", cx, cz)
    for k in range(3): a = k * 2.094 + .5; pose("chair.shell-stacking", cx + math.sin(a) * .78, cz + math.cos(a) * .78, a + N)
B.boite("vert", 9.45, 0, -5.9, .62, .9, 2.6, "bas", "xXzZ"); B.boite("chene", 9.43, .9, -5.9, .72, .05, 2.7, "bas", "xXzZYy")
O.boite("noir", (9.5, 1.13, -5.3), (.34, .36, .3), .03, n=2); O.boite("acier", (9.4, 1.0, -5.3), (.2, .02, .24), .006, n=1); O.boite("rouge", (9.5, 1.15, -6.8), (.26, .4, .3), .04, n=2)
for k in range(4): O.tour("blanc", [(.03, 0), (.04, .03), (.042, .085), (.036, .085), (.034, .02), (.001, .015)], (9.35, .95, -5.75 - k * .13), "y", 14)
pose("plant.floor-tall", 2.55, -4.75); pose("planter.box-low", 9.45, -10.6, OU); pose("sofa.two-seat", 2.62, -7.7, E_)
for x, z in ((7.6, -9.2), (6.2, -6.4)): lampe("light.pendant-industrial", x, z, 2.35, H_BUREAU)

# ================= Atelier =================
for x in BAIES:
    for s in (-1, 1): B.boite("jaune", x + s * 2.35, .03, 7.6, .09, .002, 7.6, "bas", "Y", dens=.6)
B.boite("vert-clair", -5, .03, 3.15, 25, .002, .08, "bas", "Y", dens=.6); B.boite("vert-clair", -5, .03, 2.0, 25, .002, .08, "bas", "Y", dens=.6)
# Établi, panneau d'outils
B.boite("chene", -4.6, .86, -3.2, 6.4, .07, .85, "bas", "xXzZYy")
for i in range(5):
    x = -7.35 + i * 1.375; O.boite("vert", (x, .43, -3.24), (1.2, .82, .72), .015, n=1)
    for k in range(4): O.boite("acier", (x, .2 + k * .19, -2.87), (.7, .018, .02), .005, n=1); O.boite("noir", (x, .29 + k * .19, -2.879), (1.14, .004, .004), .001, n=1)
O.boite("vert", (-4.6, 1.55, -3.83), (6.3, 1.1, .03), .01, n=1)
rg = np.random.default_rng(4)
for i in range(34):
    x = -7.5 + i * .175; h = .16 + rg.random() * .2; O.boite(("acier", "acier", "rouge", "laiton")[i % 4], (x, 1.85 - h / 2 - (i % 2) * .42, -3.79), (.03 + .02 * (i % 3), h, .018), .007, n=1)
    if i % 2: O.tour("acier", [(.045, -.008), (.045, .008), (.026, .008), (.026, -.008)], (x, 1.86 - (i % 4) * .1, -3.79), "z", 12)
O.boite("bleu", (-6.9, 1.02, -3.1), (.26, .16, .2), .03); O.boite("acier", (-6.9, 1.13, -3.02), (.34, .07, .1), .015, n=1); O.tube("acier", [(-6.9, 1.02, -2.9), (-6.9, 1.02, -2.62)], .014); O.tube("acier", [(-7.02, 1.02, -2.62), (-6.78, 1.02, -2.62)], .01)
O.boite("acier-mat", (-3.6, 1.05, -3.2), (.62, .3, .42), .05); [O.tour("acier", [(.055, 0), (.055, .12), (.04, .13), (.001, .13)], (-3.8 + k * .13, 1.18, -3.2), "y", 14) for k in range(4)]
O.boite("carton", (-2.5, 1.06, -3.25), (.4, .3, .36), .01, n=1)
def servante(x, z, ry=0.):
    P = Pieces(); P.boite("rouge", (0, .52, 0), (.72, .8, .46), .025)
    for k in range(6): P.boite("acier", (0, .24 + k * .115, .238), (.6, .014, .016), .004, n=1); P.boite("noir", (0, .19 + k * .115, .2315), (.68, .005, .003), .001, n=1)
    P.boite("noir", (0, .94, 0), (.74, .03, .48), .012, n=1); P.tube("acier", [(-.4, .86, -.18), (-.4, .86, .18)], .014)
    for sx in (-1, 1):
        for sz in (-1, 1): P.tour("gomme", [(.001, -.02), (.055, -.02), (.06, 0), (.055, .02), (.001, .02)], (sx * .28, .06, sz * .16), "z", 14)
    for k in range(5): P.boite("acier", (-.2 + k * .1, .965, .05), (.022, .012, .2), .005, n=1)
    place(P, x, .03, z, ry)
servante(-10.2, 5.0, S); servante(-3.1, 5.0, S); servante(-16.9, 5.6, E_); servante(7.3, 5.4, OU); servante(-1.0, -3.3, S)
# Compresseur, presse, moteur sur pied, pneus
O.tour("vert", [(.001, -.95), (.2, -.93), (.33, -.82), (.36, -.7), (.36, .7), (.33, .82), (.2, .93), (.001, .95)], (1.6, .62, -3.3), "x", 28); O.boite("noir", (1.4, 1.12, -3.3), (.5, .34, .36), .05); O.tour("noir", [(.001, 0), (.2, 0), (.2, .05), (.001, .05)], (1.9, 1.12, -3.05), "z", 24)
for x in (1.0, 2.2): O.boite("noir", (x, .15, -3.3), (.06, .3, .5), .01, n=1)
for x in (3.35, 4.35): O.boite("jaune", (x, .95, -3.4), (.11, 1.85, .16), .012, n=1)
O.boite("jaune", (3.85, 1.85, -3.4), (1.1, .2, .2), .015, n=1); O.boite("acier-mat", (3.85, .75, -3.4), (1.0, .14, .3), .012, n=1); O.tour("acier", [(.09, 0), (.09, .42), (.05, .43), (.05, .75), (.001, .75)], (3.85, 1.0, -3.4), "y", 20); O.boite("jaune", (3.85, .06, -3.4), (1.2, .08, .7), .012, n=1)
mx, mz = 5.6, 10.2
O.boite("acier-mat", (mx, .95, mz), (.62, .42, .46), .05); O.boite("acier", (mx, 1.2, mz), (.6, .1, .3), .03); O.boite("laiton", (mx, 1.29, mz), (.56, .09, .16), .03); [O.tube("acier-mat", [(mx - .22 + k * .15, 1.1, mz + .22), (mx - .22 + k * .15, 1.0, mz + .36), (mx - .1 + k * .08, .78, mz + .38)], .028, 8) for k in range(4)]
O.tour("acier-mat", [(.001, -.03), (.17, -.03), (.17, .03), (.001, .03)], (mx - .36, .92, mz), "x", 26); O.tour("noir", [(.05, 0), (.05, .7)], (mx, .06, mz), "y", 12); O.boite("rouge", (mx, .09, mz), (1.0, .07, .1), .01, n=1); O.boite("rouge", (mx, .09, mz), (.1, .07, .9), .01, n=1)
def pneus(x, z, n, y=0.):
    for i in range(n): O.tour("gomme", [(.2, -.085), (.27, -.1), (.3, -.075), (.31, -.03), (.31, .03), (.3, .075), (.27, .1), (.2, .085), (.185, 0), (.2, -.085)], (x + (i % 2) * .02, y + .13 + i * .2, z), "y", 26); O.tour("acier", [(.19, -.07), (.17, -.06), (.17, .03), (.06, .05), (.001, .05)], (x + (i % 2) * .02, y + .13 + i * .2, z), "y", 22)
pneus(4.4, 11.2, 4); pneus(5.1, 11.35, 3); pneus(-10.1, 11.3, 4); pneus(-3.1, 11.3, 3)
# Ponts à deux colonnes
for x in BAIES[:2]:
    for s in (-1, 1):
        cx = x + s * 1.62; O.boite("vert", (cx, 1.6, 7.4), (.3, 3.1, .42), .03); O.boite("noir", (cx - s * .152, 1.6, 7.4), (.01, 2.9, .16), .003, n=1); O.boite("acier-mat", (cx, .05, 7.4), (.62, .05, .8), .01, n=1); O.boite("laiton", (cx, 3.17, 7.4), (.34, .05, .46), .012, n=1)
        O.boite("noir", (cx + s * .17, 1.35, 7.4), (.1, .3, .22), .02, n=1)
    FEN_HAUT.boite("vert", (x, 3.3, 7.4), (3.5, .16, .24), .02, n=1)
    O.boite("noir", (x + 1.62, 1.5, 7.66), (.2, .34, .1), .015, n=1); O.tour("rouge", [(.03, 0), (.03, .02), (.001, .026)], (x + 1.58, 1.6, 7.71), "z", 12); O.tour("vert-clair", [(.024, 0), (.024, .015), (.001, .02)], (x + 1.58, 1.5, 7.71), "z", 12)
for sx in (-1, 1):
    for z in (5.0, 9.9): O.boite("vert", (.6 + sx * 1.5, 1.1, z), (.2, 2.15, .2), .02, n=1); O.boite("laiton", (.6 + sx * 1.5, 2.2, z), (.23, .05, .23), .01, n=1); O.boite("acier-mat", (.6 + sx * 1.5, .05, z), (.4, .04, .4), .008, n=1)
# Cabine de peinture
cx, cz = -13.9, .1
B.boite("blanc", cx, .03, cz, 6.6, .06, 4.0, "bas", "xXzZY"); B.boite("blanc", cx, .09, cz - 1.98, 6.6, 2.5, .08, "bas", "zZXxY", {"Y": "vert"})
for x in (-3.26, 3.26):
    for z in (-1.98, 1.98): O.boite("vert", (cx + x, 1.33, cz + z), (.12, 2.6, .12), .012, n=1)
for z in (-1.98, 1.98): O.boite("vert", (cx, 2.65, cz + z), (6.64, .12, .14), .012, n=1)
for x in (-3.26, 0, 3.26): O.boite("vert", (cx + x, 2.65, cz), (.12, .12, 4.0), .012, n=1)
O.grille("verre", [[(cx - 3.2, .1, cz + 1.98), (cx + 3.2, .1, cz + 1.98)], [(cx - 3.2, 2.6, cz + 1.98), (cx + 3.2, 2.6, cz + 1.98)]]); O.grille("verre", [[(cx - 3.26, .1, cz + 1.9), (cx - 3.26, .1, cz - 1.9)], [(cx - 3.26, 2.6, cz + 1.9), (cx - 3.26, 2.6, cz - 1.9)]])
for z in (-1.3, 1.3): O.boite("led", (cx, 2.6, cz + z), (5.8, .04, .12), .01, n=1)
for k in range(5): O.boite("acier-mat", (cx - 2.6 + k * 1.3, .094, cz), (1.1, .006, 3.4), .002, n=1)
for k in range(5): O.tour(("cuivre", "vert-clair", "bleu", "laiton", "blanc")[k], [(.11, 0), (.12, .02), (.12, .26), (.105, .275), (.001, .27)], (cx + 3.75, .03, cz - 1.4 + k * .34), "y", 18)
for x in (-14.8, -6.6, 1.2):
    for z in (1.2, 7.6): lampe("light.pendant-industrial", x, z, 3.05, H_ATELIER, .5, 90)
pose("plant.floor-tall", 7.4, -3.3); pose("bench.painted", 7.45, 2.4, OU); pose("planter.box-long", 7.55, 6.9, OU)
O.tour("rouge", [(.001, 0), (.075, 0), (.08, .02), (.08, .44), (.05, .5), (.02, .51), (.02, .56), (.001, .56)], (7.62, .35, 11.3), "y", 18)

# ================= Pièces =================
for zz in (-3.45, -1.75):
    for x in (12.0, 14.05, 16.1):
        for dx in (-.98, .98):
            for dz in (-.27, .27): O.boite("vert", (x + dx, 1.12, zz + dz), (.05, 2.2, .05), .005, n=1)
        for k, y in enumerate((.16, .72, 1.28, 1.84)):
            B.boite("chene-gris", x, y, zz, 1.94, .03, .6, "bas", "xXzZYy", dens=.6)
            if k == 2: continue  # bacs suivis par l'application
            xx = x - .9
            while xx < x + .75:
                w = .2 + rg.random() * .28; h = .16 + rg.random() * .26; m = ("carton", "carton", "bleu", "carton", "vert-clair", "acier-mat", "carton")[rg.integers(7)]
                O.boite(m, (xx + w / 2, y + .03 + h / 2, zz + rg.uniform(-.05, .05)), (w - .02, h, .42), .012, n=1)
                if m == "carton": O.boite("papier", (xx + w / 2, y + .03 + h * .55, zz + .262 if rg.random() < 2 else 0), (w * .4, h * .25, .003), .001, n=1)
                xx += w + .03
B.boite("vert", 13.6, 0, .85, 3.4, .95, .6, "bas", "xXzZ"); B.boite("chene", 13.6, .95, .85, 3.5, .05, .7, "bas", "xXzZYy"); moniteur(12.7, .95, 1.0, N)
O.boite("carton", (14.3, 1.15, .85), (.42, .3, .34), .008, n=1); O.boite("carton", (14.75, 1.1, .8), (.3, .2, .3), .008, n=1); pneus(17.4, .6, 5); pneus(16.7, .75, 3)
pose("plant.floor-02", 8.6, -3.4); pose("stool.bar-metal", 12.8, .2, S)
for x in (11.4, 15.2): lampe("light.pendant-industrial", x, -.4, 2.35, H_BUREAU)

# ================= Conformité =================
for m, x, z in (("vert", 17.3, 2.0), ("jaune", 17.3, 2.75), ("bleu", 17.3, 3.5), ("rouge", 16.55, 2.0), ("acier-mat", 16.55, 2.75)):
    O.tour(m, [(.28, .0), (.29, .02), (.285, .28), (.3, .3), (.285, .32), (.285, .58), (.3, .6), (.285, .62), (.29, .86), (.27, .88), (.26, .86), (.001, .86)], (x, .13, z), "y", 28); O.tour("noir", [(.035, 0), (.035, .02), (.001, .02)], (x + .14, .985, z), "y", 12)
B.boite("jaune", 16.95, .03, 2.75, 1.7, .1, 2.4, "bas", "xXzZY", {"Y": "noir"})
plan_travail(12.6, 2.05, 2.0, .8); moniteur(12.6, 1.95, .74, S); pose("chair.arm-modern", 12.6, 2.95, N, 0, .92)
O.boite("jaune", (14.6, .95, 5.62), (1.1, 1.8, .5), .02, n=1); O.boite("noir", (14.6, .95, 5.368), (.006, 1.7, .004), .001, n=1); O.boite("acier", (14.52, 1.0, 5.35), (.02, .2, .03), .006, n=1)
for k in range(3): O.tour("rouge", [(.001, 0), (.07, 0), (.075, .02), (.075, .4), (.05, .46), (.02, .47), (.02, .52), (.001, .52)], (9.3 + k * .32, .06, 5.65), "y", 18); O.boite("noir", (9.3 + k * .32, .6, 5.65), (.03, .05, .12), .01, n=1)
pose("shelf.steel-frame", 11.5, 5.62, N); pose("decor.books", 11.5, 5.62, N, 1.12, .9); pose("plant.floor-tall", 17.5, 5.5); pose("plant.floor-02", 8.55, 1.95)
for x in (12.6, 15.4): lampe("light.pendant-modern", x, 3.4, 2.0, H_BUREAU)

# ================= Clients =================
B.boite("vert", 13.0, 0, 7.55, 3.3, 1.04, .62, "bas", "xXzZ"); B.boite("chene", 13.0, 1.04, 7.55, 3.45, .05, .78, "bas", "xXzZYy")
for k in range(22): B.boite("chene", 11.45 + k * .148, .1, 7.875, .07, .86, .03, "bas", "xXZ", dens=.6)
O.boite("led", (13.0, 1.0, 7.9), (3.3, .016, .016), .003, n=1); O.boite("laiton", (13.0, .06, 7.88), (3.3, .1, .02), .004, n=1); moniteur(13.9, 7.5, 1.09, N)
B.boite("tapis", 15.6, .03, 10.0, 3.8, .012, 2.9, "bas", "xXzZY")
pose("sofa.three-seat", 17.4, 9.9, OU); pose("chair.lounge-midcentury", 14.3, 10.7, 2.2); pose("table.coffee-round", 15.7, 9.8, .4); pose("decor.vase-tall", 15.8, 9.7, 0, .49); pose("ottoman.round", 15.4, 11.35, 0)
pose("plant.floor-tall", 17.45, 6.6); pose("plant.floor-tall", 8.6, 11.4); pose("plant.floor-02", 17.45, 11.5); pose("decor.vase-ceramic", 11.75, 7.55, 0, 1.09); pose("stool.bar-metal", 12.3, 8.5, N); pose("stool.bar-metal", 13.3, 8.5, N)
for x in (11.9, 13.0, 14.1): lampe("light.pendant-modern", x, 7.6, 1.75, H_BUREAU)
lampe("light.pendant-industrial", 15.7, 9.8, 1.85, H_BUREAU)


# ================= Assemblage =================
def lire(nom):
    b = open(f"{PH}/{nom}.glb", "rb").read(); n = struct.unpack("<I", b[12:16])[0]; j = json.loads(b[20:20 + n]); d = b[28 + n:]
    T = {5126: "<f4", 5123: "<u2", 5125: "<u4", 5121: "u1", 5122: "<i2", 5120: "i1"}; C = {"SCALAR": 1, "VEC2": 2, "VEC3": 3, "VEC4": 4}
    def acc(i):
        a = j["accessors"][i]; v = j["bufferViews"][a["bufferView"]]; c = C[a["type"]]; t = np.dtype(T[a["componentType"]]); o = v.get("byteOffset", 0) + a.get("byteOffset", 0); p = v.get("byteStride", c * t.itemsize)
        return np.ndarray((a["count"], c), t, d, o, (p, t.itemsize)).copy()
    img = lambda i: Image.open(io.BytesIO(d[j["bufferViews"][j["images"][i]["bufferView"]].get("byteOffset", 0):][:j["bufferViews"][j["images"][i]["bufferView"]]["byteLength"]]))
    return j, acc, img

def couleur_moyenne(nom):
    j, acc, img = lire(nom); m = j["materials"][0]["pbrMetallicRoughness"]["baseColorTexture"]["index"]; t = j["textures"][m]; i = t.get("source", t.get("extensions", {}).get("EXT_texture_webp", {}).get("source"))
    a = np.asarray(img(i).convert("RGB"), float) / 255; return tuple(np.mean(a**2.2, (0, 1)))
lin = lambda h: tuple((int(h[i:i + 2], 16) / 255)**2.2 for i in (1, 3, 5))
MOY = {k: lin(v[2]) for k, v in TEX.items()} | {k: v[0] for k, v in UNI.items()}

aire = {"bas": 0., "haut": 0.}
for f in B.f: aire[f[0]] += f[6] * f[7] * f[8]**2
print("surface", {k: round(v) for k, v in aire.items()}, "faces", len(B.f))
MARGE = 2
def ranger(fs, taille):
    """Range les faces en étagères dans l'image d'éclairage ; cherche la plus grande finesse qui tient."""
    lo, hi = 4., 60.
    for _ in range(18):
        d = (lo + hi) / 2; r = []; x = y = h = 0; ok = True
        dim = [(max(3, math.ceil(f[6] * d * f[8]) + 1), max(3, math.ceil(f[7] * d * f[8]) + 1)) for f in fs]
        for i in sorted(range(len(fs)), key=lambda i: (-min(dim[i]), -max(dim[i]))):
            w, k = dim[i]; tourne = k > w
            if tourne: w, k = k, w
            if w + 2 * MARGE > taille: ok = False; break
            if x + w + 2 * MARGE > taille: x = 0; y += h; h = 0
            if y + k + 2 * MARGE > taille: ok = False; break
            r.append((i, x + MARGE, y + MARGE, w, k, tourne)); x += w + 2 * MARGE; h = max(h, k + 2 * MARGE)
        if ok: lo, bon = d, r
        else: hi = d
    print("finesse", round(lo, 1), "px/m"); return bon

rangs = {}; geo = {}
for g, taille in (("bas", ATLAS), ("haut", ATLAS)):
    fs = [f for f in B.f if f[0] == g]; r = ranger(fs, taille); masque = np.zeros((taille, taille), np.int32); par = {}
    for i, x, y, w, k, t in r:
        _, mat, o, u, v, n, lu, lv, _d = fs[i]; masque[y:y + k, x:x + w] = i + 1
        P = np.array([o, o + u, o + u + v, o + v]); a = (x + .5) / taille, (y + .5) / taille, (x + w - .5) / taille, (y + k - .5) / taille
        q = np.array([(a[0], a[1]), (a[2], a[1]), (a[2], a[3]), (a[0], a[3])]) if not t else np.array([(a[0], a[1]), (a[0], a[3]), (a[2], a[3]), (a[2], a[1])])
        s = TEX.get(mat, (0, 1))[1]; du, dv = u / lu, v / lv; uv = np.array([(p @ np.abs(du) * np.sign(du.sum()), p @ np.abs(dv) * np.sign(dv.sum())) for p in P]) / s
        uv -= np.floor(uv.min(0))
        l = par.setdefault(mat, [[], [], [], []]); l[0].append(P); l[1].append(np.tile(n, (4, 1))); l[2].append(uv); l[3].append(q)
    geo[g] = {m: [np.concatenate(a) for a in l] for m, l in par.items()}; rangs[g] = masque

# ================= Calcul de la lumière =================
import bpy
bpy.ops.wm.read_factory_settings(use_empty=True); sc = bpy.context.scene; sc.render.engine = "CYCLES"; cy = sc.cycles; cy.device = "CPU"; cy.use_denoising = False; cy.max_bounces = 6; cy.diffuse_bounces = 5; cy.caustics_reflective = cy.caustics_refractive = False; cy.sample_clamp_indirect = 4
sc.world = bpy.data.worlds.new("m"); sc.world.use_nodes = True; fond = sc.world.node_tree.nodes["Background"]
b3 = lambda v: np.stack([v[:, 0], -v[:, 2], v[:, 1]], 1)
def matiere(nom, c, em=0., image=None):
    m = bpy.data.materials.new(nom); m.use_nodes = True; t = m.node_tree; p = t.nodes["Principled BSDF"]; p.inputs["Base Color"].default_value = (*c, 1); p.inputs["Roughness"].default_value = .9; p.inputs["Specular IOR Level"].default_value = .1
    if em: p.inputs["Emission Color"].default_value = (*c, 1); p.inputs["Emission Strength"].default_value = em
    if image: k = t.nodes.new("ShaderNodeTexImage"); k.image = image; t.nodes.active = k
    return m
def maillage(nom, v, f, mats, idx=None, uv=None):
    me = bpy.data.meshes.new(nom); me.from_pydata(b3(v).tolist(), [], f.tolist()); 
    for m in mats: me.materials.append(m)
    if idx is not None: me.polygons.foreach_set("material_index", idx)
    if uv is not None: l = me.uv_layers.new(name="lm"); l.data.foreach_set("uv", uv[np.concatenate(f)].astype(np.float32).ravel() if False else uv[f.ravel()].astype(np.float32).ravel())
    o = bpy.data.objects.new(nom, me); sc.collection.objects.link(o); return o
images = {g: bpy.data.images.new("lm-" + g, ATLAS, ATLAS, float_buffer=True) for g in geo}
for i in images.values(): i.colorspace_settings.name = "Non-Color"
obj = {}
for g, par in geo.items():
    v, f, idx, uv, mats, o = [], [], [], [], [], 0
    for k, (m, l) in enumerate(par.items()):
        n = len(l[0]); v.append(l[0]); uv.append(np.stack([l[3][:, 0], 1 - l[3][:, 1]], 1)); q = np.arange(n).reshape(-1, 4) + o; f.append(q); idx += [k] * len(q); o += n; mats.append(matiere(f"{g}-{m}", MOY[m], LED.get(m, 0), images[g]))
    obj[g] = maillage(g, np.vstack(v), np.vstack(f), mats, idx, np.vstack(uv))
def objets(nom, P):
    v, f, idx, mats, o = [], [], [], [], 0
    for k, (m, l) in enumerate((m, l) for m, l in P.m.items() if m != "verre"):
        q = np.vstack(l[2]); v.append(np.vstack(l[0])); f.append(q + o); idx += [k] * len(q); o += len(v[-1]); mats.append(matiere(nom + m, UNI[m][0], LED.get(m, 0)))
    return maillage(nom, np.vstack(v), np.vstack(f), mats, idx)
obj["objets"], obj["objets-haut"] = objets("objets", O), objets("objets-haut", FEN_HAUT)
cache = {}
for i, p in enumerate(meubles):
    nom, x, y, z, ry, s = p[:6]
    if nom.startswith("light"): continue
    if nom not in cache:
        j, acc, _ = lire(nom); vs, fs, o = [], [], 0
        def noeud(k, M):
            global vs, fs, o
            n = j["nodes"][k]; L = np.eye(4)
            if "matrix" in n: L = np.array(n["matrix"]).reshape(4, 4).T
            else:
                q = n.get("rotation", [0, 0, 0, 1]); X, Y, Z, W = q; R = np.array([[1 - 2 * (Y * Y + Z * Z), 2 * (X * Y - Z * W), 2 * (X * Z + Y * W)], [2 * (X * Y + Z * W), 1 - 2 * (X * X + Z * Z), 2 * (Y * Z - X * W)], [2 * (X * Z - Y * W), 2 * (Y * Z + X * W), 1 - 2 * (X * X + Y * Y)]])
                L[:3, :3] = R * n.get("scale", [1, 1, 1]); L[:3, 3] = n.get("translation", [0, 0, 0])
            M = M @ L
            if "mesh" in n:
                for pr in j["meshes"][n["mesh"]]["primitives"]:
                    a = j["accessors"][pr["attributes"]["POSITION"]]; v = acc(pr["attributes"]["POSITION"]).astype(float)
                    if a.get("normalized"): v /= {5122: 32767, 5120: 127, 5123: 65535, 5121: 255}[a["componentType"]]
                    vs.append(v @ M[:3, :3].T + M[:3, 3]); fs.append(acc(pr["indices"]).astype(int).reshape(-1, 3) + o); o += len(v)
            for c in n.get("children", []): noeud(c, M)
        for k in j["scenes"][0]["nodes"]: noeud(k, np.eye(4))
        me = maillage(nom, np.vstack(vs), np.vstack(fs), [matiere(nom, (.25, .22, .17) if "plant" not in nom else (.08, .14, .05))]); cache[nom] = me.data; sc.collection.objects.unlink(me); b = np.vstack(vs); print(nom, b.min(0).round(2), b.max(0).round(2))
    o3 = bpy.data.objects.new(f"m{i}", cache[nom]); o3.location = (x, -z, y + .03); o3.rotation_euler = (0, 0, ry); o3.scale = (s,) * 3; sc.collection.objects.link(o3)
# Sol extérieur, pour la lumière qui rebondit
ext = maillage("ext", np.array([[-60, -.12, 60], [60, -.12, 60], [60, -.12, -60], [-60, -.12, -60.]]), np.array([[0, 1, 2, 3]]), [matiere("ext", (.30, .30, .24))])
luminaires = []
for x, y, z, r, w in lampes:
    l = bpy.data.lights.new("l", "AREA"); l.shape = "DISK"; l.size = r * 1.2; l.energy = w * 1.5; l.color = (1, .80, .56); o = bpy.data.objects.new("l", l); o.location = (x, -z, y); sc.collection.objects.link(o); luminaires.append(o)
    l = bpy.data.lights.new("l", "POINT"); l.shadow_soft_size = .12; l.energy = w * .7; l.color = (1, .82, .60); o = bpy.data.objects.new("l", l); o.location = (x, -z, y + .02); sc.collection.objects.link(o); luminaires.append(o)
for x, z, sx, sz in ((-13.9, .1, 5.8, 2.6),):
    l = bpy.data.lights.new("l", "AREA"); l.shape = "RECTANGLE"; l.size, l.size_y = sx, sz; l.energy = 120; l.color = (1, .95, .86); o = bpy.data.objects.new("l", l); o.location = (x, -z, 2.55); sc.collection.objects.link(o); luminaires.append(o)
# Sondes : la lumière reçue par ce qui bouge (voitures, personnes, meubles)
GX, GZ, PG = np.arange(-18.75, 19, .5), np.arange(-12.75, 13, .5), .035
octa = np.array([[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1.]]) * PG; fo = np.array([[0, 2, 4], [4, 2, 1], [1, 2, 5], [5, 2, 0], [4, 3, 0], [1, 3, 4], [5, 3, 1], [0, 3, 5]])
ct = np.array([(x, 1.35, z) for z in GZ for x in GX]); sondes = maillage("sondes", (ct[:, None] + octa).reshape(-1, 3), (np.arange(len(ct))[:, None, None] * 6 + fo).reshape(-1, 3), [matiere("sonde", (.5, .5, .5))])
for a in ("visible_diffuse", "visible_glossy", "visible_shadow", "visible_transmission"): setattr(sondes, a, False)
sondes.data.color_attributes.new("c", "FLOAT_COLOR", "CORNER"); sondes.data.color_attributes.active_color_index = 0
bk = sc.render.bake; bk.use_pass_color = False; bk.use_pass_direct = bk.use_pass_indirect = True; bk.margin = 0

def cuire(o, spp, cible="IMAGE_TEXTURES"):
    t = time.time(); cy.samples = max(4, int(spp * Q)); bpy.ops.object.select_all(action="DESELECT"); o.select_set(True); bpy.context.view_layer.objects.active = o
    bpy.ops.object.bake(type="DIFFUSE", target=cible, pass_filter={"DIRECT", "INDIRECT"}); print("cuisson", o.name, round(time.time() - t), "s", flush=True)
def lisser(a, masque):
    """Adoucit le grain sans mélanger deux faces, puis déborde dans les marges."""
    for R, k in ((4, .05), (2, .02)):
        lum = np.sqrt(np.maximum(ndi.uniform_filter(a.mean(-1), 3), 0)); poids = np.zeros(lum.shape, np.float32); som = np.zeros(a.shape, np.float32)
        for dy in range(-R, R + 1):
            for dx in range(-R, R + 1):
                d = (dy, dx); w = (np.roll(masque, d, (0, 1)) == masque) * np.exp(-(dx * dx + dy * dy) / (R * R)) * np.exp(-((np.roll(lum, d, (0, 1)) - lum)**2) / k); poids += w; som += np.roll(a, d, (0, 1)) * w[..., None]
        a = som / np.maximum(poids, 1e-9)[..., None]
    i = ndi.distance_transform_edt(masque == 0, return_distances=False, return_indices=True); return a[i[0], i[1]]
def sortir(nom, a, ech):
    v = np.sqrt(np.clip(a / ech, 0, 1)); Image.fromarray((v * 255 + .5).astype(np.uint8)).save(f"{SORTIE}/lumiere-{nom}.webp", quality=90, method=5)
os.makedirs(SORTIE, exist_ok=True)
ECH = {"ouvert": 1.6, "jour": 1.0, "lampes": 3.0}
def regler(haut, ciel, lum):
    for n in ("haut", "objets-haut"): obj[n].hide_render = not haut
    fond.inputs[0].default_value = (.90, .97, 1.08, 1); fond.inputs[1].default_value = ciel
    for l in luminaires: l.hide_render = not lum
    for m in bpy.data.materials:
        e = next((LED[k] for k in LED if m.name.endswith(k)), 0)
        if e: m.node_tree.nodes["Principled BSDF"].inputs["Emission Strength"].default_value = e if lum else 0
for nom, haut, ciel, lum, cibles in (("ouvert", 0, 1, 0, ("bas",)), ("jour", 1, 2.2, 0, ("bas", "haut")), ("lampes", 1, 0, 1, ("bas", "haut"))):
    regler(haut, ciel, lum)
    for g in cibles:
        cuire(obj[g], {"ouvert": 96, "jour": 260, "lampes": 160}[nom]); a = np.array(images[g].pixels[:], np.float32).reshape(ATLAS, ATLAS, 4)[::-1, :, :3]
        a = lisser(np.nan_to_num(a), rangs[g]); print(nom, g, "médiane", np.median(a[rangs[g] > 0]).round(3), "p98", np.percentile(a[rangs[g] > 0], 98).round(2)); sortir(f"{g}-{nom}", a, ECH[nom])
    cuire(sondes, 512, "VERTEX_COLORS"); c = np.zeros(len(sondes.data.loops) * 4, np.float32); sondes.data.color_attributes[0].data.foreach_get("color", c); c = c.reshape(len(ct), 24, 4)[..., :3].mean(1).reshape(len(GZ), len(GX), 3)
    vide = c.mean(-1) < .004 * (1 if nom != "lampes" else .3); i = ndi.distance_transform_edt(vide, return_distances=False, return_indices=True); c = c[i[0], i[1]]; sortir(f"sondes-{nom}", c, ECH[nom])

# ================= Écriture =================
def ecrire_glb():
    G = Glb(); idm = {}
    def mat(nom):
        if nom not in idm:
            if nom in TEX: m = {"name": nom, "pbrMetallicRoughness": {"baseColorFactor": [*map(float, MOY[nom]), 1], "roughnessFactor": .8, "metallicFactor": 0}}
            elif nom == "verre": m = {"name": nom, "alphaMode": "BLEND", "doubleSided": True, "pbrMetallicRoughness": {"baseColorFactor": [.8, .9, .88, .16], "roughnessFactor": .05, "metallicFactor": 0}}
            else: c, r, k = UNI[nom]; m = {"name": nom, "pbrMetallicRoughness": {"baseColorFactor": [*c, 1], "roughnessFactor": r, "metallicFactor": k}}
            idm[nom] = len(G.d["materials"]); G.d["materials"].append(m)
        return idm[nom]
    G.d["meshes"], G.d["nodes"] = [], []
    def ajoute(nom, prims): G.d["nodes"].append({"name": nom, "mesh": len(G.d["meshes"])}); G.d["meshes"].append({"name": nom, "primitives": prims}); G.d["scenes"][0]["nodes"] = list(range(len(G.d["nodes"])))
    for g, par in geo.items():
        pr = []
        for m, (v, n, uv, lm) in par.items():
            q = np.arange(len(v)).reshape(-1, 4); f = np.concatenate([q[:, [0, 1, 2]], q[:, [0, 2, 3]]])
            pr.append({"attributes": {"POSITION": G.acces(v.astype("<f4"), "VEC3", 34962, True), "NORMAL": G.acces(n.astype("<f4"), "VEC3", 34962), "TEXCOORD_0": G.acces(uv.astype("<f4"), "VEC2", 34962), "TEXCOORD_1": G.acces(lm.astype("<f4"), "VEC2", 34962)}, "indices": G.acces(f.astype("<u4").ravel(), "SCALAR", 34963), "material": mat(m)})
        ajoute(g, pr)
    for nom, P in (("objets", O), ("objets-haut", FEN_HAUT)):
        pr = []
        for m, l in P.m.items(): pr.append({"attributes": {"POSITION": G.acces(np.vstack(l[0]).astype("<f4"), "VEC3", 34962, True), "NORMAL": G.acces(np.vstack(l[1]).astype("<f4"), "VEC3", 34962)}, "indices": G.acces(np.vstack(l[2]).astype("<u4").ravel(), "SCALAR", 34963), "material": mat(m)})
        ajoute(nom, pr)
    G.ecrire(f"{SORTIE}/batiment.glb"); print("batiment.glb", os.path.getsize(f"{SORTIE}/batiment.glb") // 1024, "Ko", sum(len(np.vstack(l[2])) for P in (O, FEN_HAUT) for l in P.m.values()), "triangles d'objets")
ecrire_glb()
json.dump({"meubles": meubles, "ecrans": ecrans, "lampes": [list(map(float, l[:3])) for l in lampes], "echelles": ECH, "grille": [float(GX[0] - .25), float(GZ[0] - .25), float(len(GX) * .5), float(len(GZ) * .5)], "matieres": {k: [v[0], v[1], [round(a / b, 3) for a, b in zip(MOY[k], couleur_moyenne(v[0]))]] for k, v in TEX.items()}}, open(f"{SORTIE}/plan.json", "w"), separators=(",", ":"))
