import type { Metadata } from 'next'
import { PostLayout } from '@/components/research/PostLayout'
import { getPost } from '@/content/posts'

const post = getPost('a-dead-sensor-in-high-quality-folding')!

export const metadata: Metadata = {
  title: post.title,
  description: post.excerpt,
  alternates: { canonical: '/research/a-dead-sensor-in-high-quality-folding' },
  openGraph: { type: 'article', publishedTime: post.published },
}

const REPRO = `# pip install huggingface_hub pandas pyarrow
import glob, numpy as np, pandas as pd
from huggingface_hub import snapshot_download
root = snapshot_download("lerobot/high_quality_folding", repo_type="dataset", allow_patterns=["data/*", "meta/*"])
df = pd.concat(pd.read_parquet(f, columns=["episode_index", "observation.state", "action"])
               for f in sorted(glob.glob(f"{root}/data/**/*.parquet", recursive=True)))
state, action = np.stack(df["observation.state"]), np.stack(df["action"])
j = 13  # left_joint_6.pos
dead = (state[:, j] == 0.0) & (np.abs(action[:, j]) > 5)
print(dead.sum(), "frames,", df.loc[dead, "episode_index"].nunique(), "episodes")
# 45340 frames, 48 episodes`

const AFFECTED =
  '669 to 678, 883 to 911, 972, 985, 986 (left_joint_6, at least one second each); 662 and 663 (right_joint_6, the whole episode)'

export default function Post() {
  return (
    <PostLayout post={post}>
      <p>
        We ran Kepler&apos;s data quality check over seven of the most downloaded LeRobot datasets
        on the Hugging Face Hub. Most came back clean. One did not, and it is the one named{' '}
        <strong>high_quality_folding</strong>.
      </p>
      <p>
        In 42 of its 1,200 episodes, the sensor on the left arm&apos;s sixth joint reports exactly{' '}
        <code>0.000</code> while the command for that same joint sits around minus 45 degrees. Where the
        sensor works, the median gap between command and measurement on this joint is half a
        degree. Across the dataset that is <strong>45,340 frames, about 25 minutes of robot time,
        where the recorded state is not what the robot did.</strong>
      </p>

      <figure>
        <img
          src="/media/research/dead-sensor/commanded-vs-measured.png"
          alt="Two plots of left_joint_6. Episode 882: measured position follows the command. Episode 900: the command moves between minus 8 and minus 46 degrees while the measured position stays flat at 0."
          width={2560}
          height={1044}
        />
      </figure>

      <h2>It is one recording session, not noise</h2>
      <p>
        The dropout is not scattered. It sits in two runs of consecutive episodes, 669 to 678 and
        883 to 911, and almost nowhere else. That is the signature of hardware on a particular day:
        a loose connector or a motor bus that stopped answering for that joint, with the driver
        filling the gap with zero instead of failing loudly. The right arm has the same fault on the
        same joint for all of episodes 662 and 663.
      </p>
      <figure>
        <img
          src="/media/research/dead-sensor/dropout-by-episode.png"
          alt="Bar chart of seconds of dropout per episode across 1,200 episodes, with two tight clusters near episodes 670 and 900."
          width={2560}
          height={680}
        />
      </figure>

      <h2>Why it matters</h2>
      <p>
        A policy trained on this sees a joint whose reading never changes while the command moves
        it. In those episodes the state input carries a wrong value for one of the joints that
        orients the gripper, and nothing in the file marks it as wrong. Any normalisation computed over the
        dataset is pulled toward zero for that joint too. None of this throws an error. Training
        runs, the loss goes down, and the cost shows up later as a policy that is a little worse at
        exactly the wrist motions folding depends on.
      </p>
      <p>
        This is not a criticism of the people who recorded it. Collecting 1,200 bimanual folding
        demonstrations is hard, and publishing them openly is generous. Sensors drop out on every
        robot. The problem is that nothing in the usual pipeline looks for it.
      </p>

      <h2>Check it yourself</h2>
      <p>This downloads only the parquet files (about 200 MB, no video) and counts the frames:</p>
      <pre>{REPRO}</pre>
      <p>Affected episodes: {AFFECTED}. Masking or dropping them is a one line filter.</p>

      <h2>The other six datasets</h2>
      <p>
        For balance, here is what the same check found on the rest. Scores are 0 to 100 per
        episode, 100 is clean, and no episode in any of these datasets scored below 50.
      </p>
      <ul>
        <li>
          <strong>lerobot/svla_so101_pickplace</strong> (50 episodes, the SmolVLA tutorial set): about
          18% of all frames are the arm standing still at the start or end of a take. Worth trimming
          before fine tuning.
        </li>
        <li>
          <strong>lerobot/libero</strong> (1,693 episodes): the operator&apos;s spacemouse hits its limit
          on one axis in about a fifth of episodes. Known, minor.
        </li>
        <li>
          <strong>lerobot/pusht</strong>, <strong>aloha_sim_insertion_human</strong>,{' '}
          <strong>aloha_sim_transfer_cube_human</strong>, <strong>xarm_lift_medium</strong>: a handful
          of jerky or clipped episodes each, nothing structural.
        </li>
      </ul>

      <h2>How this was found</h2>
      <p>
        Kepler scores every episode from the dataset&apos;s own parquet: idle time, smoothness,
        frozen joints, dropped frames, clipped actions and aborted takes. It runs on a laptop CPU,
        needs no model and no video, and took 47 seconds on this dataset. It flagged 23 episodes
        here where a joint never moved while the others did; reading the raw values behind those
        flags is what turned up the zeros and the two sessions.
      </p>
      <p>
        Kepler is free during the beta for macOS and Linux. If you point it at your own dataset and
        it finds something, or misses something it should have caught, we would like to hear about
        it.
      </p>
    </PostLayout>
  )
}
