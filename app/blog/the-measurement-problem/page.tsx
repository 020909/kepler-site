import Link from 'next/link'

export const metadata = {
  title: 'The Measurement Problem: Kepler',
  description:
    "A robot arm was off by 17.5 degrees at the wrist for two weeks and every tool in the toolchain reported success. Here is why, and why the field's numbers are anecdotes until it is fixed.",
}

export default function Post() {
  return (
    <div className="mx-auto w-full max-w-page px-6 pt-20 pb-24 sm:px-12 md:pt-24">
      <Link
        href="/blog"
        className="mb-8 inline-block text-nav font-medium text-muted transition-colors hover:text-ink"
      >
        ← Blog
      </Link>

      <div>
        <p className="text-label font-semibold uppercase text-muted">November 2026</p>
        <h1 className="mt-3 max-w-content text-title font-normal text-ink">
          The Measurement Problem
        </h1>
      </div>

      <div className="mt-16 max-w-content space-y-6 text-lede text-ink">
        <p>
          At PyCon 2026, Stefano Maestri described a bug that cost him two weeks. His robot
          wrist_flex joint was off by 17.5 degrees. Every episode he recorded during that period
          taught the robot a physically wrong world, quietly and consistently. He tried three model
          architectures. He wrote software for three weeks against a ten minute recalibration.
        </p>
        <p>
          The thing that found it was a small Python script. &quot;A 40-line Python script found in 3
          seconds what I couldn&apos;t find in 2 weeks.&quot;
        </p>
        <p>
          His talk also contains the line that ought to be pinned above every robot learning desk:
          &quot;Evaluation is where you cry.&quot;
        </p>

        <h2 className="pt-6 text-heading font-semibold text-ink">
          Why the script worked and the tools did not
        </h2>

        <p>
          The script compared two independently calibrated arms. The reference was a second physical
          object, not a column in the dataset.
        </p>
        <p>
          That detail is the whole problem.{' '}
          <strong>The information needed to catch the offset was not in the data.</strong> It could
          not have been, because nothing in the format records what the machine was supposed to be.
        </p>

        <h2 className="pt-6 text-heading font-semibold text-ink">What the format actually contains</h2>

        <p>
          LeRobot is the best documented robot data format in the field, and its authors have been
          thoughtful about almost everything. Here is the complete description of the machine that
          produced a dataset:
        </p>
        <pre className="overflow-x-auto border-l border-hairline pl-4 font-mono text-caption text-ink">
          {'robot_type: str | None = None'}
        </pre>
        <p>
          One nullable free text string. A value like so100_follower. No firmware version, no
          calibration values, no camera serials, no mount geometry, no scene, no lighting, no
          assembly state.
        </p>
        <p>
          The feature schema confirms the absence from the other direction. The columns a LeRobot
          dataset can carry describe the policy's experience: observations, actions, rewards,
          success flags, task strings. Every one of them is about what the policy saw and did. None
          is about the instrument.
        </p>
        <p>
          And calibration, the part that would actually have caught Maestri&apos;s offset, lives in a
          local cache directory. The is_calibrated docstring in motors_bus.py says it plainly:
          calibrations are matched by motor name, and{' '}
          <strong>the ids they hold are not compared.</strong> Swap two motors and the check passes.
        </p>
        <p>
          The artifact and the apparatus that made it are stored in two places, on two lifecycles,
          and the apparatus half is keyed by a string nobody verifies.
        </p>

        <h2 className="pt-6 text-heading font-semibold text-ink">
          Why this is invisible to every tool that exists
        </h2>

        <p>Here is the arithmetic that ought to end the argument.</p>
        <p>
          Take a healthy rig, 300 episodes. Mean error +0.00 cm, standard deviation 1.02. Count the
          episodes flagged as outliers by interquartile range: zero.
        </p>
        <p>
          Now take the same rig with a 3 cm calibration bias. Mean error +3.00 cm, standard deviation
          1.02. Outliers flagged: zero.
        </p>
        <p>
          Identical. Because a bias is not variance. It shifts every episode by the same amount, and
          outlier detection asks one question: is this episode unlike the others? With a rig bias,
          the answer is no. They are all perfectly alike.
        </p>
        <p>
          <strong>Consistency is not correctness.</strong> Ten separate people have built a LeRobot
          dataset quality tool in the last eighteen months, and every one of them asks the same
          question. That is why none of them catches this, and it is why the field has concluded the
          problem is software when it is instrumentation.
        </p>

        <h2 className="pt-6 text-heading font-semibold text-ink">The corpus says the same thing</h2>

        <p>
          This is not a theoretical problem. An audit of 189 datasets, published through LeRobot issues
          #4749 and #4784, found that{' '}
          <strong>70.6% of the public LeRobot corpus cannot tell a program what a channel means.</strong>{' '}
          Twenty five percent used semantic names, 40% used motor_N placeholders, 30.6% carried
          nothing at all.
        </p>
        <p>
          Worse, community_dataset_v3 mixes degrees and per operator normalised units with nothing in
          info.json distinguishing them. For wrist_roll, that is a{' '}
          <strong>+80% angle error in 234 of 243 datasets</strong>, with no error and no warning
          anywhere in the toolchain.
        </p>
        <p>
          The robot does not complain. The loss curve does not complain. The policy learns the wrong
          world and performs badly for reasons nobody can locate.
        </p>

        <h2 className="pt-6 text-heading font-semibold text-ink">
          The instrument can also lie about itself
        </h2>

        <p>
          One bug report deserves to be read twice. From ar4_ros_driver#53, filed 28 June 2025 and
          still open:
        </p>
        <blockquote className="border-l border-hairline pl-4 text-muted">
          &quot;After executing multiple action cycles, the robot gradually deviates from its
          original home position. Notably, the encoder readings report that the robot remains in its
          initial position, indicating a discrepancy between actual physical positioning and the
          perceived encoder state.&quot;
        </blockquote>
        <p>
          The robot&apos;s own self description disagrees with the robot. The data going into the
          dataset is internally consistent and externally wrong. Nothing in the artifact can
          adjudicate, because the only thing that could, a record of the rig&apos;s true state, was
          never made.
        </p>

        <h2 className="pt-6 text-heading font-semibold text-ink">
          It gets worse as models get better
        </h2>

        <p>This is the part that turns an inconvenience into a structural problem.</p>
        <p>
          To distinguish two policies you need a confidence interval narrower than the difference.
          At 95% confidence:
        </p>
        <table className="w-full border-collapse text-left">
          <thead>
            <tr className="border-t border-hairline">
              <th className="py-3 pr-4 text-label font-semibold uppercase text-muted">Rollouts</th>
              <th className="py-3 pr-4 text-label font-semibold uppercase text-muted">95% CI width</th>
              <th className="py-3 text-label font-semibold uppercase text-muted">
                What it can resolve
              </th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-t border-hairline">
              <td className="py-3 pr-4">30</td>
              <td className="py-3 pr-4">24.4 pp</td>
              <td className="py-3">Nothing anyone cares about</td>
            </tr>
            <tr className="border-t border-hairline">
              <td className="py-3 pr-4">70</td>
              <td className="py-3 pr-4">15.4 pp</td>
              <td className="py-3">90% vs 75%</td>
            </tr>
            <tr className="border-t border-hairline">
              <td className="py-3 pr-4">300</td>
              <td className="py-3 pr-4">7.1 pp</td>
              <td className="py-3">90% vs 83%</td>
            </tr>
            <tr className="border-t border-hairline">
              <td className="py-3 pr-4">3,000</td>
              <td className="py-3 pr-4">2.2 pp</td>
              <td className="py-3">90% vs 88%</td>
            </tr>
            <tr className="border-t border-b border-hairline">
              <td className="py-3 pr-4">5,000</td>
              <td className="py-3 pr-4">1.7 pp</td>
              <td className="py-3">90% vs 88.5%</td>
            </tr>
          </tbody>
        </table>
        <p>
          At the field&apos;s own measured rate of roughly 25 to 30 verdicts per hour, a 5,000
          rollout comparison is 170 plus hours of robot time for one question.
        </p>
        <p>
          <strong>
            The cost of knowing whether a model improved grows as the square of how good it already
            is.
          </strong>{' '}
          And more rollouts fix noise, not bias. Averaging a million trials of a biased instrument
          gives you a very precise wrong answer.
        </p>
        <p>
          DROID evaluates with 10 rollouts per cell. A 2026 paper on evaluation statistics states the norm flatly:
          &quot;evaluation constraints often limit evaluation to 10-60 trials; the statistical
          validity of such comparisons is often not reported.&quot; AutoEval&apos;s single
          comprehensive evaluation of OpenVLA took 2,500 rollouts and more than 100 hours of human
          labour.
        </p>

        <h2 className="pt-6 text-heading font-semibold text-ink">
          Every regulated physical industry solved this
        </h2>

        <p>
          Chip design: you cannot tape out without declaring a process corner. The fab's
          parameters are a file, and yield engineering is apparatus engineering.
        </p>
        <p>
          Automotive: hardware in the loop. dSPACE and its competitors exist because you must be
          able to run yesterday&apos;s test against today&apos;s software without the car.
        </p>
        <p>
          Aerospace: the difference between what was designed and what was actually built
          is a legally required distinction under configuration management. You cannot ship an aircraft without knowing the exact
          state of the thing you shipped.
        </p>
        <p>
          Every regulated physical industry is required to record the exact state of the machine as it was built. Physical AI
          derives its entire product from physical behaviour and records none of it.
        </p>

        <h2 className="pt-6 text-heading font-semibold text-ink">What is actually missing</h2>

        <p>
          Not metadata. <strong>Models.</strong>
        </p>
        <p>
          No robot data format stores what the system predicted would happen. That is why a bias is
          invisible: a bias is a persistent, structured deviation from a prediction, and there is no
          prediction in the record to violate.
        </p>
        <p>
          Answering that is harder than adding a field, because a system that stores expectations has
          to run a model, and a system that runs a model in the field has to be able to update it in
          the field. That is why the field has not done it, and why the field keeps rediscovering the
          symptoms.
        </p>

        <h2 className="pt-6 text-heading font-semibold text-ink">What fixing it looks like</h2>

        <p>Three things, in order.</p>
        <p>
          <strong>Record the apparatus at capture.</strong> Not a schema invented in a vacuum, but an
          extension to the formats that already won. One required block in info.json, one MCAP
          metadata key, one USD layer. A fifth format has negative value because nobody will
          implement it.
        </p>
        <p>
          <strong>Hash the evaluation episodes.</strong> Nobody has done this. The industry's
          held out set is currently a verbal claim with no artifact behind it. One hash turns a claim
          into something that can be falsified.
        </p>
        <p>
          <strong>Make the verdict arrive before the decision, not after.</strong> A report nobody
          opens is a cost. A verdict at the moment of commit is evidence, because it is scored by
          whether a human accepted it.
        </p>

        <h2 className="pt-6 text-heading font-semibold text-ink">The honest summary</h2>

        <p>
          Robot learning produces billions of correctly addressed bytes and zero record of the
          machine that produced them. That is not a missing feature. It is the reason a 17.5 degree
          offset costs two weeks, the reason ten people wrote the same checker and none of them won,
          and the reason the field&apos;s published numbers are measurements of unrecorded apparatus.
        </p>
        <p>A number produced on a machine nobody wrote down is a number, not a result.</p>
      </div>

      <div className="mt-16 max-w-content border-t border-hairline pt-8">
        <p className="text-lede text-muted">
          Kepler is the IDE for physical AI: one environment for the whole loop, with every result
          attached to the machine that produced it. Early access is opening to a small number of
          teams.{' '}
          <Link
            href="/"
            className="text-ink underline underline-offset-4 transition-colors hover:text-accent"
          >
            Join the waitlist
          </Link>
        </p>
      </div>
    </div>
  )
}
