// Logos: Simple Icons (CC0, brand colours) and the projects' own files
// (MuJoCo, ManiSkill, Zarr, HDF Group), see public/media/CREDITS.md. Names = what Kepler reads or talks to,
// per kepler-app/docs/kepler-for-robotics-teams.md.

export type StackItem = { name: string; logo?: string; wordmark?: boolean; glyph?: string }

export const READS: StackItem[] = [
  { name: 'LeRobot', logo: 'huggingface.svg' },
  { name: 'ROS 2', logo: 'ros.svg' },
  { name: 'MuJoCo', logo: 'mujoco.svg', wordmark: true },
  { name: 'ManiSkill', logo: 'maniskill.svg', wordmark: true },
  { name: 'Isaac Lab-Arena', logo: 'nvidia.svg' },
  { name: 'GR00T', logo: 'nvidia.svg' },
  { name: 'openpi', glyph: 'π' },
  { name: 'HDF5', logo: 'hdf5.png' },
  { name: 'RLDS', logo: 'tensorflow.svg' },
  { name: 'Zarr', logo: 'zarr.svg', wordmark: true },
]

/** Integrations grid: services and tools Kepler connects to (docs/kepler-for-robotics-teams.md, CHANGELOG.md). */
export const INTEGRATIONS: (StackItem & { role: string })[] = [
  { name: 'Hugging Face', logo: 'huggingface.svg', role: 'Hub models pinned to a commit' },
  { name: 'Kaggle', logo: 'kaggle.svg', role: 'Free T4 runs on your quota' },
  { name: 'Weights & Biases', logo: 'weightsandbiases.svg', role: 'Loss beside each checkpoint' },
  { name: 'TensorBoard', logo: 'tensorflow.svg', role: 'Loss beside each checkpoint' },
  { name: 'GitHub', logo: 'github.svg', role: 'CI gate on pull requests' },
  { name: 'Claude Code', logo: 'claude.svg', role: 'MCP server' },
  { name: 'Cursor', logo: 'cursor.svg', role: 'MCP server' },
  { name: 'Ollama', logo: 'ollama.svg', role: 'Models on this Mac' },
  { name: 'LM Studio', logo: 'lmstudio.svg', role: 'Models on this Mac' },
  { name: 'NVIDIA', logo: 'nvidia.svg', role: 'GR00T, Isaac Lab-Arena' },
  { name: 'ROS 2', logo: 'ros.svg', role: 'MCAP recordings' },
  { name: 'MuJoCo', logo: 'mujoco.svg', wordmark: true, role: 'Simulation' },
]

/** Settings › Models (kepler-app src/shared/agent.ts, src/renderer/src/components/ModelRow.tsx). */
export const LOCAL_MODELS: StackItem[] = [
  { name: 'Ollama', logo: 'ollama.svg' },
  { name: 'LM Studio', logo: 'lmstudio.svg' },
]
export const CLOUD_PROVIDERS: StackItem[] = [
  { name: 'Anthropic', logo: 'anthropic.svg' },
  { name: 'OpenAI-compatible', glyph: '{ }' },
  { name: 'OpenRouter', logo: 'openrouter.svg' },
  { name: 'Google Gemini', logo: 'googlegemini.svg' },
  { name: 'NVIDIA NIM', logo: 'nvidia.svg' },
]

/** The four lanes (kepler-app src/main/operation/roles.ts, src/shared/operation.ts). */
export const LANES = [
  { name: 'Data curator', reads: 'Take table, ledger, dataset metadata', rule: 'Answers with counts and episode numbers' },
  { name: 'Simulation auditor', reads: 'Audit checks, rollout against recording', rule: 'Names the physical cause' },
  { name: 'Evaluation judge', reads: 'Run sheet, model-test reports, attempts', rule: 'May not start GPU tests' },
  { name: 'Patch architect', reads: 'Your code', rule: 'Proposes one edit. A person accepts it' },
]
