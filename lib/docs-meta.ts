/** Published docs, in nav order. Files are copied verbatim from kepler-app/docs by scripts/sync-app.mjs. */
export const DOCS = [
  { slug: '', file: 'kepler-for-robotics-teams.md', title: 'Kepler for robotics teams', group: 'Start', seo: 'Kepler for robotics teams: robot policy evaluation, dataset quality and CI for physical AI', description: 'What Kepler reads (LeRobot, ROS 2 MCAP, HDF5, RLDS, Zarr), the models it tests (openpi pi0, GR00T, LeRobot checkpoints) and where it runs.' },
  { slug: 'datasets', file: 'datasets.md', title: 'Data formats and checks', group: 'Start', seo: 'LeRobot dataset viewer and checks: LeRobot v3, ROS 2 MCAP, HDF5, RLDS, Zarr', description: 'Open LeRobot v3 and v2.1 datasets, rosbag2 MCAP, HDF5, RLDS and Zarr as they are, and rank every episode worst first.' },
  { slug: 'your-eval', file: 'your-eval.md', title: 'Bring your own eval', group: 'Evaluate', seo: 'Bring your own robot eval: Isaac Lab, ManiSkill or any simulator into Kepler', description: 'Write one line per episode to kepler_rows.jsonl from any eval script and compare checkpoints with a paired 95% interval.' },
  { slug: 'ci-gate', file: 'ci-gate.md', title: 'CI gate', group: 'Evaluate', seo: 'Robot policy CI gate: fail a build only when a checkpoint is worse', description: 'kepler-gate compares a candidate checkpoint with the baseline on the same starts and fails CI only when the statistics say it is worse.' },
  { slug: 'claims', file: 'claims.md', title: 'What a signature proves', group: 'Evaluate', seo: 'Signed robot evaluation results: what a Kepler signature proves', description: 'What kepler-verify proves about a signed result, and what it does not.' },
  { slug: 'adapters', file: 'adapters.md', title: 'Writing an adapter', group: 'Extend', seo: 'Writing a Kepler adapter for a new robot dataset or model server', description: 'Add a dataset format or model server to Kepler.' },
  { slug: 'deployment-limits', file: 'deployment-limits.md', title: 'Deployment limits', group: 'Extend', seo: 'Kepler deployment limits: simulation only, no hardware commands', description: 'What Kepler does not do yet, stated plainly.' },
] as const

export type DocMeta = (typeof DOCS)[number]
export const docHref = (d: Pick<DocMeta, 'slug'>) => (d.slug ? `/docs/${d.slug}` : '/docs')
