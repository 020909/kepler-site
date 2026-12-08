#!/usr/bin/env python3
"""Bake a procedural ducted quadcopter into a point cloud for the footer.

Built from primitives (fuselage, sensor gimbal, arms, ducted rotors, skids,
antennas), so there is no third-party model or licence involved. Output
matches scripts/bake-robots.py: public/media/robots/drone.{bin,png}.

Run: python3 scripts/bake-drone.py   (needs numpy, Pillow)
"""
import importlib.util
import json
import os

import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
spec = importlib.util.spec_from_file_location("bake", os.path.join(HERE, "bake-robots.py"))
bake = importlib.util.module_from_spec(spec)
try:
    spec.loader.exec_module(bake)
except ModuleNotFoundError:  # mujoco is not needed here; fall back to local copies
    bake = None

OUT = os.path.join(os.path.dirname(HERE), "public/media/robots")


def grid(fn, nu, nv, u0=0.0, u1=1.0, v0=0.0, v1=1.0):
    u = np.linspace(u0, u1, nu + 1)
    v = np.linspace(v0, v1, nv + 1)
    U, V = np.meshgrid(u, v, indexing="ij")
    P = fn(U, V)  # (nu+1, nv+1, 3)
    a, b, c, d = P[:-1, :-1], P[1:, :-1], P[1:, 1:], P[:-1, 1:]
    t1 = np.stack([a, b, c], axis=2).reshape(-1, 3, 3)
    t2 = np.stack([a, c, d], axis=2).reshape(-1, 3, 3)
    return np.concatenate([t1, t2])


def spow(x, e):
    return np.sign(x) * np.abs(x) ** e


def superellipsoid(c, a, e1=0.5, e2=0.5, n=48):
    def f(u, v):
        th, ph = u * 2 * np.pi, (v - 0.5) * np.pi
        x = a[0] * spow(np.cos(ph), e1) * spow(np.cos(th), e2)
        y = a[1] * spow(np.cos(ph), e1) * spow(np.sin(th), e2)
        z = a[2] * spow(np.sin(ph), e1)
        return np.stack([x, y, z], -1) + c
    return grid(f, n, n // 2)


def frame(axis):
    axis = np.asarray(axis, float)
    axis /= np.linalg.norm(axis)
    tmp = np.array([0, 0, 1.0]) if abs(axis[2]) < 0.9 else np.array([1.0, 0, 0])
    x = np.cross(axis, tmp)
    x /= np.linalg.norm(x)
    return x, np.cross(axis, x), axis


def cylinder(p0, p1, r, n=32, caps=True):
    p0, p1 = np.asarray(p0, float), np.asarray(p1, float)
    ex, ey, ez = frame(p1 - p0)
    L = np.linalg.norm(p1 - p0)

    def side(u, v):
        th = u * 2 * np.pi
        return p0 + (r * np.cos(th))[..., None] * ex + (r * np.sin(th))[..., None] * ey + (v * L)[..., None] * ez
    tris = [grid(side, n, 4)]
    if caps:
        for base in (p0, p1):
            def cap(u, v, base=base):
                th = u * 2 * np.pi
                return base + (v * r * np.cos(th))[..., None] * ex + (v * r * np.sin(th))[..., None] * ey
            tris.append(grid(cap, n, 3))
    return np.concatenate(tris)


def torus(c, R, r, n=96):
    def f(u, v):
        th, ph = u * 2 * np.pi, v * 2 * np.pi
        x = (R + r * np.cos(ph)) * np.cos(th)
        y = (R + r * np.cos(ph)) * np.sin(th)
        z = r * np.sin(ph)
        return np.stack([x, y, z], -1) + c
    return grid(f, n, 16)


def box(c, size, yaw=0.0, pitch=0.0):
    hx, hy, hz = np.asarray(size) / 2
    cz, sz = np.cos(yaw), np.sin(yaw)
    cp, sp = np.cos(pitch), np.sin(pitch)
    Rz = np.array([[cz, -sz, 0], [sz, cz, 0], [0, 0, 1]])
    Ry = np.array([[cp, 0, sp], [0, 1, 0], [-sp, 0, cp]])
    R = Rz @ Ry
    corners = np.array([[x, y, z] for x in (-hx, hx) for y in (-hy, hy) for z in (-hz, hz)])
    q = corners @ R.T + c
    faces = [(0, 1, 3, 2), (4, 6, 7, 5), (0, 4, 5, 1), (2, 3, 7, 6), (0, 2, 6, 4), (1, 5, 7, 3)]
    tris = []
    for a, b, cc, d in faces:
        tris += [[q[a], q[b], q[cc]], [q[a], q[cc], q[d]]]
    return np.array(tris)


def drone():
    parts = []
    # Fuselage: a long, faceted body with a raised spine.
    parts.append(superellipsoid(np.array([0, 0, 0]), (0.36, 0.13, 0.075), e1=0.35, e2=0.35))
    parts.append(superellipsoid(np.array([-0.06, 0, 0.07]), (0.2, 0.08, 0.045), e1=0.4, e2=0.4))
    # Nose sensor gimbal: yoke and ball with a lens.
    parts.append(box(np.array([0.3, 0, -0.07]), (0.05, 0.1, 0.03)))
    parts.append(superellipsoid(np.array([0.33, 0, -0.12]), (0.065, 0.065, 0.065), e1=1, e2=1))
    parts.append(cylinder([0.385, 0, -0.12], [0.4, 0, -0.12], 0.03))
    # Arms, motor pods, ducts and two-blade rotors at each corner.
    for sx in (1, -1):
        for sy in (1, -1):
            cx, cy, cz = 0.44 * sx, 0.44 * sy, 0.03
            yaw = np.arctan2(cy, cx)
            L = np.hypot(cx, cy)
            parts.append(box(np.array([cx / 2, cy / 2, 0.02]), (L, 0.04, 0.03), yaw=yaw))
            c = np.array([cx, cy, cz])
            parts.append(cylinder(c + [0, 0, -0.05], c + [0, 0, 0.02], 0.04))
            parts.append(torus(c + [0, 0, 0.045], 0.215, 0.018))
            parts.append(torus(c + [0, 0, -0.025], 0.215, 0.012))
            parts.append(cylinder(c + [0, 0, -0.025], c + [0, 0, 0.045], 0.215, n=96, caps=False))
            spin = 0.7 if sx * sy > 0 else -0.4
            for k in range(2):
                a = spin + k * np.pi
                parts.append(box(c + [0.1 * np.cos(a), 0.1 * np.sin(a), 0.03], (0.19, 0.03, 0.006), yaw=a, pitch=0.15))
    # Skids and struts.
    for sy in (1, -1):
        parts.append(cylinder([-0.3, 0.16 * sy, -0.22], [0.3, 0.16 * sy, -0.22], 0.012))
        for sx in (1, -1):
            parts.append(cylinder([0.15 * sx, 0.07 * sy, -0.05], [0.18 * sx, 0.16 * sy, -0.22], 0.01))
    # Antennas off the rear spine.
    parts.append(cylinder([-0.18, 0.04, 0.1], [-0.24, 0.05, 0.26], 0.006))
    parts.append(cylinder([-0.18, -0.04, 0.1], [-0.24, -0.05, 0.26], 0.006))
    return np.concatenate(parts)


def sample(tris, n, rng):
    a, b, c = tris[:, 0], tris[:, 1], tris[:, 2]
    area = 0.5 * np.linalg.norm(np.cross(b - a, c - a), axis=1)
    idx = rng.choice(len(tris), size=n, p=area / area.sum())
    r1, r2 = rng.random(n), rng.random(n)
    s = np.sqrt(r1)
    return (1 - s)[:, None] * a[idx] + (s * (1 - r2))[:, None] * b[idx] + (s * r2)[:, None] * c[idx]


def main():
    rng = np.random.default_rng(11)
    n = 42000
    pts = sample(drone(), n, rng)
    pts -= (pts.max(0) + pts.min(0)) / 2
    pts /= np.abs(pts).max()
    np.round(pts * 32767).astype("<i2").tofile(os.path.join(OUT, "drone.bin"))
    if bake:
        bake.poster(pts, os.path.join(OUT, "drone.png"))
    path = os.path.join(OUT, "manifest.json")
    with open(path) as f:
        manifest = json.load(f)
    manifest["drone"] = {"count": n, "source": "scripts/bake-drone.py (procedural)"}
    with open(path, "w") as f:
        json.dump(manifest, f, indent=2)
    print(f"drone: {n} points")


if __name__ == "__main__":
    main()
