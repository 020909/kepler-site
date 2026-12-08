// /product stations. Bullets and specs restate docs/kepler-for-robotics-teams.md (line refs inline),
// site/index.html and docs/limitations.md. No claim here goes beyond those files.
import { STILLS, type Still } from '@/content/stills'

export type Station = { id: string; name: string; title: string; still?: Still; bullets: string[]; specs: { label: string; value: string }[] }

export const PRODUCT: Station[] = [
  {
    id: 'data', name: 'Data', title: 'Reads your data as it is.', still: STILLS.dataZarr,
    bullets: [
      'Opens a folder where it is: no conversion step, cameras shown as stored.', // :7-13
      'Ranks every dataset worst first for idle time, frozen joints, jerky or shaky motion, dropped frames and clipped commands.', // :15
      'Leave flagged episodes out of a new version and compare the two versions.', // :15
    ],
    specs: [
      { label: 'ROS 2', value: 'MCAP bags, joints by topic, CompressedImage cameras' },
      { label: 'HDF5', value: 'robomimic, LIBERO, ALOHA / ACT, DROID' },
      { label: 'RLDS', value: 'Open X-Embodiment, TFDS shards read directly' },
      { label: 'Zarr', value: 'Diffusion Policy, UMI; format 2 and 3' },
      { label: 'LeRobot', value: 'v3 natively; v2.0 / v2.1' },
    ],
  },
  {
    id: 'evaluate', name: 'Evaluate', title: 'Tests your model where it runs.', still: STILLS.wall,
    bullets: [
      'Two models on the same starts, compared pair by pair, stopping as soon as the answer is clear.', // :30
      'Success rate with a 95% interval, clustered by task, so 10 tasks × 5 episodes is not treated as 50 independent tries.', // :29
      'A reset that started the robot inside the object is reported separately, not blamed on the model.', // :31
    ],
    specs: [
      { label: 'Served models', value: 'openpi WebSocket; GR00T ZeroMQ' },
      { label: 'Checkpoints', value: 'LeRobot, pinned by a hash of its files' },
      { label: 'Hub', value: 'Pinned to the exact commit' },
      { label: 'Simulators', value: 'MuJoCo, ManiSkill, gym-aloha, your own package' },
      { label: 'Imports', value: 'Inspect Robots logs, Isaac Lab-Arena results' },
      { label: 'Real robot', value: 'Operator scores S, F or skip per start' },
      { label: 'Sim and real', value: 'Prediction-powered inference narrows the real interval' },
    ],
  },
  {
    id: 'train', name: 'Train', title: 'Watches checkpoints for regressions.', still: STILLS.watch,
    bullets: [
      'Each new checkpoint is tested against the last on the same episodes.', // :32
      '"Regression" appears only when the interval says so, never from one noisy number.', // :32
      'The run’s own TensorBoard or W&B loss sits beside each checkpoint, and Kepler says so when loss kept falling while the robot got worse.', // :32
    ],
    specs: [
      { label: 'Fine-tune', value: 'Free Kaggle T4, against your quota' },
      { label: 'Knows', value: 'LeRobot, Isaac Lab (rsl_rl), Diffusion Policy, openpi, robomimic' },
      { label: 'Quota', value: '30 GPU hours a week, 12 hour sessions' },
      { label: 'Not built', value: 'Training over SSH or Slurm' },
    ],
  },
  {
    id: 'replay', name: 'Replay', title: 'The second it goes wrong.', still: STILLS.visualise,
    bullets: [
      'Joint traces, the camera frame and a scrubber on one timeline.', // site/index.html
      'On the robot, one key after a fail records the mode: grasp missed, dropped, collision, timed out.', // :35
      'The report shows which failure modes a new checkpoint fixed.', // :35
    ],
    specs: [
      { label: 'Wall', value: 'Episodes only one model solved, side by side' },
      { label: 'Report', value: 'Markdown with verdict, intervals, per-task counts' },
    ],
  },
  {
    id: 'code', name: 'Code', title: 'Your policy code and every config value.', still: STILLS.code,
    bullets: [
      'Open a project to browse its policy code.',
      'See every config value in one place.',
      'A Change view with a physical diff, filled from a proposal against an .xml model.', // docs/limitations.md
    ],
    specs: [{ label: 'Projects', value: 'A folder you already have; .kepler/ holds the overlay and audit log' }],
  },
  {
    id: 'agents', name: 'Agents', title: 'Fits the agents you already use.', still: STILLS.agent,
    bullets: [
      'An MCP server for Claude Code, Cursor and other agents: data quality in every format, model tests, imports, reports and training curves.', // :42
      'The built-in agent asks before it spends GPU time.', // :41
      'No cloud models in this beta: the agent pane runs as a script until a model on your machine answers.', // limitations
    ],
    specs: [
      { label: 'MCP', value: 'kepler-mcp, stdio' },
      { label: 'Approvals', value: 'Asked before GPU time is spent' },
    ],
  },
  {
    id: 'teams', name: 'Teams', title: 'Fits how teams work.',
    bullets: [
      'A CI gate: kepler-gate fails a build only when a checkpoint is shown to be worse, or not within a margin you set.', // :43
      'An organisation policy file: which models, which providers, whether jobs may leave the machine, and who may arm hardware.', // :44
      'Share a finished test into a folder your team already syncs; teammates compare against it on the same starts.', // :45
    ],
    specs: [
      { label: 'CI', value: 'kepler-gate baseline candidate' },
      { label: 'Signed results', value: 'Verify offline with kepler-verify' },
      { label: 'Local-first', value: 'Nothing leaves the machine unless you send it' },
    ],
  },
]
