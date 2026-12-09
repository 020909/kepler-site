// Comparison pages. What each tool ships comes from kepler-app docs/landscape-2026-12.md (vendor docs read
// 1 December 2026, links checked there). What Kepler does comes from docs/kepler-for-robotics-teams.md,
// docs/limitations.md and docs/duplication.md. Nothing here is a benchmark.

export type Compare = {
  slug: string
  name: string
  title: string
  seoTitle?: string
  description: string
  keywords: string[]
  summary: string
  rows: { topic: string; them: string; kepler: string }[]
  together: string
  sources: { label: string; href: string }[]
  faq: { q: string; a: string }[]
}

export const COMPARE: Compare[] = [
  {
    slug: 'mujoco',
    name: 'MuJoCo',
    title: 'Kepler and MuJoCo',
    seoTitle: 'MuJoCo alternatives: Kepler and MuJoCo compared',
    description: 'Looking for a MuJoCo alternative for robot evaluation? Kepler runs on MuJoCo and adds fair paired model tests, dataset quality ranking and signed results.',
    keywords: ['MuJoCo alternative', 'MuJoCo alternatives', 'MuJoCo vs Isaac Sim', 'MuJoCo policy evaluation', 'MuJoCo Menagerie'],
    summary: 'Kepler is not a MuJoCo alternative. It runs on MuJoCo, and adds what a physics engine leaves to you: a fair test of two models, a dataset ranked worst first, and a result you can hand over.',
    rows: [
      { topic: 'What it is', them: 'A physics engine you call from code.', kepler: 'A desktop app for physical AI, on macOS and Linux, that uses MuJoCo for physics.' },
      { topic: 'Physics', them: 'The engine itself.', kepler: 'One engine, MuJoCo. The second simulator is a labelled MuJoCo solver variant.' },
      { topic: 'Comparing two models', them: 'Out of scope for an engine.', kepler: 'Same starts for both, paired 95% interval, stops when the answer is clear.' },
      { topic: 'Dataset quality', them: 'Out of scope for an engine.', kepler: 'Every episode ranked for idle time, frozen joints, jerky motion, dropped frames and clipped commands.' },
      { topic: 'Setup', them: 'Install the library and write the loop.', kepler: 'Kepler builds its MuJoCo environment from your own Python on first use: 3.11 to 3.13 on Apple Silicon and Linux (MuJoCo 4.0.1 needs 3.11+), 3.10 to 3.13 on an Intel Mac.' },
    ],
    together: 'Keep MuJoCo as the engine. Use Kepler to decide whether a new checkpoint is actually better on the same MuJoCo starts.',
    sources: [{ label: 'MuJoCo', href: 'https://mujoco.org' }],
    faq: [
      { q: 'Is Kepler a MuJoCo alternative?', a: 'No. Kepler runs on MuJoCo. It adds paired model tests, dataset quality ranking and signed results on top of the engine.' },
      { q: 'Does Kepler need a GPU to run MuJoCo?', a: 'No. MuJoCo runs on the CPU. Kepler runs on macOS (Apple Silicon or Intel) and Linux x64 (Ubuntu 22.04 or newer). Physics needs Python 3.11 to 3.13 on Apple Silicon and Linux, or 3.10 to 3.13 on an Intel Mac. On Ubuntu 22.04, install it with sudo apt install python3.11 python3.11-venv; on 24.04, sudo apt install python3-venv.' },
    ],
  },
  {
    slug: 'isaac-lab',
    name: 'Isaac Lab',
    title: 'Kepler and Isaac Lab',
    seoTitle: 'Kepler and Isaac Lab: import Isaac Lab Arena results on a Mac',
    description: 'Isaac Lab trains robot policies on NVIDIA GPUs. Kepler imports Isaac Lab-Arena results and tells you, with an interval, whether a checkpoint is better. Runs on a Mac.',
    keywords: ['Isaac Lab alternative', 'Isaac Lab Arena', 'Isaac Lab Mac', 'Isaac Lab vs Isaac Sim', 'robot policy evaluation on Mac'],
    summary: 'Isaac Lab is a GPU-accelerated framework for training robot policies. Kepler is where you check what training produced: it imports Isaac Lab-Arena results and compares checkpoints episode by episode.',
    rows: [
      { topic: 'What it is', them: 'An open-source, GPU-accelerated framework for reinforcement learning, imitation learning and post-training.', kepler: 'A desktop app that tests models, ranks datasets and proves what changed.' },
      { topic: 'Where it runs', them: 'Locally or distributed across a cluster, with Isaac Sim or Kit-less Newton workflows.', kepler: 'On a Mac (Apple Silicon or Intel) or Linux x64. No NVIDIA GPU needed.' },
      { topic: 'Sensors', them: 'RTX-based cameras, LIDAR and contact sensors.', kepler: 'Reads the camera streams already in your recordings.' },
      { topic: 'Results', them: 'Arena experiment folders with per-episode results.', kepler: 'Imports those folders and compares checkpoints with a paired 95% interval.' },
      { topic: 'Training', them: 'The trainer.', kepler: 'Watches Isaac Lab (rsl_rl) checkpoints for regressions. Never reimplements a trainer.' },
    ],
    together: 'Train in Isaac Lab on your GPUs. Import the Arena results into Kepler, or point it at the checkpoints, and let the interval say whether the new one is better.',
    sources: [{ label: 'Isaac Lab README', href: 'https://github.com/isaac-sim/IsaacLab' }, { label: 'Isaac Sim documentation', href: 'https://docs.isaacsim.omniverse.nvidia.com/latest/index.html' }],
    faq: [
      { q: 'Can I use Isaac Lab results in Kepler?', a: 'Yes. Kepler imports an Isaac Lab-Arena experiment folder and compares checkpoints episode by episode.' },
      { q: 'Does Kepler run Isaac Sim on a Mac?', a: 'No. GPU simulation is Isaac’s. Kepler runs MuJoCo on the Mac and imports Isaac results.' },
    ],
  },
  {
    slug: 'lerobot',
    name: 'LeRobot',
    title: 'Kepler and LeRobot',
    seoTitle: 'Kepler and LeRobot: a LeRobot dataset viewer and policy evaluation',
    description: 'LeRobot gives you the dataset format, policies and robot interface. Kepler reads LeRobot v2 and v3 datasets, ranks episodes worst first and tests LeRobot checkpoints fairly.',
    keywords: ['LeRobot dataset viewer', 'LeRobot dataset visualizer', 'LeRobot dataset v3', 'LeRobot dataset format', 'LeRobot dataset tools', 'LeRobot evaluation', 'LeRobot checkpoint comparison'],
    summary: 'LeRobot is the dataset format, the policies and the robot interface. Kepler reads LeRobot datasets as they are and tells you which episodes to cut and whether a checkpoint is better.',
    rows: [
      { topic: 'Datasets', them: 'LeRobotDataset: Parquet plus MP4 or images, hosted on the Hugging Face Hub.', kepler: 'Reads v3 natively and v2.0 and v2.1, from a folder or the Hub. Ranks every episode worst first.' },
      { topic: 'Policies', them: 'ACT, SmolVLA, pi0, pi0.5 and more in one PyTorch codebase.', kepler: 'Tests LeRobot checkpoints pinned by a hash of their files, and Hub models pinned to a commit.' },
      { topic: 'Hardware', them: 'One Python interface from low-cost arms such as SO-100 to humanoids.', kepler: 'Simulation only. No command reaches hardware.' },
      { topic: 'Cleaning data', them: 'Its own dataset editor.', kepler: 'Previews which episodes to drop, then hands LeRobot’s editor the exact command.' },
    ],
    together: 'Record and train with LeRobot. Open the dataset in Kepler to find the bad episodes, and test the new checkpoint against the old one on the same starts.',
    sources: [{ label: 'LeRobot README', href: 'https://github.com/huggingface/lerobot' }, { label: 'LeRobotDataset v3.0', href: 'https://huggingface.co/docs/lerobot/lerobot-dataset-v3' }],
    faq: [
      { q: 'Does Kepler read LeRobot datasets?', a: 'Yes. LeRobot v3 natively, and v2.0 and v2.1. No conversion step.' },
      { q: 'Does Kepler replace LeRobot training?', a: 'No. Kepler never reimplements a trainer. It tests what training produced.' },
    ],
  },
  {
    slug: 'foxglove',
    name: 'Foxglove',
    title: 'Kepler and Foxglove',
    seoTitle: 'Kepler and Foxglove: rosbag2 MCAP episode quality',
    description: 'Foxglove plays back and visualises robot logs. Kepler ranks the episodes in a dataset worst first and compares two models with a paired interval. A desktop app for physical AI on macOS and Linux.',
    keywords: ['Foxglove alternative', 'rosbag2 MCAP', 'MCAP file viewer', 'ROS 2 bag analysis', 'robot data quality tool'],
    summary: 'Foxglove is for playback, log inspection and fleet telemetry. Kepler is for judgement: which episodes are bad, and whether a model change made the robot better.',
    rows: [
      { topic: 'Playback', them: 'A 3D panel with markers, meshes, cameras, point clouds and URDF models in one scene.', kepler: 'Probes MCAP metadata and hands playback off. It does not build a viewer.' },
      { topic: 'ROS', them: 'Foxglove Bridge connects a ROS 1 or ROS 2 stack.', kepler: 'Reads ROS 2 MCAP bags: joints by topic, CompressedImage cameras.' },
      { topic: 'Comparing runs', them: 'Comparison mode: two or more sources on one timeline (Pro, Enterprise and Academic).', kepler: 'Two models on the same starts with a paired 95% interval and the exact test behind it.' },
      { topic: 'Data quality', them: 'Imports .bag and .mcap files into its data platform.', kepler: 'Ranks every episode for idle time, frozen joints, jerky motion, dropped frames and clipped commands.' },
    ],
    together: 'Look at a log in Foxglove. Ask Kepler which of the takes are worth keeping and which checkpoint is better.',
    sources: [{ label: 'Foxglove 3D panel', href: 'https://docs.foxglove.dev/docs/visualization/panels/3d' }, { label: 'Comparison mode', href: 'https://docs.foxglove.dev/docs/visualization/comparison-mode' }, { label: 'Foxglove Bridge', href: 'https://docs.foxglove.dev/docs/fleet/bridge' }],
    faq: [
      { q: 'Is Kepler a Foxglove alternative?', a: 'Not for playback. Kepler ranks episodes and compares models; it hands playback off instead of building a viewer.' },
      { q: 'Does Kepler read MCAP?', a: 'Yes. ROS 2 MCAP bags, with joints by topic and CompressedImage cameras.' },
    ],
  },
]
