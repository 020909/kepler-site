"""Cinematic MuJoCo clips for kyroslabs.tech. Kinematic animation (qpos keyframes, smoothstep),
slow camera, dark lighting; graded to black and white with ffmpeg afterwards."""
import sys, os, numpy as np, mujoco
from PIL import Image

def smooth(t): return t * t * (3 - 2 * t)

def interp(keys, t):
    # keys: list of (time, qpos); t in seconds
    for (t0, q0), (t1, q1) in zip(keys, keys[1:]):
        if t0 <= t <= t1:
            u = smooth((t - t0) / (t1 - t0)); return q0 + (q1 - q0) * u
    return keys[-1][1]

def render(xml, out, keys, cam, seconds, fps=30, w=1920, h=1080, carry=None):
    m = mujoco.MjModel.from_xml_path(xml); d = mujoco.MjData(m)
    r = mujoco.Renderer(m, height=h, width=w)
    os.makedirs(out, exist_ok=True)
    c = mujoco.MjvCamera(); c.type = mujoco.mjtCamera.mjCAMERA_FREE
    n = int(seconds * fps)
    for i in range(n):
        t = i / fps
        d.qpos[: len(keys[0][1])] = interp(keys, t)
        if carry: carry(m, d, t)
        mujoco.mj_forward(m, d)
        lookat, dist, az, el = cam(t / seconds)
        c.lookat[:] = lookat; c.distance = dist; c.azimuth = az; c.elevation = el
        r.update_scene(d, camera=c)
        r.scene.flags[mujoco.mjtRndFlag.mjRND_FOG] = 1
        r.scene.flags[mujoco.mjtRndFlag.mjRND_SHADOW] = 1
        r.scene.flags[mujoco.mjtRndFlag.mjRND_REFLECTION] = 1
        Image.fromarray(r.render()).save(f'{out}/{i:04d}.png')
    print(out, n, 'frames')

def g1_clip(fps=30, w=1920, h=1080, out='frames-g1'):
    stand = np.array([0, 0, 0.79, 1, 0, 0, 0] + [0]*12 + [0, 0, 0] + [0.2, 0.2, 0, 1.28, 0, 0, 0] + [0.2, -0.2, 0, 1.28, 0, 0, 0], dtype=float)
    look = stand.copy(); look[19] = 0.35; look[22] = -0.6; look[25] = 0.7; look[26] = 0.6   # waist turns, left arm lifts
    back = stand.copy(); back[19] = 0.12; back[29] = -0.3; back[32] = 0.9
    keys = [(0, stand), (2.5, look), (4.2, look), (6.5, back), (8.0, stand)]
    def cam(u):
        return ([0.0, 0.0, 1.05], 1.35 - 0.2 * u, 95 + 16 * u, -3 + 2 * u)
    render('g1/cine.xml', out, keys, cam, 8.0, fps=fps, w=w, h=h)

if __name__ == '__main__':
    which = sys.argv[1]
    if which == 'g1':
        g1_clip()
    if which == 'g1test':
        g1_clip(fps=0.5, w=960, h=540, out='test-g1')
    if which == 'panda':
        home = np.array([0, 0, 0, -1.57079, 0, 1.57079, -0.7853, 0.04, 0.04])
        above = np.array([0, 0.35, 0, -2.25, 0, 2.6, -0.7853, 0.04, 0.04])
        down = np.array([0, 0.62, 0, -2.15, 0, 2.77, -0.7853, 0.04, 0.04])
        grasp = down.copy(); grasp[7:] = 0.024
        lift = above.copy(); lift[7:] = 0.024
        turn = lift.copy(); turn[0] = 0.55
        keys = [(0, home), (1.2, above), (2.2, down), (2.7, grasp), (3.7, lift), (5.2, turn), (6.4, lift), (7.4, above), (8.0, home)]
        # The cube rides in the gripper between grasp and release.
        hand_off = {}
        def carry(m, d, t):
            cube = mujoco.mj_name2id(m, mujoco.mjtObj.mjOBJ_BODY, 'cube')
            if 2.7 <= t <= 7.4:
                mujoco.mj_kinematics(m, d)
                hand = mujoco.mj_name2id(m, mujoco.mjtObj.mjOBJ_BODY, 'hand')
                pos = d.xpos[hand] + d.xmat[hand].reshape(3, 3) @ np.array([0, 0, 0.105])
                # set mocap-free body pose through its free position: cube is static, so move via model offset
                m.body_pos[cube] = pos
            elif t < 2.7:
                m.body_pos[cube] = [0.55, 0, 0.025]
        def cam(u):
            az = 135 + 18 * np.sin(u * 2 * np.pi)
            return ([0.28, 0, 0.42], 2.45 - 0.15 * np.sin(u * 2 * np.pi), az, -11 - 3 * np.cos(u * 2 * np.pi))
        render('panda/cine.xml', 'frames-panda', keys, cam, 8.0, carry=carry)
