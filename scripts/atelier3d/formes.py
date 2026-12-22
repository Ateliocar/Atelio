"""Formes de base partagées par les générateurs : courbes, tubes, pièces tournées, boîtes aux bords ronds."""
import numpy as np


def courbe(p, n=12, ferme=False):
    """Courbe douce passant par les points (Catmull-Rom centripète simplifiée)."""
    p = np.array(p, float); q = np.vstack([2 * p[0] - p[1], p, 2 * p[-1] - p[-2]])
    s = []
    for i in range(1, len(q) - 2):
        t = np.linspace(0, 1, n, endpoint=False)[:, None]
        a, b, c, d = q[i - 1], q[i], q[i + 1], q[i + 2]
        l = np.linalg.norm(c - b); m1 = (c - a) / max(1e-6, np.linalg.norm(c - a)) * l * .95; m2 = (d - b) / max(1e-6, np.linalg.norm(d - b)) * l * .95
        s.append((2 * t**3 - 3 * t**2 + 1) * b + (t**3 - 2 * t**2 + t) * m1 + (-2 * t**3 + 3 * t**2) * c + (t**3 - t**2) * m2)
    return np.vstack([*s, p[-1:]])


def poly(X, Y, p):
    """Distance signée à un polygone fermé, sur une grille."""
    d = np.full(np.broadcast(X, Y).shape, 1e9); dedans = np.zeros(d.shape, bool)
    for a, b in zip(p, np.roll(p, -1, 0)):
        e = b - a; wx, wy = X - a[0], Y - a[1]
        t = np.clip((wx * e[0] + wy * e[1]) / max(1e-12, e @ e), 0, 1)
        d = np.minimum(d, np.hypot(wx - e[0] * t, wy - e[1] * t))
        c = (a[1] > Y) != (b[1] > Y)
        if abs(e[1]) > 1e-9:
            dedans ^= c & (X < e[0] * (Y - a[1]) / e[1] + a[0])
    return np.where(dedans, -d, d)


def trait(X, Y, p):
    d = np.full(np.broadcast(X, Y).shape, 1e9)
    p = np.array(p, float)
    for a, b in zip(p[:-1], p[1:]):
        e = b - a; t = np.clip(((X - a[0]) * e[0] + (Y - a[1]) * e[1]) / max(1e-12, e @ e), 0, 1)
        d = np.minimum(d, np.hypot(X - a[0] - e[0] * t, Y - a[1] - e[1] * t))
    return d


smax = lambda a, b, k: np.maximum(a, b) + np.maximum(k - np.abs(a - b), 0)**2 / (4 * k)
smin = lambda a, b, k: -smax(-a, -b, k)
doux = lambda e0, e1, x: (lambda t: t * t * (3 - 2 * t))(np.clip((x - e0) / (e1 - e0), 0, 1))


class Pieces:
    """Maillages par matière."""
    def __init__(self):
        self.m = {}

    def tri(self, mat, v, n, f, uv=None):
        l = self.m.setdefault(mat, [[], [], [], [], 0])
        l[0].append(np.asarray(v, np.float32)); l[1].append(np.asarray(n, np.float32)); l[2].append(np.asarray(f) + l[4])
        l[3].append(np.asarray(uv, np.float32) if uv is not None else np.zeros((len(v), 2), np.float32)); l[4] += len(v)

    def grille(self, mat, P, ferme_u=False, ferme_v=False, retourne=False):
        """Surface tendue sur un tableau de points [u][v]."""
        P = np.asarray(P, float); a, b = P.shape[:2]
        du = (np.roll(P, -1, 0) - np.roll(P, 1, 0)) if ferme_u else np.gradient(P, axis=0)
        dv = (np.roll(P, -1, 1) - np.roll(P, 1, 1)) if ferme_v else np.gradient(P, axis=1)
        n = np.cross(du, dv); n /= np.maximum(1e-9, np.linalg.norm(n, axis=-1, keepdims=True))
        I = np.arange(a * b).reshape(a, b); f = []
        for i in range(a if ferme_u else a - 1):
            for j in range(b if ferme_v else b - 1):
                q = I[i, j], I[(i + 1) % a, j], I[(i + 1) % a, (j + 1) % b], I[i, (j + 1) % b]
                f += [(q[0], q[1], q[2]), (q[0], q[2], q[3])]
        f = np.array(f)
        if retourne:
            n, f = -n, f[:, ::-1]
        self.tri(mat, P.reshape(-1, 3), n.reshape(-1, 3), f)

    def tour(self, mat, prof, c, axe="z", n=36, sens=1):
        """Pièce tournée : profil (rayon, avance le long de l'axe)."""
        prof = np.array(prof, float); a = np.linspace(0, 2 * np.pi, n, endpoint=False)
        r, h = prof[:, 0][None], prof[:, 1][None]
        x, y = np.cos(a)[:, None] * r, np.sin(a)[:, None] * r; z = np.broadcast_to(h * sens, x.shape)
        P = {"z": np.stack([x, y, z], -1), "x": np.stack([z, x, y], -1), "y": np.stack([y, z, x], -1)}[axe] + np.array(c)
        self.grille(mat, P, ferme_u=True, retourne=sens < 0)

    def tube(self, mat, pts, r, n=6, ferme=False, aplat=1.0):
        p = np.array(pts, float)
        t = (np.roll(p, -1, 0) - np.roll(p, 1, 0)) if ferme else np.gradient(p, axis=0)
        t /= np.maximum(1e-9, np.linalg.norm(t, axis=1, keepdims=True))
        ref = np.where(np.abs(t[:, 1:2]) > .9, np.array([[1., 0, 0]]), np.array([[0, 1., 0]]))
        a = np.cross(ref, t); a /= np.linalg.norm(a, axis=1, keepdims=True); b = np.cross(t, a)
        w = np.linspace(0, 2 * np.pi, n, endpoint=False)
        P = p[:, None] + r * (np.cos(w)[None, :, None] * a[:, None] * aplat + np.sin(w)[None, :, None] * b[:, None])
        self.grille(mat, P, ferme_u=ferme, ferme_v=True, retourne=True)

    def boite(self, mat, c, t, r=.03, rz=0.0, n=2):
        """Boîte aux bords ronds."""
        t = np.array(t, float) / 2; r = min(r, *(t * .98)); v, no, f = [], [], []; k = 2 * n
        for ax in range(3):
            for s in (-1, 1):
                g = np.linspace(-1, 1, k + 1); A, B = np.meshgrid(g, g, indexing="ij")
                p = np.zeros((k + 1, k + 1, 3)); p[..., ax] = s; p[..., (ax + 1) % 3] = A; p[..., (ax + 2) % 3] = B
                q = p * t; inn = np.clip(q, -(t - r), t - r)
                u = np.sign(p) * np.where(np.abs(q) >= t - r - 1e-9, (np.abs(q) - (t - r)) / r, 0)
                m = np.linalg.norm(u, axis=-1, keepdims=True); u = np.where(m > 1e-6, u / np.maximum(m, 1e-6), p * (np.arange(3) == ax))
                o = len(v) and sum(len(x) for x in v); v.append((inn + u * r).reshape(-1, 3)); no.append(u.reshape(-1, 3))
                I = np.arange((k + 1)**2).reshape(k + 1, k + 1) + o
                a, b, c2, d = I[:-1, :-1].ravel(), I[1:, :-1].ravel(), I[1:, 1:].ravel(), I[:-1, 1:].ravel()
                f.append(np.concatenate([np.stack([a, b, c2], 1), np.stack([a, c2, d], 1)])[:, ::s])
        v, no = np.vstack(v), np.vstack(no)
        R = np.array([[np.cos(rz), -np.sin(rz), 0], [np.sin(rz), np.cos(rz), 0], [0, 0, 1]])
        self.tri(mat, v @ R.T + np.array(c), no @ R.T, np.vstack(f))
