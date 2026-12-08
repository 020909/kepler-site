// Plain three.js scene for the hero: one Menagerie robot as a white point cloud that
// converges out of noise, then turns slowly. Loaded lazily, after the page is interactive.
import { AdditiveBlending, BufferAttribute, BufferGeometry, Group, PerspectiveCamera, Points, Scene, ShaderMaterial, WebGLRenderer } from 'three'

export type RobotName = 'panda' | 'cf2' | 'g1' | 'drone'

const VERT = /* glsl */ `
  uniform float uProgress;
  uniform float uTime;
  uniform float uSize;
  uniform float uPixelRatio;
  attribute vec3 aStart;
  attribute float aSeed;
  varying float vAlpha;
  float easeOutExpo(float x) { return x >= 1.0 ? 1.0 : 1.0 - pow(2.0, -10.0 * x); }
  void main() {
    // Each point leaves the noise at its own moment, so the robot resolves rather than snaps.
    float t = clamp((uProgress - aSeed * 0.35) / 0.65, 0.0, 1.0);
    float k = easeOutExpo(t);
    vec3 p = mix(aStart, position, k);
    p += 0.004 * vec3(sin(uTime * 0.7 + aSeed * 40.0), cos(uTime * 0.6 + aSeed * 31.0), sin(uTime * 0.5 + aSeed * 17.0));
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = uSize * uPixelRatio * (1.0 / -mv.z);
    vAlpha = mix(0.18, 0.78, k);
  }
`

const FRAG = /* glsl */ `
  varying float vAlpha;
  void main() {
    vec2 c = gl_PointCoord - 0.5;
    float d = length(c);
    if (d > 0.5) discard;
    float a = smoothstep(0.5, 0.0, d) * vAlpha;
    gl_FragColor = vec4(vec3(0.96, 0.96, 0.97), a);
  }
`

export async function loadPoints(name: RobotName): Promise<Float32Array> {
  const res = await fetch(`/media/robots/${name}.bin`)
  if (!res.ok) throw new Error(`robot ${name}: ${res.status}`)
  const q = new Int16Array(await res.arrayBuffer())
  const out = new Float32Array(q.length)
  // MuJoCo is z-up; three is y-up: (x, y, z) → (x, z, -y)
  for (let i = 0; i < q.length; i += 3) {
    out[i] = q[i] / 32767
    out[i + 1] = q[i + 2] / 32767
    out[i + 2] = -q[i + 1] / 32767
  }
  return out
}

/** How each robot sits in frame: scale, lift and a fixed tilt so its silhouette reads. */
const POSE: Record<RobotName, { scale: number; y: number; tiltX: number; yaw: number }> = {
  panda: { scale: 0.92, y: 0.02, tiltX: 0, yaw: -0.6 },
  cf2: { scale: 0.62, y: 0.12, tiltX: 0.45, yaw: -0.5 },
  g1: { scale: 0.95, y: 0, tiltX: 0, yaw: -0.5 },
  drone: { scale: 0.95, y: 0.05, tiltX: 0.42, yaw: -0.7 },
}

export function createScene(canvas: HTMLCanvasElement, points: Float32Array, opts: { animate: boolean; robot: RobotName; failing?: boolean }) {
  const renderer = new WebGLRenderer({ canvas, antialias: false, alpha: true, powerPreference: 'low-power' })
  const dpr = Math.min(window.devicePixelRatio, 2)
  renderer.setPixelRatio(dpr)
  const scene = new Scene()
  const camera = new PerspectiveCamera(28, 1, 0.1, 50)
  camera.position.set(0, 0.15, 4.6)

  const n = points.length / 3
  const start = new Float32Array(points.length)
  const seed = new Float32Array(n)
  for (let i = 0; i < n; i++) {
    // Noise: a loose shell around the robot.
    const u = Math.random() * 2 - 1
    const th = Math.random() * Math.PI * 2
    const r = 1.6 + Math.random() * 1.4
    const s = Math.sqrt(1 - u * u)
    start[i * 3] = r * s * Math.cos(th)
    start[i * 3 + 1] = r * u
    start[i * 3 + 2] = r * s * Math.sin(th)
    seed[i] = Math.random()
  }
  const geo = new BufferGeometry()
  geo.setAttribute('position', new BufferAttribute(points, 3))
  geo.setAttribute('aStart', new BufferAttribute(start, 3))
  geo.setAttribute('aSeed', new BufferAttribute(seed, 1))

  const uniforms = {
    uProgress: { value: opts.animate ? 0 : 1 },
    uTime: { value: 0 },
    uSize: { value: n > 50000 ? 5.2 : 6.2 },
    uPixelRatio: { value: dpr },
  }
  const mat = new ShaderMaterial({ vertexShader: VERT, fragmentShader: FRAG, uniforms, transparent: true, depthWrite: false, blending: AdditiveBlending })
  const cloud = new Points(geo, mat)
  const pose = POSE[opts.robot]
  const tilt = new Group()
  tilt.rotation.x = pose.tiltX
  tilt.add(cloud)
  const group = new Group()
  group.rotation.y = pose.yaw
  group.position.y = pose.y
  group.scale.setScalar(pose.scale)
  group.add(tilt)
  scene.add(group)

  let raf = 0
  let running = false
  let last = 0
  let elapsed = 0
  let startedAt = 0
  const target = { x: 0, y: 0 }
  const drift = { x: 0, y: 0 }

  const resize = () => {
    const { clientWidth: w, clientHeight: h } = canvas
    if (!w || !h) return
    renderer.setSize(w, h, false)
    camera.aspect = w / h
    camera.updateProjectionMatrix()
  }

  const frame = (now: number) => {
    raf = requestAnimationFrame(frame)
    const dt = Math.min((now - (last || now)) / 1000, 1 / 20)
    last = now
    elapsed += dt
    uniforms.uTime.value = elapsed
    if (opts.animate) {
      // Convergence runs on wall-clock time so a slow GPU still finishes in 2.2s.
      if (!startedAt) startedAt = now
      const t = (now - startedAt) / 1000
      // The 404 robot almost assembles, then loses its grip, on a two-second loop.
      uniforms.uProgress.value = opts.failing ? 0.42 + 0.3 * (0.5 - 0.5 * Math.cos(t * Math.PI)) : Math.min(t / 2.2, 1)
      group.rotation.y += 0.03 * dt
      // Mouse drift, at most 3% of a turn's worth of tilt, eased toward the pointer.
      drift.x += (target.x - drift.x) * 0.04
      drift.y += (target.y - drift.y) * 0.04
      cloud.rotation.set(drift.y * 0.09, drift.x * 0.09, 0)
    }
    renderer.render(scene, camera)
  }

  const onPointer = (e: PointerEvent) => {
    target.x = (e.clientX / window.innerWidth) * 2 - 1
    target.y = (e.clientY / window.innerHeight) * 2 - 1
  }

  const play = () => {
    if (running) return
    running = true
    last = 0
    raf = requestAnimationFrame(frame)
  }
  const pause = () => {
    running = false
    cancelAnimationFrame(raf)
  }

  resize()
  const ro = new ResizeObserver(resize)
  ro.observe(canvas)
  if (opts.animate) window.addEventListener('pointermove', onPointer, { passive: true })
  if (!opts.animate) renderer.render(scene, camera)

  return {
    play: opts.animate ? play : () => renderer.render(scene, camera),
    pause,
    dispose() {
      pause()
      ro.disconnect()
      window.removeEventListener('pointermove', onPointer)
      geo.dispose()
      mat.dispose()
      renderer.dispose()
    },
  }
}
