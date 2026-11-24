import Link from 'next/link'

export const metadata = {
  title: 'Who Actually Pays: Kepler',
  description:
    'The engineer feels the pain and the QA lead signs the contract. Every tool in this category is built for the wrong person, and the pricing reflects it.',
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
        <h1 className="mt-3 max-w-content text-title font-normal text-ink">Who Actually Pays</h1>
      </div>

      <div className="mt-16 max-w-content space-y-6 text-lede text-ink">
        <p>
          There is an asymmetry at the centre of physical AI tooling, and almost every product in the
          category is built on the wrong side of it.
        </p>
        <p>
          The engineer who loses two weeks to a wrist offset never signs a purchase order. The person
          who signs has never watched an episode fail. So the engineer asks for a better viewer, and
          the person with the budget has no reason to buy one.
        </p>

        <h2 className="pt-6 text-heading font-semibold text-ink">
          The evidence that individuals do not pay
        </h2>

        <p>
          Ranch Hand, the most installed tool in the ROS 2 ecosystem, sits at 220,546 installs. It is
          MIT licensed, maintained by one person, and funded by GitHub Sponsors starting at five
          dollars a month.
        </p>
        <p>
          Rovium, a paid ROS IDE at $19.90 a year, has 174 downloads of its last release and no
          commit in eleven months.
        </p>
        <p>
          And across roughly 12,000 issues in twelve repositories surveyed for this research, the
          phrase &quot;happy to pay&quot; appears zero times.
        </p>
        <p>
          This is not a market that refuses to spend money. It is a market where the person with the
          pain is not the person with the budget.
        </p>

        <h2 className="pt-6 text-heading font-semibold text-ink">Where the money actually is</h2>

        <p>
          Foxglove has 250 customers and $58M raised. Its customer list includes Amazon, Anduril,
          NVIDIA, Dexterity and Shield AI. Shield AI did not merely buy it. It{' '}
          <strong>embedded Foxglove into its own HiveMind SDK</strong> and shipped a vendor&apos;s tool
          inside its own product to its own customers. Dexterity quantified the return at roughly 20%
          of development time and $150,000 annually.
        </p>
        <p>So the money exists. It simply is not in seats.</p>

        <h2 className="pt-6 text-heading font-semibold text-ink">
          The line that explains the whole market
        </h2>

        <p>Companies build the pipeline and buy the judge.</p>
        <p>
          Figure stated its side of that line explicitly: &quot;Vendors couldn&apos;t hit the
          throughput, diversity, or quality bar Helix requires, so we built the pipeline
          ourselves.&quot; That is correct and defensible. The data pipeline is proprietary; it is
          where their robots get better than the next company.
        </p>
        <p>
          But nobody at Figure argues that a cross vendor definition of &quot;this policy is
          better&quot; is Helix&apos;s competitive advantage. It is not. It is shared vocabulary, and
          shared vocabulary is cheaper to buy than to maintain.
        </p>
        <p>That distinction is the whole market:</p>
        <table className="w-full border-collapse text-left">
          <thead>
            <tr className="border-t border-hairline">
              <th className="py-3 pr-4 text-label font-semibold uppercase text-muted">
                The tool encodes proprietary advantage
              </th>
              <th className="py-3 text-label font-semibold uppercase text-muted">Build</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-t border-hairline">
              <td className="py-3 pr-4">The tool must cross vendors or frameworks neutrally</td>
              <td className="py-3 font-semibold">Buy</td>
            </tr>
            <tr className="border-t border-hairline">
              <td className="py-3 pr-4">The tool produces an artifact someone must audit</td>
              <td className="py-3 font-semibold">Buy</td>
            </tr>
            <tr className="border-t border-b border-hairline">
              <td className="py-3 pr-4">
                The tool is undifferentiated infrastructure such as editors, viewers, dashboards
              </td>
              <td className="py-3 font-semibold">Buy</td>
            </tr>
          </tbody>
        </table>
        <p>
          A judge with an interest is not a judge. That is why the referee seat is structurally
          available to a company that sells neither the simulator nor the policy.
        </p>

        <h2 className="pt-6 text-heading font-semibold text-ink">
          What a judge is worth, priced against reality
        </h2>

        <p>Two anchors matter, and neither of them is a competitor's list price.</p>
        <p>
          <strong>MATLAB</strong> is the tool robotics engineers&apos; employers have already been
          paying for, for twenty five years. A commercial seat starts at $1,050 a year. A realistic
          robotics toolbox set covering Simulink, Robotics System, ROS, Navigation, Control System,
          Computer Vision and Optimization is $19,450 of perpetual list. Call it $87 to $330 per seat
          per month, already budgeted, already approved, already renewed.
        </p>
        <p>
          <strong>dSPACE</strong>, the hardware in the loop standard, runs around $10,000 per seat.
        </p>
        <p>
          Those are the numbers this market tolerates for a tool that makes a physical system
          provable. Against them, a $20 a month product is not ambitious. It is a rounding error that
          signals the product does not matter.
        </p>

        <h2 className="pt-6 text-heading font-semibold text-ink">
          Price against the waste, not the seat
        </h2>

        <p>
          A robot learning engineer costs their employer $15,000 to $25,000 a month loaded. A wasted
          robot week, meaning the rig, the operator, the engineer and the slipped schedule, costs
          about the same.
        </p>
        <p>
          A 10,000 episode iteration cycle costs $15,000 to $60,000 in collection and compute.
          Seventeen percent of DROID&apos;s collected trajectories were failed takes; at $8 to $35 an
          episode, that is $14,000 to $60,000 of collection spent producing data that should have
          been discarded at capture.
        </p>
        <p>
          The tool that catches those before training pays for a team&apos;s annual seat cost on the
          first bad cycle. That is the argument, and it is arithmetic rather than a value narrative.
        </p>

        <h2 className="pt-6 text-heading font-semibold text-ink">The ceiling, stated honestly</h2>

        <p>
          The robotics industry employs roughly 22,000 robot software engineers. There are only about
          200 organisations with 20 or more of them.
        </p>
        <p>
          At $65,000 average contract value, that is a $13M business. At $250,000 across 40 defence
          and industrial accounts, it is a $10M business by 2030. Both are real companies. Neither is
          a unicorn.
        </p>
        <p>
          The way past that ceiling is not more seats. It is the fleet: pricing per enrolled robot
          rather than per engineer, because the robot population is the thing that grows while the
          engineers per robot figure falls. And the adjacent population of drones, autonomous
          vehicles, aerospace, surgical and agricultural engineers is 200,000 to 338,000, five to ten
          times the robot learning core. The product fits; the marketing has to say so.
        </p>

        <h2 className="pt-6 text-heading font-semibold text-ink">What changes the buyer</h2>

        <p>The moment evidence becomes a requirement rather than a convenience.</p>
        <p>
          Two clocks are running. The EU Machinery Regulation 2023/1230 comes into force on 20
          January 2027, and Annex I Part A points 5 and 6 say that safety components with self
          evolving machine learning behaviour that ensure safety functions{' '}
          <strong>cannot be self certified</strong>, and require a notified body. Separately, the FCC
          Covered List of 27 July 2026 already requires applicants to disclose &quot;entities
          responsible for IP ownership and software updates&quot; and &quot;country of origin for any
          onboard software and firmware,&quot; in a self certified PDF, with applications due 1
          January 2028.
        </p>
        <p>
          Both gates need a record of what the machine is and what the policy did. Neither has a
          format to point at.
        </p>

        <h2 className="pt-6 text-heading font-semibold text-ink">The missing process</h2>

        <p>
          Every disciplined physical industry is required to prove the exact state of the thing it
          shipped. Manufacturing calls it production part approval. Aerospace calls it AS9102 first
          article inspection. Pharma calls it the batch record. Automotive calls it hardware in the
          loop.
        </p>
        <p>
          Physical AI has none of this, and it produces the only artifact in engineering whose entire
          value depends on physical behaviour.
        </p>
        <p>
          That is the gap. Not that tools could be better. A missing requirement, in a vocabulary
          three industries already share.
        </p>

        <h2 className="pt-6 text-heading font-semibold text-ink">What this means for building</h2>

        <p>
          Build for the engineer and you get downloads. That is worth having, because the engineer is
          how a tool gets into a company, and a free local product is the cheapest distribution that
          exists.
        </p>
        <p>
          Build for the person who has to <strong>prove</strong> something and you get a contract, a
          renewal, and a line item that survives budget season.
        </p>
        <p>The IDE is how you get in. The record is why you stay.</p>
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
