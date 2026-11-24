import Link from 'next/link'

export const metadata = {
  title: 'Where Physical AI Actually Works: Kepler',
  description:
    "Physical AI works where the physics is low dimensional, the domain is narrow, and success is measured over millions of real trials. It fails everywhere else. That line explains almost every result in the field, and it is where the next five years get decided.",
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
          Where Physical AI Actually Works
        </h1>
      </div>

      <div className="mt-16 max-w-content space-y-6 text-lede text-ink">
        <p>
          Physical AI works where the physics is low dimensional, the domain is narrow, and
          success is measured over millions of real trials. It fails where the domain is open,
          the horizon is long, and success is measured over ten trials by the author of the
          paper.
        </p>

        <p>
          Three conditions on each side. Place any 2026 system on one side or the other before
          you read its results, and you will be right about it most of the time. This is a
          better predictor than parameter count, funding, or which lab made it.
        </p>

        <p>
          It also tells you where the next five years go, because the money and the attention
          are pointed almost entirely at the right hand side.
        </p>

        <h2 className="pt-6 text-heading font-semibold text-ink">The left side of the line, with numbers</h2>

        <p>
          MonoRace won the 2025 Abu Dhabi A2RL competition against every AI team and three human
          world champions. It flew a monocular rolling shutter camera and an IMU, no external
          motion capture, with a small network running at 500 Hz on the flight controller and
          issuing motor commands directly (arXiv:2601.15222, Science Robotics 2026). That is a
          solved problem in the only sense that matters: it beat the best humans on the same
          course, in public.
        </p>

        <p>
          Quadrotor dynamics are low dimensional and well modelled. A racing drone's world is a
          track. Narrow domain, cheap trials, physics you can write down. The transfer story
          from simulation is clean for the same reason, and it is the cleanest in the whole
          field.
        </p>

        <p>
          Zipline has flown 150 million autonomous commercial miles and made more than 2.5
          million deliveries since 2016, with no serious injury. The reason is not a better
          model. The reason is a fixed corridor, a fixed wing vehicle, and a parachute. The
          autonomy problem reduces to deconflicted airspace plus a drop.
        </p>

        <p>
          Waymo is the only domain with a defensible safety case at scale, and the numbers are
          large. 271.3 million rider only miles through June 2026 across five cities, against
          human benchmarks in the same geographies: 82 percent fewer injury causing crashes, 95
          percent fewer serious injury or worse, 93 percent fewer pedestrian injuries.
        </p>

        <p>
          And here is the number that has to be quoted in the same breath, from California's
          mandatory collision filings split by who was driving: 19.5 collisions per million
          driverless miles against 7.5 per million with a safety driver aboard. The driverless
          rate is worse. The readings are that the operating domains differ, that 5.6 million
          miles is a small sample for rare events, and that a company's own comparison uses a
          different matched baseline. Anyone quoting one of those numbers without the other is
          selling something.
        </p>

        <p>
          Both are real. That is what measurement at scale looks like: ambiguous, checkable, and
          argued over in public.
        </p>

        <h2 className="pt-6 text-heading font-semibold text-ink">The right side, with numbers</h2>

        <p>
          RoboColosseum ran 5,699 physical trials across 124 sites. Five vision language action
          policies and three frontier AI agents, on one Unitree G1. No policy completed any of
          the five tasks. Average partial progress ranged from 13.3 to 23.2 percent
          (arXiv:2611.02497).
        </p>

        <p>
          The same paper measured how well policy rankings agree across embodiment specific task
          suites and got a Kendall's W of 0.24, where zero is no agreement and one is perfect.
          The leaderboard ordering you see in a paper is, at that level of agreement, mostly
          information about which suite the author chose.
        </p>

        <p>
          RT 2, the model that made the category, went from 91 percent on seen tasks to 35
          percent on unseen environments. On five chained CALVIN tasks, success falls from 87.3
          percent to 27.5 percent even holding the backbone fixed.
        </p>

        <p>
          The single most damning comparison in the literature: on six instructions about the
          robot's own body, GR00T N1.7 succeeded 5 times out of 30. Ψ0 succeeded zero times out
          of 30. A purpose built policy succeeded 30 out of 30 (arXiv:2610.12435). A generalist
          checkpoint at 16.7 percent against a specialist at 100 percent, on the least semantic
          task imaginable, moving your own base.
        </p>

        <h2 className="pt-6 text-heading font-semibold text-ink">Humanoids: locomotion is real, manipulation is not</h2>

        <p>
          Humanoid locomotion genuinely works and it transfers, because it is dynamics rather
          than semantics. Human motion retargeting plus reinforcement learning, proprioception
          only, no exteroception: OmniRetarget won the ICRA 2026 Best Conference Paper for
          exactly this pipeline, generating over nine hours of interaction preserving
          trajectories and training policies with five shared rewards and four domain
          randomisation terms (arXiv:2509.26633). Parkour, carrying, scene interaction. That is
          a real result.
        </p>

        <p>
          Manipulation is not there. The zero out of five above is on a humanoid. Cross
          workspace stacking remains an open problem in the field's own benchmarks. Force rich
          furniture tasks already cap out around 55 to 60 percent in simulation.
        </p>

        <p>
          The best current result on open world humanoid manipulation is a vendor claim:
          Figure's Helix 2.5, 56 percent zero shot success across 30 unseen homes on three whole
          body behaviours, with pretraining alone moving that number from 9 to 56 percent. That
          is the state of the art. It is 56 percent, in homes in one metro area, on three tasks,
          self reported, with no independent replication.
        </p>

        <p>
          Deployment honesty is worth one paragraph. 1X sells the NEO with an Expert Mode in
          which a company employee drives the robot in VR for anything it has not learned. A New
          Yorker reporter watched a teleoperator dictate every move during a demo. That is not a
          failure of the robot. It is an accurate statement about where the autonomy is.
        </p>

        <h2 className="pt-6 text-heading font-semibold text-ink">World models are a data efficiency technology, not a fidelity technology</h2>

        <p>
          The cleanest negative result in the field is WorldOracle. Take an action conditioned
          world model, give it the same initial frame and the same action sequence, and score
          its predicted future against the real execution of those exact actions. Across seven
          models, including Cosmos 3, DreamDojo, IRASim and GE Sim 2.0: arm motion is predicted
          reasonably, object positions often deviate from reality, and coherence decays over
          full sequences (arXiv:2610.18826). In one showcased case the grasp missed and the
          model hallucinated a successful pick.
        </p>

        <p>
          Google's own model card for Genie 4 concedes drift and object permanence loss over
          longer sessions. The benchmark census finds the field grading itself open loop more
          often than closed loop.
        </p>

        <p>
          Where they do work is pretraining. Predictive pretraining beating from scratch is the
          one claim with consistent support across groups. And simulation is a better evaluator
          than it is a trainer, in one narrow setting: Genie Sim Benchmark reports a 0.9686
          score correlation between simulated and real across 22 paired task pairs with π0.5
          (arXiv:2611.15020). Strong, narrow, and a different claim than the one people keep
          making.
        </p>

        <p>
          The distinction the field keeps collapsing: everything that needs fidelity, which is
          policy evaluation, safety validation and closed loop training, is exactly what the
          evidence does not support. Everything that needs cheap prediction to bootstrap
          learning is what it does support.
        </p>

        <h2 className="pt-6 text-heading font-semibold text-ink">Sim to real, and the retreat nobody announced</h2>

        <p>
          The most quotable sim to real number in manipulation: a Gaussian splatting renderer
          replacing meshes trains RGB policies in simulation and deploys them zero shot at 86.25
          percent against 97.5 percent for policies trained on real data. An 11.25 point gap
          (arXiv:2409.10161). Close, and not close enough.
        </p>

        <p>
          Now the structural fact that matters more than any single gap. Every current frontier
          manipulation model is post trained on real robot data. π0.5, GR00T N1.7, ScaleVLA,
          Helix. None is deployed zero shot from simulation.
        </p>

        <p>
          The field moved from "simulation is enough" to "simulation is a prior" without an
          announcement. That retreat happened across about three years and produced no blog
          post, no position paper, and no argument. It just became true, and the papers quietly
          kept using the old framing in the abstract while post training on real data in the
          method section. If you want to know what the field actually believes, read what it
          does at the end of the training recipe, not what it claims in the introduction.
        </p>

        <p>
          π0.5's own ablation is the receipt. Remove cross embodiment robot data and out of
          distribution success drops to 49 percent. Remove multi environment data as well and it
          drops to 31.
        </p>

        <h2 className="pt-6 text-heading font-semibold text-ink">There is no Chinchilla for robots</h2>

        <p>
          Open X Embodiment is the largest pooled corpus: over a million trajectories, 22
          robots, 21 institutions, 527 skills, 160,266 tasks. DROID is the largest single
          embodiment effort: 76,000 trajectories, 350 hours, 564 scenes, 84 tasks, 50 collectors
          over 12 months.
        </p>

        <p>
          Language pretraining runs on 10¹² to 10¹³ tokens. The entire public robot manipulation
          corpus is on the order of 10³ hours. Five to six orders of magnitude, and the gap is
          not closing at language model rates, because each hour needs a human at a teleop rig
          or a resettable bench while a GPU cluster scales by purchase. That asymmetry, linear
          human cost against geometric compute gain, is the structural reason robot learning has
          not followed the LLM curve.
        </p>

        <p>
          The scaling laws that do exist are not the ones people expect. Data diversity follows
          a power law in the number of distinct environments and objects, and past a threshold,
          additional demonstrations on the same object have almost no effect (arXiv:2410.18647,
          40,000 demonstrations and 15,000 real rollouts).
        </p>

        <p>
          Precision is worse than that. To hold a fixed success rate, the number of
          demonstrations needed grows super exponentially as the target precision approaches a
          system dependent limit: <code className="font-mono">log N ∝ 1/(P − c)</code>
          (arXiv:2607.23108, ICRA 2026). And <code className="font-mono">c</code> is not a
          property of the task. It is a property of the whole agent stack. Add a wrist camera
          and <code className="font-mono">c</code> drops.
        </p>

        <p>
          That result is the most useful thing published this year and almost nobody quotes it.
          It says the lever is instrumentation, not dataset size. Assembly grade manipulation is
          not a data problem you can brute force, and improvements to sensing move the asymptote
          rather than the point on the curve.
        </p>

        <p>
          Which is the same conclusion the measurement problem reaches from the other direction,
          and it is the reason we do not believe the next five years are a data volume story.
        </p>

        <h2 className="pt-6 text-heading font-semibold text-ink">The thing that could break all of this</h2>

        <p>
          Frontier multimodal language models are becoming robot controllers directly, and the
          slope is steep.
        </p>

        <p>
          RoboDojo put nine models at multiple reasoning effort settings on six physical
          manipulation tasks. Current frontier models can drive a real arm but are not precise
          or efficient enough to complete the tasks within a practical action budget. The
          measured improvement rate from July to October 2026 implies a 53.9 day performance
          doubling time, a 4.4 times execution rate gain and a 6.2 times cost reduction
          (arXiv:2610.25287).
        </p>

        <p>
          If that slope holds for two more quarters, the specialised vision language action
          stack is in serious trouble, because it will be competing against general models with
          vastly more pretraining data and vastly more capital. That is the open question we are
          least sure about, and anyone building tooling in this space should be honest that they
          are betting on one side of it.
        </p>

        <h2 className="pt-6 text-heading font-semibold text-ink">Five to ten years, specifically</h2>

        <p>
          Six predictions, written down so they can be scored.
        </p>

        <p>
          <strong>Autonomous vehicles reach general availability this decade, city by city, and
          they win on regulation rather than capability.</strong> The statistical case is nearly
          built. The political case is not, and that is the binding constraint. California
          retiring disengagement reporting in April 2026 was the right call, because every
          operator wrote its own definition of a handoff and counted its own events. The
          replacement framework is the thing to watch.
        </p>

        <p>
          <strong>Humanoid manipulation in unstructured homes does not land before
          2031.</strong> The profile is wrong on all three conditions: open domain, long
          horizon, ten trial evaluation. Helix 2.5 at 56 percent is the best in the world and it
          is a vendor number on three tasks.
        </p>

        <p>
          <strong>Structured industrial manipulation does land, and it is where the first
          serious revenue comes from.</strong> Machine tending, totes, piece picking,
          palletising. Narrow, low dimensional, high trial count. That is the left side of the
          line wearing a hard hat, and it will be unglamorous and profitable.
        </p>

        <p>
          <strong>Swarm autonomy stays at three to ten aircraft.</strong> The academic state is
          1,000 agent guidance at 99.95 percent success, in simulation, with 5 percent informed
          agents. Fielded systems are single digit counts on pre deconflicted tasks. Drone light
          shows fly thousands of aircraft on centrally uploaded trajectories with RTK GPS. That
          is choreography, not autonomy, and the gap between the two is the honest headline.
        </p>

        <p>
          <strong>Energy caps the humanoid business model before dexterity does.</strong>
          Current machines ship two to four hours of runtime, typically under two kilowatt
          hours. Tesla Optimus is 2.3 kWh and roughly an hour and a half. Solid state does not
          reach mass production before the late 2020s. A full shift is not a battery problem you
          can engineer around at 250 to 300 watt hours per kilogram.
        </p>

        <p>
          <strong>Evaluation becomes an industry rather than a paragraph in a paper.</strong> It
          is the only bottleneck on this list that gets worse as capability improves, and it is
          the one nobody is funded to solve.
        </p>

        <h2 className="pt-6 text-heading font-semibold text-ink">What to ask instead of watching demos</h2>

        <p>
          Three questions, in order. How low dimensional is the physics? How narrow is the
          domain? How many real trials support the number?
        </p>

        <p>
          A demo answers none of them. A paper often answers only the third, and badly. A ten
          trial success rate has a 95 percent confidence interval roughly fifty percentage
          points wide, and a 930 rollout study found that held out action error correlates with
          real success within a policy but inverts across policies, with the lowest error policy
          succeeding in 3 of 110 rollouts (arXiv:2611.00283).
        </p>

        <p>
          The field is not short of capability. It is short of instruments that can tell which
          capabilities are real, and that shortage is what the next five years are actually
          about.
        </p>
      </div>

      <div className="mt-16 max-w-content border-t border-hairline pt-8">
        <p className="text-lede text-muted">
          Kepler is the IDE for physical AI. Join the waitlist at{' '}
          <Link
            href="/"
            className="text-ink underline underline-offset-4 transition-colors hover:text-accent"
          >
            kyroslabs.tech
          </Link>
          .
        </p>
      </div>
    </div>
  )
}
