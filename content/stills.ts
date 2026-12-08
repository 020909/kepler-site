// Screens from the shipped Kepler 0.9.0-beta.1 build, copied by scripts/sync-app.mjs.
// Every caption states only what the screen shows; sources are kepler-app/site/stills and
// docs/design/sota-frames/kepler/{launch,beta-after}. All are simulation only.

export type Still = { src: string; width: number; height: number; alt: string; caption: string }

export const STILLS = {
  comparison: {
    src: '/media/stills/comparison-card.png', width: 1200, height: 675,
    alt: 'Comparison card: lerobot/diffusion_pusht 60% (46% to 72%) against lerobot/vqbet_pusht 52% (39% to 65%) on the same 50 PushT starts, verdict "No clear difference yet", minus 8 points, paired 95% interval minus 27 to 11, p 0.54, labelled Unverified setup.',
    caption: '60% against 52% on the same 50 starts, and the verdict still says no clear difference yet. The setup is labelled unverified, because it is.',
  },
  wall: {
    src: '/media/stills/wall.png', width: 1440, height: 900,
    alt: 'Evaluate screen: the comparison result above a wall of PushT stills, episodes only lerobot/vqbet_pusht solved on the left and only lerobot/diffusion_pusht solved on the right, task and seed under each.',
    caption: 'The wall: episodes only one model solved, side by side on the same starts, with the task and seed under every still.',
  },
  dataFlagged: {
    src: '/media/stills/data-flagged.png', width: 1440, height: 900,
    alt: 'Data screen: droid_100 over RLDS, eleven episodes ranked worst first, Episode 7 flagged "3.8 s idle +1", and "1 of 11 episodes flagged" under the table.',
    caption: 'DROID-100 over RLDS. Eleven episodes, worst first, and one flagged: 3.8 s idle.',
  },
  visualise: {
    src: '/media/stills/visualise.png', width: 1280, height: 800,
    alt: 'Visualise screen: five joint traces with a playhead, the camera frame at 2.60 s, and the list of takes beside them.',
    caption: 'Five joint traces, a playhead at 2.60 s, and the camera frame at that instant.',
  },
  visualiseCamera: {
    src: '/media/stills/visualise-mcap.png', width: 1440, height: 900,
    alt: 'Visualise screen on a ROS 2 MCAP recording: joint traces above the robot arm camera image from /camera_1/color/image_raw, with a scrubber.',
    caption: 'A ROS 2 recording: the joints and the camera as recorded, on one timeline.',
  },
  dataZarr: {
    src: '/media/stills/data-zarr.png', width: 1440, height: 900,
    alt: 'Data screen: pusht_cchi_v7_replay.zarr, 206 episodes at 10 fps, ranked worst first with Shaky and Jerky flags, and "New version without 14 flagged".',
    caption: 'A Diffusion Policy Zarr store, 206 episodes, flags named by check.',
  },
  watch: {
    src: '/media/stills/watch-chart.png', width: 1440, height: 900,
    alt: 'Train screen watching a run: checkpoint success plotted over the loss curve. Step 10000 baseline 23 of 50, step 20000 better by 18 points, step 30000 a regression of 22 points while loss fell to 0.075.',
    caption: 'Step 30000: loss fell, success fell. The watch keeps step 20000.',
  },
  home: {
    src: '/media/stills/home.png', width: 1440, height: 900,
    alt: 'Kepler Home: "What should the robot learn?", a task box, and four ways in: test a model, find bad episodes, watch a training run, test your model server.',
    caption: 'Home. One question, one place to type, and four ways in.',
  },
  trainProject: {
    src: '/media/stills/train-project.png', width: 1440, height: 900,
    alt: 'Train screen inside a project: a hypothesis (what changed, expected success), a run command, and checkpoints on disk.',
    caption: 'Fine-tune with a hypothesis written down before the run.',
  },
  agent: {
    src: '/media/stills/agent.png', width: 1440, height: 900,
    alt: 'Kepler Home in Ask mode with suggestions "Explain a failure" and "Find outliers".',
    caption: 'Ask: explain a failure, find outliers.',
  },
  code: {
    src: '/media/stills/code.png', width: 1440, height: 900,
    alt: 'Code screen before a project is open: "Open a project. Browse your policy code and see every config value in one place."',
    caption: 'Your policy code and every config value in one place.',
  },
} satisfies Record<string, Still>
