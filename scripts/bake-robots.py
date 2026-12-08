#!/usr/bin/env python3
"""Bake MuJoCo Menagerie robots into point clouds for the hero.

For each robot: load the MJCF, pose it at its home keyframe (or qpos0),
transform every mesh geom into world space, sample points on the triangle
surfaces by area, centre and scale into [-1, 1], and write:

  public/media/robots/<name>.bin   little-endian int16 xyz triplets (scale 32767)
  public/media/robots/<name>.png   a white-on-black poster (reduced motion, 404, OG)

Run: python3 scripts/bake-robots.py   (needs mujoco, numpy, Pillow)
"""
import os
import sys
import json
import numpy as np
import mujoco
from PIL import Image

APP = os.environ.get("KEPLER_APP", os.path.expanduser("~/Desktop/kepler-app"))
MENAGERIE = os.path.join(APP, ".cache/conformance/mujoco-menagerie")
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, "public/media/robots")

ROBOTS = {
    # name: (mjcf, points, up axis rotation)
    "panda": ("franka_emika_panda/panda.xml", 45000),
    "cf2": ("bitcraze_crazyflie_2/cf2.xml", 26000),
    "g1": ("unitree_g1/g1.xml", 60000),
}


def world_triangles(model, data):
    tris = []
    for g in range(model.ngeom):
        if model.geom_type[g] != mujoco.mjtGeom.mjGEOM_MESH:
            continue
        # Skip collision-only geoms (group 3 in Menagerie) so we sample the visual meshes.
        if model.geom_group[g] == 3 and model.geom_contype[g] != 0:
            continue
        m = model.geom_dataid[g]
        v0, nv = model.mesh_vertadr[m], model.mesh_vertnum[m]
        f0, nf = model.mesh_faceadr[m], model.mesh_facenum[m]
        verts = model.mesh_vert[v0:v0 + nv]
        faces = model.mesh_face[f0:f0 + nf]
        R = data.geom_xmat[g].reshape(3, 3)
        p = data.geom_xpos[g]
        w = verts @ R.T + p
        tris.append(w[faces])
    return np.concatenate(tris, axis=0)


def sample(tris, n, rng):
    a, b, c = tris[:, 0], tris[:, 1], tris[:, 2]
    area = 0.5 * np.linalg.norm(np.cross(b - a, c - a), axis=1)
    idx = rng.choice(len(tris), size=n, p=area / area.sum())
    r1, r2 = rng.random(n), rng.random(n)
    s = np.sqrt(r1)
    return (1 - s)[:, None] * a[idx] + (s * (1 - r2))[:, None] * b[idx] + (s * r2)[:, None] * c[idx]


def poster(points, path, size=1200):
    # Orthographic view from the front-left, z up; brighter where points stack.
    yaw = np.deg2rad(-35)
    x = points[:, 0] * np.cos(yaw) - points[:, 1] * np.sin(yaw)
    d0 = points[:, 0] * np.sin(yaw) + points[:, 1] * np.cos(yaw)
    pitch = np.deg2rad(18)  # look slightly down on the robot
    y = points[:, 2] * np.cos(pitch) - d0 * np.sin(pitch)
    depth = points[:, 2] * np.sin(pitch) + d0 * np.cos(pitch)
    px = ((x * 0.42 + 0.5) * size).astype(int)
    py = ((-y * 0.42 + 0.5) * size).astype(int)
    keep = (px >= 0) & (px < size) & (py >= 0) & (py < size)
    img = np.zeros((size, size), np.float32)
    shade = 0.55 + 0.45 * (depth - depth.min()) / (np.ptp(depth) + 1e-9)
    np.add.at(img, (py[keep], px[keep]), shade[keep])
    img = np.clip(img * 0.9, 0, 1) ** 0.8
    Image.fromarray((img * 245).astype(np.uint8), "L").convert("RGB").save(path)


def main():
    os.makedirs(OUT, exist_ok=True)
    rng = np.random.default_rng(7)
    manifest = {}
    for name, (rel, n) in ROBOTS.items():
        model = mujoco.MjModel.from_xml_path(os.path.join(MENAGERIE, rel))
        data = mujoco.MjData(model)
        if model.nkey > 0:
            mujoco.mj_resetDataKeyframe(model, data, 0)
        mujoco.mj_forward(model, data)
        pts = sample(world_triangles(model, data), n, rng)
        pts -= (pts.max(0) + pts.min(0)) / 2
        pts /= np.abs(pts).max()
        q = np.round(pts * 32767).astype("<i2")
        q.tofile(os.path.join(OUT, f"{name}.bin"))
        poster(pts, os.path.join(OUT, f"{name}.png"))
        manifest[name] = {"count": int(n), "source": f"mujoco_menagerie/{rel}"}
        print(f"{name}: {n} points, {os.path.getsize(os.path.join(OUT, name + '.bin'))} bytes")
    with open(os.path.join(OUT, "manifest.json"), "w") as f:
        json.dump(manifest, f, indent=2)


if __name__ == "__main__":
    sys.exit(main())
