"""Petit écrivain de fichiers GLB : juste ce qu'il faut pour les personnages."""
import json, struct
import numpy as np


class Glb:
    def __init__(self):
        self.bin = bytearray()
        self.d = {"asset": {"version": "2.0", "generator": "atelio"}, "scene": 0, "scenes": [{"nodes": []}], "nodes": [], "meshes": [], "materials": [],
                  "textures": [], "images": [], "samplers": [{"wrapS": 33071, "wrapT": 33071}], "accessors": [], "bufferViews": [], "buffers": [{}]}

    def vue(self, octets, cible=None):
        while len(self.bin) % 4:
            self.bin.append(0)
        v = {"buffer": 0, "byteOffset": len(self.bin), "byteLength": len(octets)}
        if cible:
            v["target"] = cible
        self.bin += octets
        self.d["bufferViews"].append(v)
        return len(self.d["bufferViews"]) - 1

    def acces(self, a, genre, cible=None, bornes=False):
        a = np.ascontiguousarray(a)
        code = {"f4": 5126, "u4": 5125, "u2": 5123, "u1": 5121}[a.dtype.str[1:]]
        x = {"bufferView": self.vue(a.tobytes(), cible), "componentType": code, "count": len(a) if genre != "SCALAR" else a.size, "type": genre}
        if bornes:
            x["min"], x["max"] = [float(v) for v in a.min(0)], [float(v) for v in a.max(0)]
        self.d["accessors"].append(x)
        return len(self.d["accessors"]) - 1

    def image(self, octets, mime="image/webp"):
        self.d["images"].append({"bufferView": self.vue(octets), "mimeType": mime})
        t = {"sampler": 0, "source": len(self.d["images"]) - 1}
        if mime == "image/webp":
            t = {"sampler": 0, "extensions": {"EXT_texture_webp": {"source": len(self.d["images"]) - 1}}}
            for k in ("extensionsUsed", "extensionsRequired"):
                self.d.setdefault(k, [])
                if "EXT_texture_webp" not in self.d[k]:
                    self.d[k].append("EXT_texture_webp")
        self.d["textures"].append(t)
        return len(self.d["textures"]) - 1

    def ecrire(self, chemin):
        while len(self.bin) % 4:
            self.bin.append(0)
        self.d["buffers"][0]["byteLength"] = len(self.bin)
        for k in [k for k, v in self.d.items() if v == []]:
            del self.d[k]
        j = json.dumps(self.d, separators=(",", ":")).encode()
        j += b" " * (-len(j) % 4)
        with open(chemin, "wb") as f:
            f.write(struct.pack("<III", 0x46546C67, 2, 12 + 8 + len(j) + 8 + len(self.bin)))
            f.write(struct.pack("<II", len(j), 0x4E4F534A) + j)
            f.write(struct.pack("<II", len(self.bin), 0x004E4942) + self.bin)
