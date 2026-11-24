import Link from 'next/link'

export const metadata = {
  title: 'What Cursor Actually Won On: Kepler',
  description:
    "Cursor did not win by forking VS Code. It won by owning the moment a human accepts the model's output, and robot learning has the same moment sitting unassisted.",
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
          What Cursor Actually Won On
        </h1>
      </div>

      <div className="mt-16 max-w-content space-y-6 text-lede text-ink">
        <p>
          The most repeated fact about Cursor is that it forked VS Code. It is also the most
          overrated fact in the story, and it leads people building developer tools to copy the
          wrong decision.
        </p>
        <p>
          Cursor launched in March 2023 as a CodeMirror application, not a fork. It migrated onto a
          VSCodium base on 6 April 2023, weeks after launch. The reason is specific and it is not
          that forks are good. Aman Sanger explained it in August 2023: Copilot needed Microsoft to
          change the VS Code source to enable ghost text that spans multiple lines, and &quot;there&apos;s this
          fundamental platform risk where you&apos;re competing with the incumbent that owns the
          platform you&apos;re building on.&quot;
        </p>
        <p>
          So the fork was not the insight. It was the price of admission to a belief: that model
          capability would outrun any extension API. An extension can render a suggestion. It
          cannot own the diff, the apply, the jump to next edit, or the rewrite across multiple files.
        </p>
        <p>
          That is the insight. <strong>Own the moment a human accepts the model's output.</strong>
        </p>

        <h2 className="pt-6 text-heading font-semibold text-ink">The accept gesture</h2>

        <p>
          Everything else in Cursor is downstream of that one position. The $20 seat sold to the
          individual who felt the pain. The one click VS Code import that made switching free. The
          employer arriving two years later, after 360,000 developers had already asked for it.
        </p>
        <p>
          And then the part almost nobody copies: <strong>the layer was not a moat.</strong> Cursor
          ran negative gross margins. Anthropic was both its supplier and its competitor. By January
          2026 the standalone IDE was being described as obsolete. Cursor survived by converting
          usage into its own models and eventually selling to a compute owner. The independent IDE
          company did not stay independent.
        </p>
        <p>
          So the durable lesson is not to fork your editor. It is to find the gesture, and to
          understand that owning it buys you a lead rather than a wall.
        </p>

        <h2 className="pt-6 text-heading font-semibold text-ink">
          What the equivalent gesture is in robot learning
        </h2>

        <p>
          It is not in an editor. The robot learning loop is record an episode, curate, train a
          policy, evaluate, deploy. The accept gestures are:
        </p>
        <ul className="list-disc space-y-3 pl-5">
          <li>
            <strong>&quot;This episode is good, keep it&quot;</strong>, or its inverse, drop it. This
            happens tens to hundreds of times per dataset.
          </li>
          <li>
            <strong>&quot;This policy is better, ship it&quot;</strong>, which happens roughly weekly,
            is gated on an evaluation that takes hours, and is frequently decided on vibes because
            the evaluation is not reproducible.
          </li>
        </ul>
        <p>
          Both are judgments about data and behaviour. Neither is code generation.
        </p>
        <p>
          And the first one already has a keystroke. The LeRobot recording loop binds the right arrow
          to keep and the left arrow to cancel the current episode and record it again. Look at what
          sits on the other side of that key: a frame rate cadence line. Nothing about the data. The
          operator decides from memory, roughly fifty times in a hundred minute session.
        </p>
        <p>
          A checker you open tells you forty episodes are suspicious and nobody reviews them. A
          verdict that arrives before the decision, scored by whether the human accepted it, is a
          different product. Same computation. Opposite position in the loop.
        </p>

        <h2 className="pt-6 text-heading font-semibold text-ink">Where the Cursor analogy breaks</h2>

        <p>Four places, and the third is the one that should worry anyone building here.</p>
        <p>
          <strong>The feedback loop is slow, physical and stochastic.</strong> Compile and test is
          milliseconds and deterministic. A robot evaluation is hours and noisy, and the same policy
          can behave differently on Tuesday. No interface makes a robot learn faster. The leverage
          per engineering hour is genuinely lower, which caps what anyone will pay for a better
          view. The product has to reduce time to a decision, not keystrokes.
        </p>
        <p>
          <strong>The artifact is not text.</strong> Code is diffable, mergeable and shaped like git. A
          policy is a checkpoint whose behaviour you can only characterise statistically. There is
          no git diff for &quot;the robot got better.&quot; That absence is the opportunity, but it
          also means the category is closer to a lab notebook and an evaluation harness than to an
          editor.
        </p>
        <p>
          <strong>The platform risk premise does not transfer.</strong> Microsoft owned the platform
          and shipped a competing product. Nothing equivalent exists in robotics. Hugging Face is
          not shipping an IDE, NVIDIA benefits from more people using Isaac, and ROS 2 is a neutral
          standard. So the justification for the most expensive decision in Cursor&apos;s history does not
          apply here. That is good news for build cost and bad news for defensibility, because the
          thing that made Cursor hard to attack was owning something nobody else could easily own.
        </p>
        <p>
          <strong>The founder is not necessarily the user.</strong> Cursor&apos;s founders were the
          customer and felt the product's wrongness dozens of times a day. That is where the
          design came from. In developer tools that rule matters, and it is not a rule you can
          outsource to a job description.
        </p>

        <h2 className="pt-6 text-heading font-semibold text-ink">
          The company that tried it and stopped
        </h2>

        <p>
          Kindly Robotics called itself &quot;The Cursor for Robots&quot; in its own YC announcement.
          It shipped nine releases of an Electron IDE across macOS, Windows and Linux: natural
          language to physics validated URDF, MuJoCo previews, ros2_control generation. Version 9.1.0
          landed 23 March 2026.
        </p>
        <p>
          By October 2026, both of its domains served a surgical instrument tray verification
          product. Its own deck says: &quot;Zero users. Zero design partners. Zero revenue.&quot; The
          monorepo is gone.
        </p>
        <p>
          One detail matters for anyone tempted to conclude the form was wrong. They shipped a VS
          Code extension too. It did nothing. Both forms, same result. Their failure is strong
          evidence about demand and near zero evidence about form.
        </p>

        <h2 className="pt-6 text-heading font-semibold text-ink">
          The structural mistake to avoid
        </h2>

        <p>
          Cursor expanded by <strong>audience over one primitive</strong>: more people using the same
          thing, each addition making the last one more valuable.
        </p>
        <p>
          You can also expand by <strong>file format</strong>: LeRobot, then MCAP, then Isaac logs,
          then fleet data. That is four half products, each with its own integration cost, none of
          which makes the others more valuable. It looks like a roadmap and behaves like a portfolio.
        </p>
        <p>
          The inversion is to build one primitive, the record of what was claimed on what machine
          with what result, and make every format an adapter that feeds it. Then reaching a new
          segment is adding a reader rather than building a product.
        </p>

        <h2 className="pt-6 text-heading font-semibold text-ink">The honest version</h2>

        <p>The IDE is how you get in. The record is why you stay.</p>
        <p>
          Cursor&apos;s editor is a surface. Its enterprise value is the organisation's codebase
          context and the conventions its teams argued about once and never want to argue again. The
          same split applies here, and it is worth being explicit about it early rather than
          discovering it in year three.
        </p>
        <p>
          An IDE that forgets is a viewer with a menu bar. An IDE that remembers what you rejected,
          on which machine, against which policy, is the thing that becomes expensive to leave.
        </p>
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
