"""Fabrique les personnages de l'atelier (équipe, agents, passants) à partir des données MakeHuman (CC0).

Usage : python3 personnes.py <dossier makehuman-data/public/data> <target-list.json> <sortie>
Chaque personne = un GLB : un squelette simple, un maillage, des expressions (cligne, sourire, ouvre, rond, sourcils).
"""
import io, json, os, sys
import numpy as np
from PIL import Image, ImageChops, ImageFilter
from glb import Glb

DATA, LISTE, SORTIE = sys.argv[1:4]
SEULS = sys.argv[4:]
NV = 19158
CIBLES = [k[len("data/targets/"):-len(".target")] for k in json.load(open(LISTE))["targets"]]
CIBLES.sort()  # le fichier binaire suit l’ordre alphabétique
RANG = {k: i for i, k in enumerate(CIBLES)}
MORPH = np.memmap(f"{DATA}/targets/targets.bin", dtype="<i2", mode="r").reshape(-1, NV, 3)
cible = lambda n: MORPH[RANG[n]].astype(np.float32) * 1e-3
BASE = json.load(open(f"{DATA}/models/human_full_size.json"))


def quatre(l, j, t):
    k = j["influencesPerVertex"]
    a = np.array(l, t).reshape(-1, k)
    return np.pad(a, ((0, 0), (0, 4 - k)))


def lire(j):
    n = j["metadata"]["vertices"]
    f = np.array(j["faces"], dtype=np.int64).reshape(-1, 10)
    uv = np.array(j["uvs"][0], np.float32).reshape(-1, 2)
    return {"q": f[:, 1:5], "mat": f[:, 5], "quv": f[:, 6:10], "uv": uv, "si": quatre(j["skinIndices"], j, np.int64)[:n], "sw": quatre(j["skinWeights"], j, np.float32)[:n]}


CORPS = lire(BASE)
V0 = np.array(BASE["vertices"][:NV * 3], np.float32).reshape(-1, 3)
NOMS = [b["name"].replace("____head", "") for b in BASE["bones"]]
PARENT = {}
for b in BASE["bones"]:
    n = b["name"]
    if n.endswith("____head"):
        continue
    p = BASE["bones"][b["parent"]] if b["parent"] >= 0 else None
    while p and p["name"].replace("____head", "") == n:
        p = BASE["bones"][p["parent"]] if p["parent"] >= 0 else None
    PARENT[n] = p["name"].replace("____head", "") if p else None
OS = ["root", "spine05", "spine03", "spine01", "neck01", "head", "eye.L", "eye.R"]
for c in "LR":
    OS += [f"{n}.{c}" for n in ("clavicle", "upperarm01", "lowerarm01", "wrist", "finger1-1", "finger2-1", "finger2-2", "upperleg01", "lowerleg01", "foot")]
VERS = {}
for n in PARENT:
    k = n
    if n.startswith("finger") and n[6] in "345":  # les quatre doigts bougent ensemble
        k = "finger2-" + n[8:]
    while k not in OS:
        k = PARENT[k] or "root"
    VERS[n] = OS.index(k)
CARTE = np.array([VERS[n] for n in NOMS])
JOINT = BASE["metadata"]["joint_pos_idxs"]

EXPR = {"cligne": ["eye-left-closure", "eye-right-closure"], "sourire": ["mouth-corner-puller", "mouth-elevation*0.3", "eye-left-slit*0.25", "eye-right-slit*0.25"],
        "ouvre": ["mouth-open"], "rond": ["mouth-pursing"], "sourcils": ["eyebrows-left-up", "eyebrows-right-up"]}

# (style de base, visage, tenue, chaussures, cheveux, teinte des cheveux, teinte de la tenue)
P = {
    # Équipe
    "karim": dict(g="male", age=.35, eth="caucasian", peau="middleage_caucasian_male", ton=(.9, .82, .76), tenue="male_worksuit01", hab="vert", ch="shoes02", chev="short02", tch="#1c1512", barbe=True, v={"nose/nose-hump-morehump": .5, "chin/chin-width-max": .4, "head/head-square": .4}, muscle=.6),
    "lea": dict(g="female", age=.05, eth="caucasian", peau="young_caucasian_female", tenue="male_worksuit01", hab="blanc", ch="shoes02", chev="ponytail01", tch="#7a5630", v={"nose/nose-point-up": .4, "cheek/l-cheek-volume-inflate": .3, "cheek/r-cheek-volume-inflate": .3}),
    "samir": dict(g="male", age=.0, eth="african", eth2="caucasian", peau="young_caucasian_male", ton=(.82, .72, .64), tenue="male_worksuit01", hab="vert", ch="shoes04", chev="short01", tch="#16110f", v={"nose/nose-width3-max": .3, "head/head-oval": .5}),
    "hugo": dict(g="male", age=-.05, eth="caucasian", peau="young_caucasian_male", tenue="male_worksuit01", hab="vert", ch="shoes04", chev="short01", tch="#7a5836", v={"head/head-triangular": .4, "head/head-age-less": .4}, muscle=-.2),
    "antoine": dict(g="male", age=.55, eth="caucasian", peau="middleage_caucasian_male", tenue="male_casualsuit03", hab="ecru", ch="shoes01", chev="short04", tch="#6d655c", v={"head/head-rectangular": .5, "nose/nose-scale-vert-incr": .3}),
    "client": dict(g="male", age=.4, eth="caucasian", peau="middleage_caucasian_male", tenue="male_casualsuit02", hab="ciel", ch="shoes01", chev="short02", tch="#3b2a1e", v={"head/head-round": .5, "chin/chin-prominent-less": .3}),
    "passante": dict(g="female", age=.1, eth="asian", peau="young_asian_female", tenue="female_casualsuit01", hab="grenat", ch="shoes01", chev="long01", tch="#17120f", v={}),
    "passant": dict(g="male", age=.8, eth="caucasian", peau="old_caucasian_male", tenue="male_casualsuit03", hab="ardoise", ch="shoes01", chev="short04", tch="#b9b4ab", v={"head/head-oval": .4}),
    # Agents : un visage par salle
    "agent-atelier": dict(g="male", age=.3, eth="caucasian", peau="middleage_caucasian_male", tenue="male_casualsuit05", hab="sauge", ch="shoes04", chev="short01", tch="#4a3524", barbe=True, v={"head/head-square": .5, "chin/chin-width-max": .3}, muscle=.4),
    "agent-planning": dict(g="female", age=.12, eth="caucasian", peau="young_caucasian_female", tenue="female_casualsuit01", hab="sable", ch="shoes01", chev="Braid01", tch="#3a2517", v={"nose/nose-point-up": .3, "head/head-oval": .5}),
    "agent-pieces": dict(g="male", age=.0, eth="african", peau="young_african_male", ton=(1.2, 1.15, 1.1), tenue="male_casualsuit02", hab="brique", ch="shoes04", chev="afro01", tch="#120d0b", v={"head/head-oval": .3}),
    "agent-facturation": dict(g="female", age=.45, eth="caucasian", peau="middleage_caucasian_female", tenue="female_elegantsuit01", hab="nuit", ch="shoes01", chev="long01", tch="#4a3323", v={"head/head-rectangular": .3, "nose/nose-scale-vert-incr": .2}),
    "agent-clients": dict(g="female", age=.0, eth="african", eth2="caucasian", peau="young_african_female", ton=(1.25, 1.2, 1.15), tenue="female_elegantsuit01", hab="grenat", ch="shoes01", chev="long01", tch="#1a1210", v={"head/head-round": .3, "cheek/l-cheek-volume-inflate": .3, "cheek/r-cheek-volume-inflate": .3}),
    "agent-equipe": dict(g="male", age=.2, eth="asian", peau="middleage_asian_male", tenue="male_casualsuit02", hab="olive", ch="shoes04", chev="short02", tch="#14100e", v={"head/head-round": .4}),
    "agent-conformite": dict(g="female", age=.3, eth="asian", peau="middleage_asian_female", tenue="female_elegantsuit01", hab="prune", ch="shoes01", chev="ponytail01", tch="#1b1512", v={"head/head-oval": .5}),
    "agent-direction": dict(g="male", age=.6, eth="african", peau="middleage_african_male", ton=(1.25, 1.2, 1.15), tenue="male_elegantsuit01", hab=None, ch="shoes01", chev="short04", tch="#3d3a37", barbe=True, v={"head/head-rectangular": .4}),
}
HABITS = {"vert": "#24523f", "blanc": "#d9d8d2", "sauge": "#5f7f6b", "sable": "#c2ad86", "brique": "#8a5a42", "nuit": "#34495a", "grenat": "#7d3a3c", "olive": "#6b7352", "prune": "#5d5468", "ecru": "#ddd3bf", "ciel": "#8a9fae", "ardoise": "#46555a"}
hexa = lambda h: np.array([int(h[i:i + 2], 16) for i in (1, 3, 5)], np.float32) / 255


def morpho(p):
    g, a = p["g"], max(0.0, p["age"])
    eths = [p["eth"]] + ([p["eth2"]] if p.get("eth2") else [])
    v = V0.copy()
    for nom, w in (("young", 1 - a), ("old", a)):
        for e in eths:
            v += cible(f"macrodetails/{e}-{g}-{nom}") * w / len(eths)
        m = p.get("muscle", 0.0)
        for mus, wm in (("averagemuscle", 1 - abs(m)), ("maxmuscle" if m > 0 else "minmuscle", abs(m))):
            if wm:
                v += cible(f"macrodetails/universal-{g}-{nom}-{mus}-averageweight") * w * wm
                k = f"macrodetails/proportions/{g}-{nom}-{mus}-averageweight-idealproportions"
                if k in RANG:
                    v += cible(k) * w * wm * .7
    for k, w in p["v"].items():
        if k in RANG:
            v += cible(k) * w
        else:
            print("  cible absente", k)
    h = v[:13380, 1].max() - v[:13380, 1].min()
    return v * (p.get("h", 1.78 if g == "male" else 1.67) * 10 / h)


def proxy(genre, nom):
    f = next(x for x in (f"{DATA}/proxies/{genre}/{nom}/{nom}.json",) if os.path.exists(x))
    j = json.load(open(f))
    x = lire(j)
    m = j["metadata"]
    x["ref"], x["w"], x["off"] = np.array(m["ref_vIdxs"]), np.array(m["weights"], np.float32), np.array(m["offsets"], np.float32)
    x["del"] = np.array(m["deleteVerts"], bool) if m.get("deleteVerts") else np.zeros(NV, bool)
    x["dir"] = os.path.dirname(f)
    x["mat3"] = j["materials"][0]
    return x


pose = lambda x, v, off=True: (v[x["ref"]] * x["w"][..., None]).sum(1) + (x["off"] if off else 0)


def img(chemin, t, mode="RGB"):
    return Image.open(chemin).convert(mode).resize(t, Image.LANCZOS)


def teinte(im, coul, force=1.0):
    """Recolore un vêtement en gardant plis et coutures."""
    a = np.asarray(im.convert("RGB"), np.float32) / 255
    l = a @ np.array([.3, .59, .11], np.float32)
    l = l / max(.05, np.percentile(l, 70))
    b = hexa(coul)[None, None] * np.clip(l, .25, 1.6)[..., None]
    return Image.fromarray((np.clip(b * force + a * (1 - force), 0, 1) * 255).astype(np.uint8))


TISSU = {}


def tissu(im, ao, nom, coul):
    """Tenue de ville sans motif : haut uni à la couleur voulue, jean brut."""
    a = np.asarray(im, np.float32) / 255
    n = a.shape[0]
    Y, X = np.mgrid[0:n, 0:n] / n
    if nom == "female_elegantsuit01":
        bas = (Y < .55) & (X < .79)
    elif nom == "male_casualsuit03":
        bas = (Y < .6) & (X > .05) & (X < .81) & (a[..., 2] > a[..., 0] * 1.05)
    elif nom == "male_casualsuit05":
        bas = (Y > .55) & (X < .6)
    else:
        bas = (Y > .415) & (X < (.72 if nom.startswith("female") else .765))
    r = np.random.default_rng(8)
    trame = 1 + r.normal(0, .035, (n, n)) + .02 * np.sin(np.arange(n) * 2.1)[None] + .02 * np.sin(np.arange(n) * 2.1)[:, None]
    trame = trame[..., None]
    ombre = (np.asarray(ao, np.float32) / 255 * .55 + .5)[..., None] if ao else 1
    haut = hexa(coul)[None, None] * trame * ombre
    if nom == "male_casualsuit05":  # gilet sombre sur chemise unie
        gris = a.max(-1) - a.min(-1) < .06
        haut = np.where(gris[..., None], hexa("#2f3532") * trame * ombre, haut)
    l = (a @ np.array([.3, .59, .11], np.float32))[..., None]
    jean = hexa("#3d4650" if nom != "female_elegantsuit01" else "#3a3f42")[None, None] * (np.clip(l / .38, .5, 1.7) if nom != "female_elegantsuit01" else trame * ombre)
    return Image.fromarray((np.clip(np.where(bas[..., None], jean, haut), 0, 1) * 255).astype(np.uint8))


def normales(v, q):
    n = np.zeros_like(v)
    a, b, c, d = (v[q[:, i]] for i in range(4))
    f = np.cross(c - a, d - b)
    for i in range(4):
        np.add.at(n, q[:, i], f)
    return n / np.maximum(1e-9, np.linalg.norm(n, axis=1, keepdims=True))


def fabrique(nom, p):
    v = morpho(p)
    ex = {}
    for k, l in EXPR.items():
        d = 0
        for t in l:
            t, _, w = t.partition("*")
            d = d + cible(f"expression/units/caucasian/{t}") * float(w or 1)
        ex[k] = d
    tenue, ch, yeux, dents = proxy("clothes", p["tenue"]), proxy("clothes", p["ch"]), proxy("eyes", "Low-Poly"), proxy("teeth", "Teeth_Base")
    chev, sourc, cils = proxy("hair", p["chev"]), proxy("eyebrows", "eyebrow001" if p["g"] == "female" else "eyebrow006"), proxy("eyelashes", "Eyelashes01")
    sol = pose(ch, v)[:, 1].min()

    # Atlas opaque 2048 x 1024 : peau | tenue, puis chaussures, yeux, dents.
    A, N, R = Image.new("RGB", (2048, 1024), "#888"), Image.new("RGB", (1024, 512), (128, 128, 255)), Image.new("L", (512, 256), 200)
    tex = f"{DATA}/skins/{p['peau']}/textures/"
    peau = img(tex + sorted(x for x in os.listdir(tex) if "special" not in x)[0], (1024, 1024))
    if p.get("ton"):
        peau = Image.fromarray(np.clip(np.asarray(peau, np.float32) * np.array(p["ton"]), 0, 255).astype(np.uint8))
    g = np.random.default_rng(3).normal(0, 1, (1024, 1024))
    g = np.asarray(Image.fromarray((np.clip(g * 40 + 128, 0, 255)).astype(np.uint8)).filter(ImageFilter.GaussianBlur(.7)), np.float32) - 128
    peau = Image.fromarray(np.clip(np.asarray(peau, np.float32) * (1 + g[..., None] / 128 * .16), 0, 255).astype(np.uint8))
    A.paste(peau, (0, 0))
    lire_t = lambda x, suf: next((x["dir"] + "/textures/" + f for f in os.listdir(x["dir"] + "/textures") if f.endswith(suf)), None)
    def habit(x, t):
        d = img(x["dir"] + "/" + x["mat3"]["mapDiffuse"], t)
        ao = lire_t(x, "_ao.png")
        return ImageChops.multiply(d, img(ao, t).point(lambda k: int(90 + k * .65))) if ao else d
    if "casualsuit" in p["tenue"] or "female_elegant" in p["tenue"]:
        ao = lire_t(tenue, "_ao.png")
        t = tissu(img(tenue["dir"] + "/" + tenue["mat3"]["mapDiffuse"], (768, 768)), img(ao, (768, 768), "L") if ao else None, p["tenue"], HABITS[p["hab"]])
    else:
        t = habit(tenue, (768, 768))
        if p["hab"]:
            t = teinte(t, HABITS[p["hab"]])
    A.paste(t, (1024, 0))
    c = np.asarray(habit(ch, (256, 256)), np.float32)
    if p["g"] == "female":  # chaussettes et cuir assombris
        c = c * np.where(c.min(-1, keepdims=True) > 150, .22, .5)
    A.paste(Image.fromarray(c.astype(np.uint8)), (1024, 768))
    oeil = img(f"{DATA}/proxies/eyes/Low-Poly/textures/" + ("brown_eye.png" if os.path.exists(f"{DATA}/proxies/eyes/Low-Poly/textures/brown_eye.png") else "blue_eye.png"), (256, 256))
    o = np.asarray(oeil, np.float32); g = o.mean(-1, keepdims=True)
    iris = np.clip((o[..., :1] - o[..., 2:]) / 60, 0, 1)  # iris : brun plus sombre et moins rouge
    A.paste(Image.fromarray(np.clip(o * (1 - iris) + (g * .75 + o * .25) * np.array([1.05, .82, .62]) * iris, 0, 255).astype(np.uint8)), (1280, 768))
    A.paste(img(f"{DATA}/proxies/teeth/Teeth_Base/textures/teeth.png", (256, 256)), (1536, 768))
    nt = lire_t(tenue, "_normal.png")
    if nt:
        N.paste(img(nt, (384, 384)), (512, 0))
    nc = lire_t(ch, "_normal.png")
    if nc:
        N.paste(img(nc, (128, 128)), (512, 384))
    R.paste(140, (0, 0, 256, 256)); R.paste(225, (256, 0, 448, 192)); R.paste(120, (256, 192, 320, 256)); R.paste(12, (320, 192, 384, 256)); R.paste(60, (384, 192, 448, 256))
    case = {"peau": (0, 0, .5, 1), "tenue": (.5, 0, .375, .75), "ch": (.5, .75, .125, .25), "yeux": (.625, .75, .125, .25), "dents": (.75, .75, .125, .25)}

    # Atlas transparent 1024 x 512 : cheveux | sourcils, cils.
    T = Image.new("RGBA", (1024, 512), (0, 0, 0, 0))
    def poil(x, t, c):
        im = img(x["dir"] + "/" + x["mat3"]["mapDiffuse"], t, "RGBA")
        a = np.asarray(im, np.float32) / 255
        l = a[..., :3].mean(-1)
        ref = max(.08, np.average(l, weights=a[..., 3] + 1e-4))
        rgb = np.clip(hexa(c)[None, None] * np.clip((l / ref) ** .7, .45, 1.45)[..., None], 0, 1)
        return Image.fromarray((np.dstack([rgb, a[..., 3]]) * 255).astype(np.uint8), "RGBA")
    T.paste(poil(chev, (512, 512), p["tch"]), (0, 0))
    T.paste(poil(sourc, (256, 256), p["tch"]), (512, 0))
    T.paste(poil(cils, (256, 256), "#15110f"), (768, 0))
    case2 = {"chev": (0, 0, .5, 1), "sourc": (.5, 0, .25, .5), "cils": (.75, 0, .25, .5)}
    groupes = {"corps": [], "poils": []}
    if p.get("barbe"):
        A = barbe(A, v, p["tch"])
    cache = tenue["del"] | ch["del"]
    visible = (CORPS["mat"] == 0) & ~cache[CORPS["q"]].any(1)
    groupes["corps"].append(("peau", {**CORPS, "q": CORPS["q"][visible], "quv": CORPS["quv"][visible]}, lambda w, off=True: w))
    for k, x in (("tenue", tenue), ("ch", ch), ("yeux", yeux), ("dents", dents)):
        groupes["corps"].append((k, x, lambda w, off=True, x=x: pose(x, w, off)))
    for k, x in (("chev", chev), ("sourc", sourc), ("cils", cils)):
        groupes["poils"].append((k, x, lambda w, off=True, x=x: pose(x, w, off)))

    G = Glb()
    ech = lambda a: a * .1
    prims = []
    tri = 0
    for mat, (gr, cs) in enumerate((("corps", case), ("poils", case2))):
        S = {k: [] for k in ("p", "n", "uv", "j", "w", "i")}
        MO = {k: [] for k in EXPR}
        base = 0
        for k, x, f in groupes[gr]:
            pos = f(v)
            nor = normales(pos, x["q"])
            coins = np.stack([x["q"].ravel(), x["quv"].ravel()], 1)
            u, inv = np.unique(coins, axis=0, return_inverse=True)
            q = inv.reshape(-1, 4)
            pq = pos[x["q"]]
            t = np.concatenate([q[:, [0, 1, 2]], q[:, [0, 2, 3]]])
            t = t[(t[:, 0] != t[:, 1]) & (t[:, 1] != t[:, 2]) & (t[:, 2] != t[:, 0])]
            X, Y, W, H = cs[k]
            uv = x["uv"][u[:, 1]]
            uv = np.stack([X + np.clip(uv[:, 0], .002, .998) * W, Y + (1 - np.clip(uv[:, 1], .002, .998)) * H], 1)
            S["p"].append(pos[u[:, 0]]); S["n"].append(nor[u[:, 0]]); S["uv"].append(uv)
            si, sw = CARTE[x["si"][u[:, 0]]], x["sw"][u[:, 0]]
            if k in ("chev", "sourc", "cils", "dents"):
                si, sw = np.full_like(si, OS.index("head")), np.tile(np.array([1, 0, 0, 0], np.float32), (len(si), 1))
            if k == "yeux":
                si = np.zeros_like(si); si[:, 0] = np.where(pos[u[:, 0], 0] > 0, OS.index("eye.L"), OS.index("eye.R")); sw = np.tile(np.array([1, 0, 0, 0], np.float32), (len(si), 1))
            S["j"].append(si); S["w"].append(sw / np.maximum(1e-6, sw.sum(1, keepdims=True)))
            S["i"].append(t + base)
            for e, d in ex.items():
                MO[e].append(f(d, False)[u[:, 0]] if k != "tenue" and k != "ch" else np.zeros((len(u), 3), np.float32))
            base += len(u)
        C = {k: np.concatenate(a) for k, a in S.items()}
        # fusion des poids tombés sur le même os
        j, w = C["j"].copy(), C["w"].copy()
        for a in range(4):
            for b in range(a + 1, 4):
                m = (j[:, a] == j[:, b]) & (w[:, b] > 0)
                w[m, a] += w[m, b]; w[m, b] = 0
        j[w == 0] = 0
        P3 = C["p"].copy(); P3[:, 1] -= sol
        at = {"POSITION": G.acces(ech(P3).astype("<f4"), "VEC3", 34962, True), "NORMAL": G.acces(C["n"].astype("<f4"), "VEC3", 34962), "TEXCOORD_0": G.acces(C["uv"].astype("<f4"), "VEC2", 34962),
              "JOINTS_0": G.acces(j.astype("u1"), "VEC4", 34962), "WEIGHTS_0": G.acces(w.astype("<f4"), "VEC4", 34962)}
        cib = [{"POSITION": G.acces(ech(np.concatenate(MO[e])).astype("<f4"), "VEC3", 34962, True)} for e in EXPR]
        prims.append({"attributes": at, "indices": G.acces(C["i"].astype("<u4").ravel(), "SCALAR", 34963), "material": mat, "targets": cib})
        tri += len(C["i"])
    def webp(im, q):
        b = io.BytesIO(); im.save(b, "WEBP", quality=q, method=5); return G.image(b.getvalue())
    ORM = Image.merge("RGB", (Image.new("L", R.size, 255), R, Image.new("L", R.size, 0)))
    ta, tn, tr, tt = webp(A, 84), webp(N, 82), webp(ORM, 90), webp(T, 84)
    G.d["materials"] = [
        {"name": "corps", "pbrMetallicRoughness": {"baseColorTexture": {"index": ta}, "metallicRoughnessTexture": {"index": tr}, "metallicFactor": 0, "roughnessFactor": 1}, "normalTexture": {"index": tn, "scale": .9}},
        {"name": "poils", "doubleSided": True, "alphaMode": "MASK", "alphaCutoff": .35, "pbrMetallicRoughness": {"baseColorTexture": {"index": tt}, "metallicFactor": 0, "roughnessFactor": .78}},
    ]
    G.d["meshes"] = [{"name": nom, "primitives": prims, "weights": [0] * len(EXPR), "extras": {"targetNames": list(EXPR)}}]
    # Squelette sans rotation au repos : tourner un os = tourner dans les axes du corps.
    tete = {n: v[JOINT[(n if n not in ("eye.L", "eye.R") else n) + "____head"]].mean(0) for n in OS}
    for c in "LR":
        m = pose(yeux, v); m = m[m[:, 0] > 0] if c == "L" else m[m[:, 0] < 0]
        tete["eye." + c] = (m.min(0) + m.max(0)) / 2
    pt = np.array([tete[n] for n in OS]); pt[:, 1] -= sol; pt = ech(pt)
    noeuds, inv = [], []
    for i, n in enumerate(OS):
        q = PARENT[n]
        while q and q not in OS:
            q = PARENT[q]
        par = OS.index(q) if q else -1
        noeuds.append({"name": n.replace(".", "_"), "translation": [float(a) for a in pt[i] - (pt[par] if par >= 0 else 0)]})
        if par >= 0:
            noeuds[par].setdefault("children", []).append(i)
        m = np.eye(4, dtype=np.float32); m[:3, 3] = -pt[i]; inv.append(m.T.ravel())
    noeuds.append({"name": nom, "mesh": 0, "skin": 0})
    G.d["nodes"] = noeuds
    G.d["scenes"][0]["nodes"] = [0, len(noeuds) - 1]
    G.d["skins"] = [{"joints": list(range(len(OS))), "skeleton": 0, "inverseBindMatrices": G.acces(np.array(inv, "<f4"), "MAT4")}]
    G.ecrire(f"{SORTIE}/{nom}.glb")
    print(nom, "taille %.2f m" % (ech(v[:13380, 1].max() - sol)), "triangles", tri, os.path.getsize(f"{SORTIE}/{nom}.glb") // 1024, "Ko")


def barbe(A, v, coul):
    """Barbe courte : assombrit la mâchoire dans la texture de peau."""
    q, quv, m = CORPS["q"], CORPS["quv"], CORPS["mat"] == 0
    bouche = v[JOINT["oris05____head"]].mean(0); men = v[JOINT["jaw____tail"]].mean(0) if "jaw____tail" in JOINT else bouche
    c = v[q].mean(1)
    dy, dz = c[:, 1] - bouche[1], c[:, 2] - bouche[2]
    from PIL import ImageDraw
    M = Image.new("L", (1024, 1024), 0); d = ImageDraw.Draw(M)
    larg = np.abs(c[:, 0])
    zone = m & (dy < .16 + larg * .55) & (dy > -.62) & (dz > -1.05) & ~((np.abs(dy) < .085) & (larg < .24) & (dz > -.2))
    for i in np.where(zone)[0]:
        d.polygon([(float(u * 1024), float((1 - w) * 1024)) for u, w in CORPS["uv"][quv[i]]], fill=255)
    M = M.filter(ImageFilter.GaussianBlur(9))
    g = np.random.default_rng(5).uniform(.45, 1, (1024, 1024))
    k = np.asarray(M, np.float32) / 255 * g * .62
    a = np.asarray(A, np.float32).copy()
    a[:, :1024] = a[:, :1024] * (1 - k[..., None]) + hexa(coul) * 255 * k[..., None]
    return Image.fromarray(a.astype(np.uint8))


os.makedirs(SORTIE, exist_ok=True)
for n, p in P.items():
    if not SEULS or n in SEULS:
        fabrique(n, p)
