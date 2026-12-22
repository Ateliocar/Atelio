"""Modèle les voitures anciennes de l'atelier : formes génériques, sans logo ni marque.

Chaque carrosserie est une forme pleine définie par son profil, sa vue de dessus et sa coupe, avec des arrondis
fondus (champ de distance), puis transformée en maillage. Usage : python3 voitures.py <sortie> [noms...]
"""
import io, os, sys
import numpy as np
from PIL import Image
from scipy.interpolate import RegularGridInterpolator
from skimage.measure import marching_cubes
from formes import Pieces, courbe, doux, poly, smax, smin, trait
from glb import Glb

SORTIE, SEULS = sys.argv[1], sys.argv[2:]
PAS = .016

F = {
    "citadine": dict(W=1.58, roue=.28, ess=(-1.18, 1.22), k=.09, bas=.2,
        caisse=[(-1.74, .3), (-1.79, .5), (-1.77, .8), (-1.68, .93), (-.6, .94), (.8, .92), (1.35, .85), (1.68, .75), (1.78, .6), (1.76, .36)],
        toit=[(-1.72, .86), (-1.5, 1.26), (-1.36, 1.38), (-.7, 1.41), (.0, 1.39), (.18, 1.33), (.98, .86)], mont=[(-.62, -.5)], bande="noir", phares="rect", rail="noir"),
    "gti": dict(W=1.6, roue=.3, ess=(-1.17, 1.2), k=.075, bas=.19,
        caisse=[(-1.8, .3), (-1.86, .5), (-1.84, .82), (-1.74, .94), (-.6, .95), (.76, .93), (1.4, .88), (1.76, .8), (1.86, .66), (1.84, .34)],
        toit=[(-1.8, .86), (-1.56, 1.28), (-1.4, 1.39), (-.7, 1.42), (-.05, 1.4), (.12, 1.35), (.9, .86)], mont=[(-.6, -.46)], bande="noir", phares="ronds", rail="noir", large=1, alu=1),
    "deuxpattes": dict(W=1.18, roue=.31, ess=(-1.2, 1.2), k=.1, bas=.26, ailes=(.36, .42, .74),
        caisse=[(-1.78, .36), (-1.82, .6), (-1.66, .86), (-1.3, .97), (-.4, .99), (.72, .98), (1.2, .92), (1.52, .8), (1.62, .62), (1.62, .4)],
        toit=[(-1.6, .86), (-1.42, 1.18), (-1.05, 1.48), (-.5, 1.6), (.0, 1.59), (.3, 1.5), (.8, .9)], mont=[(-.98, -.9), (-.14, -.05)], phares="oeufs", rail="noir"),
    "quatrelle": dict(W=1.46, roue=.28, ess=(-1.2, 1.22), k=.07, bas=.24,
        caisse=[(-1.76, .32), (-1.82, .5), (-1.8, .84), (-1.72, .95), (-.6, .97), (.74, .96), (1.3, .93), (1.62, .86), (1.74, .72), (1.76, .38)],
        toit=[(-1.78, .86), (-1.7, 1.3), (-1.56, 1.47), (-.8, 1.52), (.02, 1.5), (.2, 1.44), (.82, .88)], mont=[(-1.06, -.98), (-.24, -.14)], phares="ronds", rail="chrome"),
    "coccinelle": dict(W=1.14, roue=.32, ess=(-1.2, 1.2), k=.2, bas=.24, ailes=(.38, .4, .77),
        caisse=[(-1.84, .34), (-1.92, .5), (-1.78, .72), (-1.45, .9), (-1.1, .97), (-.2, .98), (.7, .97), (1.15, .9), (1.5, .74), (1.7, .5), (1.68, .34)],
        toit=[(-1.6, .72), (-1.3, 1.08), (-.95, 1.34), (-.5, 1.47), (-.05, 1.49), (.25, 1.42), (.76, .9)], mont=[(-.5, -.4)], phares="ailes", rail="chrome"),
    "coupe": dict(W=1.6, roue=.31, ess=(-1.12, 1.16), k=.15, bas=.18,
        caisse=[(-2.0, .3), (-2.08, .48), (-2.0, .66), (-1.6, .8), (-1.0, .86), (.0, .86), (.8, .84), (1.4, .76), (1.86, .62), (2.02, .46), (1.98, .28)],
        toit=[(-1.8, .7), (-1.3, .95), (-.8, 1.17), (-.35, 1.28), (.02, 1.28), (.22, 1.21), (.95, .78)], mont=[(-.42, -.32)], phares="ronds", rail="chrome", alu=1, large=1),
    "berline": dict(W=1.72, roue=.32, ess=(-1.52, 1.6), k=.15, bas=.2,
        caisse=[(-2.28, .34), (-2.36, .52), (-2.24, .72), (-1.8, .86), (-1.2, .92), (.0, .93), (.9, .9), (1.5, .82), (2.05, .66), (2.32, .48), (2.3, .3)],
        toit=[(-2.0, .78), (-1.5, 1.04), (-1.0, 1.32), (-.5, 1.42), (.0, 1.43), (.25, 1.36), (.92, .86)], mont=[(-1.0, -.92), (-.16, -.07)], phares="ronds", rail="chrome"),
    "mini": dict(W=1.38, roue=.25, ess=(-1.0, 1.02), k=.09, bas=.17,
        caisse=[(-1.46, .28), (-1.54, .44), (-1.5, .72), (-1.38, .82), (-.4, .84), (.7, .83), (1.15, .79), (1.42, .7), (1.52, .52), (1.48, .28)],
        toit=[(-1.42, .76), (-1.24, 1.14), (-1.08, 1.28), (-.5, 1.33), (.0, 1.32), (.15, 1.26), (.76, .77)], mont=[(-.44, -.35)], phares="ronds", rail="chrome", toitblanc=1),
    "plage": dict(W=1.5, roue=.3, ess=(-1.14, 1.18), k=.06, bas=.26,
        caisse=[(-1.7, .34), (-1.76, .5), (-1.76, .94), (-1.6, .98), (-.72, .98), (-.5, .72), (.36, .72), (.58, .98), (1.2, .95), (1.62, .86), (1.72, .7), (1.72, .4)],
        toit=None, mont=[], phares="ronds", rail="noir"),
    "camionnette": dict(W=1.92, roue=.34, ess=(-1.5, 1.62), k=.09, bas=.24,
        caisse=[(-2.42, .34), (-2.48, .6), (-2.46, 1.0), (-2.42, 1.1), (1.4, 1.1), (1.75, 1.06), (2.25, .95), (2.44, .75), (2.44, .36)],
        toit=[(-2.46, 1.0), (-2.44, 1.9), (-2.34, 2.12), (-1.6, 2.17), (.6, 2.16), (.98, 2.1), (1.2, 1.94), (1.66, 1.02)], mont=[], phares="rect", rail="noir", fourgon=1),
}


MATS = {
    "peinture": dict(c=(1, 1, 1), r=.32, m=0), "verre": dict(c=(.10, .14, .15), r=.04, m=0, a=.42), "chrome": dict(c=(.86, .87, .88), r=.12, m=1), "sombre": dict(c=(.022, .024, .026), r=.62, m=0),
    "pneu": dict(c=(.025, .026, .028), r=.86, m=0), "jante": dict(c=(.62, .63, .63), r=.3, m=.85), "phare": dict(c=(.96, .97, .95), r=.06, m=0, a=.55), "feu": dict(c=(.45, .015, .012), r=.18, m=0),
    "orange": dict(c=(.75, .22, .02), r=.2, m=0), "cuir": dict(c=(.16, .085, .045), r=.6, m=0), "plaque": dict(c=(.02, .02, .022), r=.45, m=0), "logo": dict(c=(.79, .64, .36), r=.4, m=.3),
}


def modele(nom, f):
    W, R, (ar, av), k = f["W"], f["roue"], f["ess"], f["k"]
    ca = courbe(f["caisse"]); prof = np.vstack([ca, [ca[-1, 0] - .06, f["bas"]], [ca[0, 0] + .08, f["bas"]]])
    toit = courbe(f["toit"]) if f["toit"] else None
    H = max(ca[:, 1].max(), toit[:, 1].max() if toit is not None else 0)
    ail = f.get("ailes"); larg = ail[2] * 2 if ail else W
    xs = np.arange(ca[:, 0].min() - .1, ca[:, 0].max() + .1, PAS); ys = np.arange(.05, H + .1, PAS); zs = np.arange(-.03, larg / 2 + .1, PAS)
    X, Y = np.meshgrid(xs, ys, indexing="ij")
    ceint = ca[len(ca) // 2, 1]
    L0, L1 = ca[:, 0].min(), ca[:, 0].max(); mid, demi = (L0 + L1) / 2, (L1 - L0) / 2
    # Vue de dessus : flancs légèrement galbés, avant et arrière arrondis.
    u = np.abs(xs - mid) / demi
    P = 1 - .035 * u**2 - .13 * np.clip((u - .62) / .38, 0, 1)**2.6 * (1.6 if k > .12 else 1)
    galbe = 1 - .055 * np.clip((ys - .55) / .4, -1.2, 1)**2 - .02 * (ys < .35) * (.35 - ys) / .15
    lat = zs[None, None] - (W / 2) * (P[:, None] * galbe[None])[..., None]
    S = smax(poly(X, Y, prof)[..., None], lat, k)
    if ail:
        for cx in (ar, av):
            ra, z0, z1 = ail; ex = 1.18 if cx > 0 else 1.12
            c2 = np.hypot((X - cx) / ex, (Y - R * .92)) - ra - .05
            c2 = smax(c2, .24 - Y, .04)
            A = smax(c2[..., None], np.maximum(z0 - .25 - zs, zs - z1)[None, None], .13)
            S = smin(S, A, .07)
        # marchepied
        mp = smax(smax(np.abs(X - (ar + av) / 2) - (av - ar) / 2 + .1, np.abs(Y - .29) - .035, .02)[..., None], np.maximum(.3 - zs, zs - z1 + .07)[None, None], .03)
        S = smin(S, mp, .04)
    if toit is not None:
        pt = np.vstack([toit, [toit[-1, 0], ceint - .12], [toit[0, 0], ceint - .12]])
        t = np.clip((ys - ceint) / (H - ceint), -.3, 1.2)
        wb = (W / 2) * (.955 if not ail else .985); wt = wb * (.80 if not f.get("fourgon") else .93)
        wg = wb + (wt - wb) * np.clip(t, 0, 2)**1.25
        up = np.clip((xs - toit[:, 0].min()) / np.ptp(toit[:, 0]), 0, 1); Pg = 1 - (.05 if not f.get("fourgon") else .02) * np.abs(2 * up - 1)**2.4
        latg = zs[None, None] - (Pg[:, None] * wg[None])[..., None]
        S = smin(S, smax(poly(X, Y, pt)[..., None], latg, .1 if k < .12 else .14), .03 if not ail else .05)
    arche = R + .055
    pas = np.minimum(np.hypot(X - ar, Y - R), np.hypot(X - av, Y - R)) - arche
    dehors = zs[None, None] - (larg / 2 - .30)
    S = smax(S, -np.maximum(pas[..., None], -dehors), .012)
    if nom == "plage":  # caisse ouverte
        cu = np.maximum(np.maximum(np.abs(X + .55) - 1.1, .52 - Y)[..., None], (zs - W / 2 + .05)[None, None])
        S = np.maximum(S, -cu)
    vol = RegularGridInterpolator((xs, ys, zs), S, bounds_error=False, fill_value=1.)

    def maille(champ):
        v, tr, _, _ = marching_cubes(champ, 0, spacing=(PAS,) * 3)
        v += [xs[0], ys[0], zs[0]]
        return v, tr
    v, tr = maille(S)
    e = PAS * .75
    q = np.abs(v * [1, 1, 1]); q = np.stack([v[:, 0], v[:, 1], np.maximum(v[:, 2], 0)], 1)
    n = np.stack([vol(q + d) - vol(q - d) for d in np.eye(3) * e], 1); n[v[:, 2] < PAS * .8, 2] = 0
    n /= np.maximum(1e-9, np.linalg.norm(n, axis=1, keepdims=True))
    v[:, 2] = np.where(v[:, 2] < PAS * .5, 0, v[:, 2])
    fn = np.cross(v[tr[:, 1]] - v[tr[:, 0]], v[tr[:, 2]] - v[tr[:, 0]])
    if (fn * n[tr].mean(1)).sum() < 0:
        tr = tr[:, ::-1]
    tr = tr[(v[tr][..., 2] > 0).any(1)]
    # allègement, normales relues dans le champ
    import fast_simplification as fs
    v2, tr2 = fs.simplify(v.astype(np.float32), tr.astype(np.int32), target_reduction=.93, agg=4)
    q = np.stack([v2[:, 0], v2[:, 1], np.maximum(v2[:, 2], 0)], 1).astype(float)
    n2 = np.stack([vol(q + d) - vol(q - d) for d in np.eye(3) * e], 1); n2[v2[:, 2] < .004, 2] = 0
    n2 /= np.maximum(1e-9, np.linalg.norm(n2, axis=1, keepdims=True))
    v, n, tr = v2, n2, tr2
    v = np.vstack([v, v * [1, 1, -1]]); n = np.vstack([n, n * [1, 1, -1]]); tr = np.vstack([tr, tr[:, ::-1] + len(v2)])

    M = Pieces()
    c = v[tr].mean(1)
    dedans = np.minimum(np.hypot(c[:, 0] - ar, c[:, 1] - R), np.hypot(c[:, 0] - av, c[:, 1] - R)) < arche + .012
    dedans &= np.abs((n[tr].mean(1))[:, 2]) < .75
    dedans |= (n[tr].mean(1)[:, 1] < -.7) & (c[:, 1] < .4)
    M.tri("sombre", v, n, tr[dedans])

    # Surfaces utiles
    def cote(x, y):  # z du flanc
        x, y = np.broadcast_arrays(np.atleast_1d(x).astype(float), np.atleast_1d(y).astype(float))
        d = vol(np.stack(np.broadcast_arrays(x[:, None], y[:, None], zs[None]), -1))
        i = (d < 0)[:, ::-1].argmax(1); i = len(zs) - 1 - i; i = np.clip(i, 0, len(zs) - 2); a, b = d[np.arange(len(x)), i], d[np.arange(len(x)), i + 1]
        return np.where((d < 0).any(1), zs[i] + PAS * np.clip(-a / np.where(np.abs(b - a) < 1e-9, 1, b - a), 0, 1), 0)
    def bout(y, z, s=1):  # x du nez (s=1) ou de la poupe (s=-1)
        y, z = np.broadcast_arrays(np.atleast_1d(y).astype(float), np.atleast_1d(np.abs(z)).astype(float))
        gx = xs if s > 0 else xs[::-1]
        d = vol(np.stack(np.broadcast_arrays(gx[None], y[:, None], z[:, None]), -1))
        i = len(gx) - 1 - (d < 0)[:, ::-1].argmax(1); i = np.clip(i, 0, len(gx) - 2); a, b = d[np.arange(len(y)), i], d[np.arange(len(y)), i + 1]
        return gx[i] + s * PAS * np.clip(-a / np.where(np.abs(b - a) < 1e-9, 1, b - a), 0, 1)

    # Habillage : trois vues peintes dans une seule image (flanc, dessus, nez et poupe).
    E, TW, TH = 420, 2048, 1024
    lx, hy, lz = L1 - L0 + .1, H + .06, larg + .1
    sx = min(E, TW / lx); s2 = min(300, (TH - 8 - hy * sx) / max(lz, hy))
    s2 = min(s2, (TW - 16) / (lx + 2 * lz))
    vues = {"flanc": (0, 0, sx), "dessus": (0, int(hy * sx) + 6, s2), "nez": (int(lx * s2) + 6, int(hy * sx) + 6, s2), "poupe": (int((lx + lz) * s2) + 12, int(hy * sx) + 6, s2)}
    tex = np.ones((TH, TW, 4), np.float32)
    seg = [0]
    if toit is not None:
        # pare-brise et lunette : pentes avant et arrière du pavillon
        ih = toit[:, 1].argmax()
        yv = lambda b, h: (ceint + (H - ceint) * b, ceint + (H - ceint) * h)
        yb, yh = yv(.13, .86)
        pente_av = toit[ih:]; pente_ar = toit[:ih + 1]
        x_av = lambda y: np.interp(-y, -pente_av[:, 1], pente_av[:, 0]); x_ar = lambda y: np.interp(y, pente_ar[:, 1], pente_ar[:, 0])
        wz = lambda y: np.interp(y, ys, wg)
    carte = {}
    def vitres_flanc(X, Y):
        """Glaces latérales : contour du pavillon rétréci, coupé par les montants."""
        if toit is None:
            return np.full(X.shape, 1.)
        d = poly(X, Y, pt) + .085
        d = np.maximum(d, ceint + .035 - Y)
        if f.get("fourgon"):
            d = np.maximum(d, .35 - X)
        for a, b in f["mont"]:
            d = np.maximum(d, np.minimum(X - a, b - X) + .012)
        d = np.maximum(d, -(X - toit[0, 0] - .12)); 
        return d + .02 - np.maximum(0, 0)
    portes = []
    if toit is not None:
        x0 = toit[-1, 0] - .12
        mont = f["mont"] or [(.3, .38)]
        for i in range(len(mont) - 1, -1, -1):
            xb = (mont[i][0] + mont[i][1]) / 2
            portes.append((x0, xb)); x0 = xb
    for nv, (ox, oy, s) in vues.items():
        w, h = (lx, hy) if nv == "flanc" else (lx, lz) if nv == "dessus" else (lz, hy)
        w, h = int(w * s), int(h * s)
        a, b = (np.arange(w) + .5) / s, (np.arange(h) + .5) / s
        rgb, al = np.ones((h, w)), np.ones((h, w))
        bord = 1.3 / s
        cou = lambda d, l: 1 - np.clip(.5 + (d - l) / bord, 0, 1)  # 1 = sur le trait
        if nv == "flanc":
            X2, Y2 = np.meshgrid(a + L0 - .05, H + .06 - b)
            dv = vitres_flanc(X2, Y2)
            al = np.clip(.5 + dv / bord, 0, 1) if toit is not None else al
            rgb *= 1 - .93 * cou(np.abs(dv - .008), .012) * (Y2 > ceint)
            for xa, xb in portes:
                yb0 = f["bas"] + .08
                # la porte arrière suit le passage de roue
                l = [(xa, ceint + .0), (xa - .01, yb0 + .05), (xa - .06, yb0), (xb + .05, yb0), (xb, yb0 + .05), (xb, ceint + .0)]
                dt = trait(X2, Y2, l); rgb *= 1 - .92 * cou(dt, .0045)
                rgb *= 1 - .92 * cou(trait(X2, Y2, [(xb, ceint), (xb, H - .12)]), .004) * (Y2 > ceint)
            rgb *= 1 - .5 * cou(trait(X2, Y2, [(toit[-1, 0] if toit is not None else .7, ceint - .01), (L1 - .22, np.interp(L1 - .22, ca[::1, 0], ca[:, 1]) - .035)]), .004) * (.0 if ail else 1)
            if f.get("bande"):
                rgb *= 1 - .93 * ((np.abs(Y2 - .47) < .045) & (np.minimum(np.hypot(X2 - ar, Y2 - R), np.hypot(X2 - av, Y2 - R)) > arche + .05))
            tr0 = (np.abs(X2 - (ar + .02)) < .07) & (np.abs(Y2 - ceint + .13) < .07)
            rgb *= 1 - .8 * cou(np.abs(np.maximum(np.abs(X2 - ar + .1), np.abs(Y2 - ceint + .14)) - .07), .003) * (not ail)
        elif nv == "dessus":
            X2, Z2 = np.meshgrid(a + L0 - .05, b - larg / 2 - .05)
            if toit is not None:
                for px, s1 in ((x_av, 1), (x_ar, -1)):
                    if s1 < 0 and f.get("fourgon"): continue
                    A, B = px(yb), px(yh); yy = yb + (yh - yb) * np.clip((X2 - A) / (B - A), 0, 1)
                    d = np.maximum(np.maximum((X2 - A) * s1, (B - X2) * s1), np.abs(Z2) - wz(yy) + .085)
                    al = np.minimum(al, np.clip(.5 + d / bord, 0, 1)); rgb *= 1 - .93 * cou(np.abs(d - .008), .014)
                cx = toit[-1, 0] + .03
                capot = [(cx, -W * .40), (cx + .02, 0), (cx, W * .40)]
                bz = W * .40
                rgb *= 1 - .92 * cou(trait(X2, Z2, capot), .005)
                for sg in (-1, 1):
                    rgb *= 1 - .92 * cou(trait(X2, Z2, [(cx, sg * bz), (L1 - .16, sg * bz * .9)]), .0045)
                rgb *= 1 - .92 * cou(trait(X2, Z2, [(L1 - .16, -bz * .9), (L1 - .13, 0), (L1 - .16, bz * .9)]), .0045)
                if k > .1 or nom == "berline":  # malle
                    cb = toit[0, 0] + .02
                    if cb - L0 > .18:
                        rgb *= 1 - .92 * cou(np.abs(np.maximum(np.abs(X2 - (L0 + cb) / 2 - .02) - (cb - L0) / 2 + .07, np.abs(Z2) - W * .36)), .0045)
                if f.get("toitblanc"):
                    pass
        else:
            s1 = 1 if nv == "nez" else -1
            Z2, Y2 = np.meshgrid(b * 0 if False else a - larg / 2 - .05, H + .06 - b)
            if toit is not None and not (s1 < 0 and f.get("fourgon")):
                d = np.maximum(np.maximum(yb - Y2, Y2 - yh), np.abs(Z2) - wz(Y2) + .085)
                al = np.clip(.5 + d / bord, 0, 1); rgb *= 1 - .93 * cou(np.abs(d - .008), .014)
            if s1 < 0 and k <= .1:  # hayon
                rgb *= 1 - .92 * cou(np.abs(np.maximum(np.abs(Y2 - (.52 + H - .06) / 2) - (H - .58) / 2, np.abs(Z2) - W * .41)), .0045)
            if f.get("fourgon") and s1 < 0:
                rgb *= 1 - .92 * cou(np.abs(Z2), .005) * (Y2 > .5)
        tex[oy:oy + h, ox:ox + w, :3] *= rgb[..., None]; tex[oy:oy + h, ox:ox + w, 3] = al
    # chaque triangle prend la vue qui lui fait face
    te = tr[~dedans]; nf = n[te].mean(1); an = np.abs(nf) * [1, 1, 1.05]
    vue = np.where(an[:, 2] >= an[:, :2].max(1), 0, np.where(an[:, 1] >= an[:, 0], 1, np.where(nf[:, 0] > 0, 2, 3)))
    for i, nv in enumerate(("flanc", "dessus", "nez", "poupe")):
        ox, oy, s = vues[nv]; t = te[vue == i]
        if not len(t): continue
        ids, inv = np.unique(t, return_inverse=True); p = v[ids]
        a, b = {"flanc": (p[:, 0] - L0 + .05, H + .06 - p[:, 1]), "dessus": (p[:, 0] - L0 + .05, p[:, 2] + larg / 2 + .05)}.get(nv, (p[:, 2] + larg / 2 + .05, H + .06 - p[:, 1]))
        M.tri("peinture", p, n[ids], inv.reshape(-1, 3), np.stack([(ox + a * s) / TW, (oy + b * s) / TH], 1))

    # Vitres : même pavillon, un doigt en retrait
    if toit is not None:
        T = S + .014
        gros = (slice(None, None, 3),) * 3
        g = np.where((ys > ceint + .0)[None, :, None], T, np.maximum(T, (ceint + .0 - ys)[None, :, None]))
        gv, gt, _, _ = marching_cubes(g[gros], 0, spacing=(PAS * 3,) * 3); gv += [xs[0], ys[0], zs[0]]
        q = np.stack([gv[:, 0], gv[:, 1], np.maximum(gv[:, 2], 0)], 1); gn = np.stack([vol(q + d) - vol(q - d) for d in np.eye(3) * e * 2], 1); gn /= np.maximum(1e-9, np.linalg.norm(gn, axis=1, keepdims=True))
        gt = gt[(gn[gt].mean(1)[:, 1] < .93) & (gv[gt].mean(1)[:, 1] > ceint + .01) & (gv[gt].mean(1)[:, 2] > .0)]
        if f.get("fourgon"): gt = gt[gv[gt].mean(1)[:, 0] > .3]
        ff = np.cross(gv[gt[:, 1]] - gv[gt[:, 0]], gv[gt[:, 2]] - gv[gt[:, 0]])
        if (ff * gn[gt].mean(1)).sum() < 0: gt = gt[:, ::-1]
        gv[:, 2] = np.where(gv[:, 2] < PAS * 1.5, 0, gv[:, 2])
        M.tri("verre", gv, gn, gt); M.tri("verre", gv * [1, 1, -1], gn * [1, 1, -1], gt[:, ::-1])

    # Roues
    lp = .17 + .03 * f.get("large", 0); zr = larg / 2 - lp / 2 - .025
    for x in (ar, av):
        for sg in (-1, 1):
            c0 = (x, R, sg * zr); h = lp / 2; ri = R * .66
            M.tour("pneu", [(ri, -h * .8), (R * .86, -h), (R * .97, -h * .86), (R, -h * .5), (R, h * .5), (R * .97, h * .86), (R * .86, h), (R * .8, h * 1.02), (ri, h * .8)], c0, n=32, sens=sg)
            if f.get("alu"):
                M.tour("jante", [(ri, h * .8), (ri * .97, h * .86), (ri * .9, h * .7), (ri * .86, h * .1), (ri * .86, -h * .3)], c0, n=32, sens=sg)
                M.tour("sombre", [(ri * .87, -h * .25), (0.001, -h * .25)], c0, n=30, sens=sg)
                for i in range(8):
                    a = i * np.pi / 4; M.tube("jante", [(x + np.cos(a) * r, R + np.sin(a) * r, sg * (zr + h * d)) for r, d in ((ri * .16, .72), (ri * .55, .66), (ri * .92, .6))], .016, 6, aplat=1.4)
                M.tour("jante", [(ri * .26, h * .5), (ri * .24, h * .82), (ri * .12, h * .9), (0.001, h * .9)], c0, n=24, sens=sg)
            else:
                M.tour("jante", [(ri, h * .8), (ri * .98, h * .9), (ri * .9, h * .74), (ri * .84, h * .42), (ri * .7, h * .5), (ri * .56, h * .66), (ri * .52, h * .66)], c0, n=32, sens=sg)
                for i in range(10):
                    a = i * np.pi / 5; M.tour("sombre", [(.0165, .001), (.001, .002)], (x + np.cos(a) * ri * .77, R + np.sin(a) * ri * .77, sg * (zr + h * .47)), n=10, sens=sg)
                M.tour("chrome", [(ri * .54, h * .6), (ri * .53, h * .8), (ri * .42, h * 1.0), (ri * .2, h * 1.1), (.001, h * 1.12)], c0, n=36, sens=sg)

    # Pare-chocs : lame qui suit le contour
    zz = np.linspace(-1, 1, 33)
    for s1, yb2 in ((1, .4), (-1, .42)):
        if nom == "camionnette": yb2 = .48
        lw = W / 2 * (.93 if not ail else 1.12); z = zz * lw
        x = bout(np.full(33, yb2), np.minimum(np.abs(z), W / 2 * .80), s1)
        x0 = bout([yb2], [0], s1)[0]
        x = x0 + s1 * (.05 - .16 * np.abs(zz)**3.2)
        mat = "sombre" if f["rail"] == "noir" and nom not in ("deuxpattes", "plage") else "chrome"
        p = np.stack([x, np.full(33, yb2), z], 1); prof2 = np.array([(-.012, -.055), (.018, -.05), (.03, -.02), (.03, .02), (.018, .05), (-.012, .055)])
        if mat == "sombre": prof2 = prof2 * [1.7, 1.35]
        G = p[:, None] + np.stack([prof2[None, :, 0] * s1 * np.ones((33, 1)), prof2[None, :, 1] * np.ones((33, 1)), np.zeros((33, 6))], -1)
        M.grille(mat, G, retourne=s1 < 0)
        if mat == "chrome":
            for sg in (-1, 1): M.boite("chrome", (x0 + s1 * .075, yb2 + .01, sg * W * .2), (.04, .15, .045), .018)
        M.boite("plaque", (x0 + s1 * (.09 if s1 > 0 else .03), yb2 + (0 if s1 > 0 else .17), 0), (.012, .1, .46), .004)

    # Phares, clignotants, feux, calandre
    genre = f["phares"]
    if genre == "ronds":
        yp, zp, rp = (min(.62, ceint - .22), W / 2 * .70, .088)
        if nom == "coupe": yp, zp = .56, W / 2 * .72
        if nom == "quatrelle": yp = .68
        if nom == "plage": yp = .72
        if nom == "mini": yp, rp = .57, .085
    elif genre == "ailes": yp, zp, rp = .62, .59, .085
    elif genre == "oeufs": yp, zp, rp = .82, .5, .085
    if genre == "rect":
        yp = .62 if nom != "camionnette" else .74
        for sg in (-1, 1):
            z = np.linspace(.42, .84, 9) * W / 2; x = bout(np.full(9, yp), z) + .012
            for dy, mat, de in ((.062, "phare", 0),):
                M.grille(mat, np.stack([np.stack([x + de - abs(t)**2 * .012, np.full(9, yp + t * dy), sg * z], 1) for t in np.linspace(-1, 1, 7)]), retourne=sg < 0)
            M.grille("chrome", np.stack([np.stack([x - .035, np.full(9, yp + t * .056), sg * z * .99], 1) for t in (-1, 1)]), retourne=sg < 0)
            M.tube("sombre", [(x[0] + .004, yp - .066, sg * z[0])] + [(x[i] + .004, yp + .066, sg * z[i]) for i in range(9)] + [(x[i] + .004, yp - .066, sg * z[i]) for i in range(8, -1, -1)], .009, 6)
            zc = .93 * W / 2
            M.boite("orange", (bout([yp], [.88 * W / 2])[0] - .005, yp, sg * .90 * W / 2), (.04, .1, .07), .015)
    else:
        for sg in (-1, 1):
            xp = bout([yp], [zp])[0] - .012 if genre != "oeufs" else 1.5
            if genre == "oeufs":
                M.tour("chrome", [(.001, -.13), (.05, -.115), (.08, -.06), (.095, .0), (.097, .015)], (xp, yp, sg * zp), "x", 28)
                M.tube("sombre", [(xp - .04, yp - .02, sg * zp), (xp - .06, yp - .06, sg * .2)], .013, 6)
            M.tour("chrome", [(rp * 1.04, -.03), (rp * 1.2, .0), (rp * 1.17, .022), (rp * 1.03, .028), (rp, .018)], (xp, yp, sg * zp), "x", 32)
            M.tour("chrome", [(rp, .012), (rp * .8, -.012), (rp * .4, -.03), (.001, -.034)], (xp, yp, sg * zp), "x", 28)
            M.tour("phare", [(rp * 1.02, .018), (rp * .8, .034), (rp * .45, .046), (.001, .05)], (xp, yp, sg * zp), "x", 28)
            yc, zc = (yp - .17, zp) if genre == "ronds" and nom not in ("gti",) else (yp - .0, zp)
            if genre == "ronds" and nom != "gti":
                M.boite("orange", (bout([yc], [zc])[0], yc, sg * zc), (.035, .05, .11), .015)
            elif genre == "ailes":
                M.boite("orange", (av + .08, .33 + R + .15, sg * .59), (.12, .045, .05), .02)
    # calandre
    if nom not in ("coupe", "coccinelle"):
        yg, hg, wg2 = {"mini": (.55, .17, .5), "quatrelle": (.68, .15, .52), "deuxpattes": (.62, .3, .5), "berline": (.5, .06, .7), "plage": (.72, .13, .44), "camionnette": (.74, .12, .72)}.get(nom, (.62, .125, .74 if genre == "rect" else .66))
        zg = np.linspace(-1, 1, 21) * wg2 * (W / 2 - (.33 if genre == "rect" else .24)) / (.74 if genre == "rect" else .66); 
        gx = lambda y: bout(np.full(21, y), zg)
        yy = np.linspace(yg - hg / 2, yg + hg / 2, 7)
        M.grille("sombre", np.stack([np.stack([gx(y) + .006, np.full(21, y), zg], 1) for y in yy]))
        barre = "chrome" if f["rail"] == "chrome" or nom == "deuxpattes" else "sombre"
        nb = 7 if nom == "deuxpattes" else 5
        for y in np.linspace(yg - hg / 2, yg + hg / 2, nb): M.tube(barre, np.stack([gx(y) + .012, np.full(21, y), zg], 1), .0065, 6)
        if nom == "gti":
            for y in (yg - hg / 2 - .01, yg + hg / 2 + .012): M.tube("feu", np.stack([gx(y) + .014, np.full(21, y), zg], 1), .006, 6)
        for sg in (0, -1):
            M.tube(barre, np.stack([[bout([y], [zg[sg]])[0] + .012 for y in yy], yy, np.full(7, zg[sg])], 1), .008, 6)
    for sg in (-1, 1):
        yt, zt = (.66 if nom not in ("berline", "coupe") else .58), W / 2 * .8
        if ail: yt, zt = .60, (ail[1] + ail[2]) / 2
        if nom == "camionnette": yt, zt = .95, W / 2 * .9
        xt = bout([yt], [zt], -1)[0]
        hf = .2 if nom in ("quatrelle", "mini", "camionnette") else .13
        M.boite("feu", (xt + .004, yt, sg * zt), (.05, hf, .1 if not nom == "gti" else .2), .02)
        M.boite("orange", (xt + .006, yt + hf / 2 + .025, sg * zt), (.05, .05, .1 if not nom == "gti" else .2), .018)

    # Baguettes, poignées, rétroviseurs, essuie-glaces, intérieur
    if toit is not None:
        for sg in (-1, 1):
            x = np.linspace(L0 + .16, L1 - .22, 40); yl = np.interp(x, ca[ca[:, 1] > ceint - .35][:, 0], ca[ca[:, 1] > ceint - .35][:, 1]) - .055
            if f["rail"] == "chrome" and not ail:
                yl = np.minimum(yl, ceint - .06); M.tube("chrome", np.stack([x, yl, sg * (cote(x, yl) + .003)], 1), .008, 6)
            xg = np.linspace(toit[0, 0] + .12, toit[-1, 0] - .13, 30); yg2 = np.full(30, ceint + .022)
            zg0 = cote(xg, yg2); bon = zg0 > W * .36; xg, yg2, zg0 = xg[bon], yg2[bon], zg0[bon]
            M.tube("chrome" if f["rail"] == "chrome" else "sombre", np.stack([xg, yg2, sg * (zg0 + .003)], 1), .009, 6)
            for xa, xb in portes:
                xp = xb + .13; yp2 = ceint - .1; z = cote([xp], [yp2])[0]
                M.boite("sombre" if f["rail"] == "noir" else "chrome", (xp, yp2, sg * (z + .02)), (.13, .022, .02), .009)
            xr = toit[-1, 0] - .24; z = cote([xr], [ceint + .03])[0]
            M.boite("sombre" if f["rail"] == "noir" else "chrome", (xr, ceint + .1, sg * (z + .09)), (.05, .09, .15), .022)
            M.tube("sombre", [(xr, ceint + .03, sg * z), (xr, ceint + .07, sg * (z + .07))], .012, 6)
            a = np.array([x_av(yb) + .02, yb - .03, sg * .08 - .06]); b2 = np.array([x_av(yb + .22) + .02, yb + .2, sg * .1 + .32 * 1])
            M.tube("sombre", [a, (a + b2) / 2 + [.01, .01, 0], b2], .006, 5)
        zf = W / 2 - .14
        M.boite("sombre", ((toit[0, 0] + toit[-1, 0]) / 2, .36, 0), (np.ptp(toit[:, 0]) * .84, .04, zf * 2), .01)
        M.boite("sombre", (toit[-1, 0] - .26, ceint - .1, 0), (.34, .2, zf * 2), .06)
        sieges = [-.02] + ([-.95] if np.ptp(toit[:, 0]) > 2.3 and not f.get("fourgon") else [])
        if f.get("fourgon"): sieges = [.5]; M.boite("sombre", (.12, 1.3, 0), (.04, 1.5, W - .3), .01)
        for i, xs0 in enumerate(sieges):
            for zc in ((-.33, .33) if W > 1.3 else (-.26, .26)):
                M.boite("cuir", (xs0, .52, zc), (.5, .16, .46), .06); M.boite("cuir", (xs0 - .27, .82 if not f.get("fourgon") else .95, zc), (.14, .56, .45), .06, rz=.2)
        a = np.linspace(0, 2 * np.pi, 28, endpoint=False); xv, yv2 = toit[-1, 0] - .52, ceint + .0
        zv = .33 if W > 1.3 else .26
        M.tube("sombre", np.stack([xv + np.sin(a) * .07, yv2 + np.sin(a) * .16, -zv + np.cos(a) * .175], 1), .013, 7, ferme=True)
        M.tube("sombre", [(xv, yv2, -zv - .17), (xv, yv2, -zv + .17)], .012, 6); M.tube("sombre", [(xv, yv2, -zv), (xv + .3, yv2 - .1, -zv)], .02, 6)
        if f.get("fourgon"):
            for sg in (-1, 1):
                x = np.linspace(-2.2, .1, 20)
                for y0, h in ((1.3, .16),): M.grille("logo", np.stack([np.stack([x, np.full(20, y0 + t * h), sg * (cote(x, np.full(20, y0 + t * h)) + .004)], 1) for t in (-1, 0, 1)]), retourne=sg < 0)
    else:
        for z in (-.33, .33):
            M.boite("cuir", (-.1, .62, z), (.46, .13, .44), .05); M.boite("cuir", (-.36, .9, z), (.1, .5, .44), .045, rz=.18)
        M.boite("sombre", (.62, 1.0, 0), (.1, .1, 1.2), .03)
        cadre = [(.62, 1.0, -.62), (.45, 1.42, -.6), (.45, 1.42, .6), (.62, 1.0, .62)]
        M.tube("sombre", cadre, .016, 7)
        M.grille("verre", [[(.62, 1.0, -.6), (.62, 1.0, .6)], [(.45, 1.41, -.58), (.45, 1.41, .58)]])
        a = np.linspace(0, 2 * np.pi, 24, endpoint=False); M.tube("sombre", np.stack([.38 + np.sin(a) * .06, 1.0 + np.sin(a) * .16, -.33 + np.cos(a) * .17], 1), .013, 7, ferme=True)
        for x in (-1.6, -.62):
            M.tube("chrome", [(x, .95, -.66), (x, 1.44, -.62), (x, 1.44, .62), (x, .95, .66)], .016, 7)
        for sg in (-1, 1): M.tube("chrome", [(-1.6, 1.44, sg * .62), (.45, 1.42, sg * .6)], .012, 7)
        M.grille("logo", [[(-1.62, 1.46, -.64), (-1.62, 1.49, 0), (-1.62, 1.46, .64)], [(.42, 1.44, -.62), (.42, 1.47, 0), (.42, 1.44, .62)]], retourne=False)
    M.tube("chrome", [(L0 + .3, .25, .3), (L0 - .03, .24, .3)], .02, 8)

    # Écriture
    G = Glb(); prims = []; nbt = 0
    b = io.BytesIO(); Image.fromarray((np.clip(tex, 0, 1) * 255).astype(np.uint8), "RGBA").save(b, "WEBP", quality=88, method=5, exact=True); ti = G.image(b.getvalue())
    for mat, l in M.m.items():
        vv, nn, ff, uu = np.vstack(l[0]), np.vstack(l[1]), np.vstack(l[2]), np.vstack(l[3])
        us = np.unique(ff); m = np.zeros(len(vv), int); m[us] = np.arange(len(us)); vv, nn, uu, ff = vv[us], nn[us], uu[us], m[ff]
        at = {"POSITION": G.acces(vv.astype("<f4"), "VEC3", 34962, True), "NORMAL": G.acces(nn.astype("<f4"), "VEC3", 34962)}
        if mat == "peinture": at["TEXCOORD_0"] = G.acces(uu.astype("<f4"), "VEC2", 34962)
        d = MATS[mat]; mm = {"name": mat, "pbrMetallicRoughness": {"baseColorFactor": [*d["c"], d.get("a", 1)], "metallicFactor": d["m"], "roughnessFactor": d["r"]}}
        if mat == "peinture": mm["pbrMetallicRoughness"]["baseColorTexture"] = {"index": ti}; mm["alphaMode"] = "MASK"; mm["doubleSided"] = True
        if d.get("a"): mm["alphaMode"] = "BLEND"
        if mat in ("sombre", "logo"): mm["doubleSided"] = True
        G.d["materials"].append(mm); prims.append({"attributes": at, "indices": G.acces(ff.astype("<u4").ravel(), "SCALAR", 34963), "material": len(G.d["materials"]) - 1}); nbt += len(ff)
    G.d["meshes"] = [{"name": nom, "primitives": prims}]; G.d["nodes"] = [{"name": nom, "mesh": 0}]; G.d["scenes"][0]["nodes"] = [0]
    G.ecrire(f"{SORTIE}/{nom}.glb"); print(nom, "triangles", nbt, os.path.getsize(f"{SORTIE}/{nom}.glb") // 1024, "Ko")


os.makedirs(SORTIE, exist_ok=True)
for n, f in F.items():
    if not SEULS or n in SEULS:
        modele(n, f)
