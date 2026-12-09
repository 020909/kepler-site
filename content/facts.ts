// Product facts shown on the site. Every entry names the kepler-app file it comes from.
// Change the wording only when the source changes.

/** docs/kepler-for-robotics-teams.md:9-13, site/index.html "Your dataset, worst first" */
export const FORMATS = [
  { name: 'LeRobot', detail: 'v3, v2.0 / v2.1' },
  { name: 'ROS 2', detail: 'MCAP bags' },
  { name: 'HDF5', detail: 'robomimic, LIBERO, ALOHA, DROID' },
  { name: 'RLDS', detail: 'Open X-Embodiment' },
  { name: 'Zarr', detail: 'Diffusion Policy, UMI' },
] as const

/** docs/kepler-for-robotics-teams.md:19-23 */
export const MODEL_SOURCES = [
  { name: 'openpi', detail: 'WebSocket server (pi0, pi05)' },
  { name: 'GR00T', detail: 'ZeroMQ server' },
  { name: 'LeRobot checkpoint', detail: 'pinned by a hash of its files' },
  { name: 'Hugging Face Hub', detail: 'pinned to the exact commit' },
  { name: 'Your eval script', detail: 'one line per episode to kepler_rows.jsonl' },
  { name: 'Inspect Robots, Isaac Lab-Arena', detail: 'import per-episode results' },
] as const

/** docs/kepler-for-robotics-teams.md:19 */
export const SIMULATORS = ['MuJoCo', 'ManiSkill', 'gym-aloha', 'any gymnasium package'] as const

/** The strip under the hero: what Kepler reads and talks to. Sources: FORMATS, MODEL_SOURCES, SIMULATORS. */
export const READS = ['LeRobot v2.1 / v3', 'ROS 2 MCAP', 'HDF5', 'RLDS', 'Zarr', 'openpi', 'GR00T', 'MuJoCo', 'ManiSkill', 'Isaac Lab-Arena'] as const

/** docs/kepler-for-robotics-teams.md:25, docs/limitations.md (Kaggle is the proven training path) */
export const RUNTIMES = [
  { name: 'This machine', detail: 'Tests and data, local, on a Mac or a Linux box.' },
  { name: 'Your GPU box', detail: 'Over SSH, keys only.' },
  { name: 'Slurm', detail: 'Through the login node: partition, GPUs, time limit. squeue and sacct followed.' },
  { name: 'Kaggle T4', detail: 'Free. Counted against the week’s quota: 30 GPU hours, 12 hour sessions.' },
] as const

/** docs/kepler-for-robotics-teams.md:52 and docs/limitations.md */
export const RUNTIME_CAVEAT = 'Tests and evals run on all four. Training runs on Kaggle; training over SSH or Slurm is not built yet, and the SSH and Slurm paths were tested only against stand-ins, not on a real lab machine.'

/** docs/kepler-for-robotics-teams.md:41-47 */
export const TEAM_FIT = [
  { name: 'MCP server', detail: 'For Claude Code, Cursor and other agents: data quality in every format, model tests, imports, reports and training curves.' },
  { name: 'CI gate', detail: 'kepler-gate fails a build only when a checkpoint is shown to be worse, or not within a margin you set.' },
  { name: 'Agent', detail: 'Asks before it spends GPU time.' },
  { name: 'Organisation policy', detail: 'Which models, which providers, whether jobs may leave the machine, and who may arm hardware.' },
  { name: 'Team results', detail: 'Share a finished test into a folder your team already syncs; teammates compare against it on the same starts.' },
  { name: 'Local-first', detail: 'Nothing leaves the machine unless you send it.' },
] as const

/** site/index.html "Two checkpoints, the same starts" + docs/kepler-for-robotics-teams.md:29-31 */
export const COMPARISON_FACTS = [
  'Paired 95% interval and the exact test behind it',
  'One seed list, engine, rig and predicate for both models',
  'Refused by name if any of them differ',
] as const

/** site/index.html "A result you can hand over" */
export const SIGNED_BUNDLE = {
  command: 'kepler-verify <bundle-directory>',
  ok: 'Exit code 0 means the bytes are the bytes that were signed.',
  tampered: 'Change one byte and it exits non-zero and names the file.',
  pins: 7,
  pinsRule: 'A claim with fewer than seven pins writes no document at all.',
  proves: ['The file is intact', 'It was present when it was signed', 'Its digest is its identity', 'It is attributed to whoever held the key'],
  doesNotProve: ['That the physics is right', 'That the number is significant', 'That the result may be redistributed', 'That the run was fair'],
} as const

/** site/index.html "What it does not do" + docs/limitations.md + docs/kepler-for-robotics-teams.md:49-52; cloud calls: src/shared/settings.ts privacy.cloud;
 *  Linux: docs/beta/README.md, .github/workflows/linux.yml (headless on ubuntu-22.04 and ubuntu-24.04), v0.9.0-beta.3 release notes */
export const LIMITS = [
  { title: 'It does not drive a robot.', body: 'No command reaches hardware. Every deployment surface is simulated, with a safety envelope and a watchdog.' },
  { title: 'It is not signed, and it does not update itself.', body: 'One extra step on a Mac’s first launch, and a manual download for every version after it, on macOS and Linux.' },
  { title: 'macOS and Linux x64. No Windows.', body: 'Linux ships as an AppImage and a .deb for Ubuntu 22.04 or newer. It is verified headless on Ubuntu 22.04 and 24.04, physics included; the desktop with a mouse, Kaggle training, sign-in and the data path are not yet tested on Linux. There is no Windows build.' },
  { title: 'One physics engine.', body: 'The second simulator is a labelled MuJoCo solver variant, not a second engine.' },
  { title: 'No cloud model by default.', body: 'The agent uses a model on your machine. A hosted model runs only if you turn on Allow cloud calls and add your own key.' },
  { title: 'Training needs your Kaggle quota.', body: '30 GPU hours a week and a 12 hour session cap. SSH and Slurm were tested only against stand-ins.' },
  { title: 'GR00T is checked against a stand-in.', body: 'The served-model path was run against a real openpi server; GR00T only against a stand-in.' },
  { title: 'Unverified setups say so.', body: 'A pairing not yet matched against a published number is labelled Unverified setup and cannot be signed.' },
] as const

/** site/index.html "What it needs"; Python window: kepler-app src/shared/environment.ts (MuJoCo 4.0.1 needs 3.11+ on Apple Silicon and Linux) */
export const REQUIREMENTS = [
  { title: 'macOS 13 or newer', body: 'On Apple Silicon or Intel. Take the Intel build on an Intel Mac.' },
  { title: 'Linux x64 (Ubuntu 22.04 or newer)', body: 'A .deb for Ubuntu and Debian, or an AppImage. No ARM Linux build.' },
  { title: 'Nothing to compile', body: 'No Node, no pnpm. The dmg, .deb and AppImage carry everything the app starts with.' },
  { title: 'Python for physics', body: '3.10–3.13 on an Intel Mac; 3.11–3.13 on Apple Silicon and Linux, because MuJoCo 4.0.1 needs 3.11 or newer. The app does not carry an interpreter: on first physics use Kepler builds its MuJoCo environment from one already installed. Apple’s built-in Python 3.9, and Ubuntu 22.04’s own 3.10, are refused by name. Everything outside physics runs without it.' },
  { title: 'No account needed', body: 'A Kyros Labs account is optional. Projects, datasets and model tests work without it; model tests run on your own free Kaggle account, with your own quota.' },
  { title: 'No telemetry, no cloud model by default', body: 'A model test or dataset fetch sends only what its chosen service needs: Hugging Face, your Kaggle account, or a host you name. A hosted model is used only if you turn on Allow cloud calls and add your own key.' },
] as const

/** site/index.html "Install" */
export const INSTALL_STEPS = [
  'Open the dmg and drag Kepler into Applications.',
  'Open it. macOS refuses the first time, because the build is not signed.',
  'Open System Settings, then Privacy & Security, and press Open Anyway next to Kepler. Or right-click Kepler in Applications and choose Open. It opens normally from then on.',
] as const
export const QUARANTINE_COMMAND = 'xattr -dr com.apple.quarantine /Applications/Kepler.app'

/** v0.9.0-beta.3 release notes, "Linux" */
export const LINUX_PYTHON = [
  { os: 'Ubuntu 24.04', command: 'sudo apt install python3-venv' },
  { os: 'Ubuntu 22.04', command: 'sudo apt install python3.11 python3.11-venv' },
] as const
export const appImageCommand = (file: string) => `chmod +x ${file} && ./${file}`
export const debCommand = (file: string) => `sudo apt install ./${file}`

/** kepler-app CHANGELOG.md 0.9.0-beta.2 and 0.9.0-beta.3 */
export const IN_THE_APP = [
  { title: 'Terms on first launch', body: 'Kepler asks you to accept the Terms and Privacy Policy (version 2026-12-08) and keeps the answer on this machine. It asks again when they change.' },
  { title: 'Send feedback, Report a bug', body: 'In the Help menu, Settings > About and the command palette. Both open your browser; nothing is sent from the app.' },
  { title: 'Delete local data', body: 'Settings > Profile > Delete local data / Request account deletion signs you out, removes the sign-in from the keychain, and opens a Privacy request to delete the account. Answered within 30 days.' },
  { title: 'Prompts up to 32,000 characters', body: 'Longer prompts are refused with a plain message: attach large files by path instead.' },
  { title: 'Zero telemetry', body: 'The app sends no usage data, crash reports or analytics.' },
] as const

/** kepler-app commit 1cc66837f, src/main/hardening.ts */
export const HARDENING = [
  'The app window runs with Electron’s renderer sandbox on.',
  'Every permission request is refused (camera, microphone, location and the rest) except writing sanitised text to the clipboard.',
  'Embedded <webview> elements are blocked, and only the app’s own windows may open new ones.',
] as const

/** docs/uninstall.md */
export const UNINSTALL_LINUX = [
  { what: 'The application', where: 'sudo apt remove kepler, or delete the AppImage' },
  { what: 'The profile', where: '~/.config/Kepler/' },
  { what: 'The cache', where: '~/.cache/Kepler/' },
  { what: 'Secrets', where: '~/.kepler/keychain.json (readable only by you)' },
] as const
export const UNINSTALL = [
  { what: 'The application', where: '/Applications/Kepler.app' },
  { what: 'The profile', where: '~/Library/Application Support/Kepler/' },
  { what: 'The cache', where: '~/Library/Caches/Kepler/' },
  { what: 'Secrets', where: 'Login keychain: kepler-kaggle, kepler-account and any model key entry' },
] as const
export const UNINSTALL_NOTE = 'A project’s own folder is not touched. .kepler/ inside a project holds the overlay and the audit log; keep it with the repository or delete it yourself.'
