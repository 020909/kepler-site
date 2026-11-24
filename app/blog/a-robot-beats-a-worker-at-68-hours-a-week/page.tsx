import Link from 'next/link'

export const metadata = {
  title: 'A Robot Beats a Worker at 68 Hours a Week: Kepler',
  description:
    "Physical AI is not a labour cost shock. It is a capital deepening cycle, and the number that decides which industries convert is the hours per week a machine has to run to undercut a loaded wage. That single ratio explains the deployment record better than any capability claim.",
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
          A Robot Beats a Worker at 68 Hours a Week
        </h1>
      </div>

      <div className="mt-16 max-w-content space-y-6 text-lede text-ink">
        <p>
          A leased humanoid from Agility Robotics costs about $102,000 a year. That is $51 an
          hour if you run it one shift. It is $17 an hour if you run it two ten hour shifts six
          days a week. And by the arithmetic in Agility's own merger filing, which is the only
          humanoid cost model produced under securities law liability, it beats a $30.50 an hour
          loaded worker at roughly 64 hours a week, or 68 once deployment is amortised.
        </p>

        <p>
          That number explains more of the world than any capability claim does.
        </p>

        <p>
          It explains why GXO has run 45 humanoid pilots and has zero in production, and why its
          chief executive said on the August 2026 earnings call that the company has not
          achieved return on investment on humanoids and that production is probably two years
          away. It explains why Figure's flagship BMW deployment is roughly one to forty robots
          in a plant that builds 30,000 cars a year, on ten hour weekday shifts. And it explains
          why the technology actually eating labour is the one that never gets a keynote:
          conventional industrial robots, bolted to a floor, running three shifts in an
          automotive body shop, crossed five million units in operation in 2025 with 603,307
          installed in a single year.
        </p>

        <p>
          Physical AI is not going to arrive as a labour cost shock. It is going to arrive as a
          capital deepening cycle, and the variable that decides everything is not how smart the
          robot is but how many hours a year its owner can keep it busy.
        </p>

        <h2 className="pt-6 text-heading font-semibold text-ink">The asymmetry nobody puts in the deck</h2>

        <p>
          A worker costs about the same per hour whether you employ them for one shift or three.
          A robot's cost per hour is its annual capital charge divided by the hours it actually
          runs. The same machine is a bargain at 6,000 hours a year and a disaster at 2,000.
        </p>

        <p>
          A full time worker is about 2,080 paid hours a year, of which maybe 1,700 to 1,900 are
          productive. A facility can run 8,760. That is the whole of it:
        </p>

        <p>
          Cost per productive hour is the annual capital charge plus maintenance plus energy,
          divided by the hours the machine runs per year, divided again by its throughput
          relative to a worker.
        </p>

        <p>
          Every published estimate that disagrees wildly with every other one is a different
          choice of the two numbers in the denominator.
        </p>

        <p>
          Roland Berger's widely quoted $2 an hour excludes the machine entirely. It covers
          energy, software and maintenance, projected at scale. JPMorgan's $10 to $12 an hour
          assumes decent utilisation and near parity throughput. Agility's filing implies $51 an
          hour on one shift and $17 on three, against a comparator worker at $30.50 loaded.
          Those three numbers span a factor of twenty five, and they are all defensible, and the
          spread is the finding. Anyone quoting one of them without the assumptions underneath
          is quoting a marketing department.
        </p>

        <h2 className="pt-6 text-heading font-semibold text-ink">Who gets served at each price</h2>

        <p>
          Read the following as a schedule of who gets served, not a forecast. One to one
          throughput, $102,000 annual lease at today's terms, and then what happens as the price
          falls.
        </p>

        <table className="w-full border-collapse text-left">
          <thead>
            <tr className="border-t border-hairline">
              <th className="py-3 pr-4 text-label font-semibold uppercase text-muted">Annual robot cost</th>
              <th className="py-3 pr-4 text-label font-semibold uppercase text-muted">Breaks even at $26/hr</th>
              <th className="py-3 pr-4 text-label font-semibold uppercase text-muted">at $40/hr</th>
              <th className="py-3 pr-4 text-label font-semibold uppercase text-muted">at $63/hr</th>
              <th className="py-3 pr-4 text-label font-semibold uppercase text-muted">Who that opens up</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-t border-hairline">
              <td className="py-3 pr-4">$102,000 (today)</td>
              <td className="py-3 pr-4">75 hrs/wk</td>
              <td className="py-3 pr-4">49</td>
              <td className="py-3 pr-4">31</td>
              <td className="py-3">24/7 warehouses, body shops</td>
            </tr>
            <tr className="border-t border-hairline">
              <td className="py-3 pr-4">$60,000</td>
              <td className="py-3 pr-4">44</td>
              <td className="py-3 pr-4">29</td>
              <td className="py-3 pr-4">19</td>
              <td className="py-3">Two shift logistics, most manufacturing</td>
            </tr>
            <tr className="border-t border-hairline">
              <td className="py-3 pr-4">$40,000</td>
              <td className="py-3 pr-4">30</td>
              <td className="py-3 pr-4">19</td>
              <td className="py-3 pr-4">13</td>
              <td className="py-3">Single shift warehouse, light manufacturing</td>
            </tr>
            <tr className="border-t border-b border-hairline">
              <td className="py-3 pr-4">$25,000</td>
              <td className="py-3 pr-4">18</td>
              <td className="py-3 pr-4">12</td>
              <td className="py-3 pr-4">8</td>
              <td className="py-3">Almost all structured industrial work</td>
            </tr>
          </tbody>
        </table>

        <p>
          At $102,000, only facilities that already run continuously can justify the machine,
          which is exactly what the deployment record shows. At $40,000 the single shift
          warehouse converts, and that is the number to watch, because it is roughly where a
          $30,000 bill of materials plus service margin lands. At $25,000 the machine costs less
          than a car and the constraint stops being arithmetic and becomes floors, doors and
          insurance.
        </p>

        <p>
          What does not change at any price on that ladder is the bottom of the wage
          distribution. A home care aide at $23 an hour loaded needs the robot at about $18,000
          a year running full time before the arithmetic works. Full time is precisely what a
          home care client cannot offer. Price cannot fix a utilisation problem.
        </p>

        <h2 className="pt-6 text-heading font-semibold text-ink">The inversion that kills the labour cost story</h2>

        <p>
          Here is the fact that the commentary misses, and it is the reason "robots will take
          the jobs" does not work as a prediction.
        </p>

        <p>
          The physical share of a job's hours is inversely correlated with its wage. The
          occupations with the largest headcounts are the cheapest. Home health and personal
          care aides are the fourth largest occupation in the United States at 4.31 million
          workers, and they cost about $23 an hour fully loaded, and perhaps 10 to 20 percent of
          their hours are physically manipulable. Registered nurses cost $63 an hour loaded and
          spend maybe a fifth of a shift on tasks a machine could touch.
        </p>

        <p>
          The wages that justify the capital are not attached to the work the capital can do.
          The intersection of physical work and a wage high enough to pay back a machine is much
          narrower than the employment statistics suggest.
        </p>

        <p>
          Which means every "X percent of jobs at risk" number is answering the wrong question.
          There are three questions and they get conflated constantly.
        </p>

        <p>
          <strong>Exposed</strong> is technical: could a machine in principle do this task. Frey
          and Osborne say 47 percent of US employment, the OECD says about 28 percent of jobs
          sit in high automation risk occupations, and both are the least informative and most
          quoted numbers in the field.
        </p>

        <p>
          <strong>Viable</strong> is economic: does the cost per productive hour beat the loaded
          wage at the utilisation this facility can actually offer, after integration and
          supervision. Much narrower.
        </p>

        <p>
          <strong>Permitted</strong> is social and legal: is anyone allowed to let the machine
          do it. Licensure, liability, union agreements, building codes, insurance underwriting,
          and in care the simple fact that the work is relational.
        </p>

        <p>
          Construction is the clean illustration. It is exposed, and at roughly $39 an hour for
          production workers it is economically viable, and it is still not automated, because
          every site is a one off, the contractor is a small firm with a thin balance sheet, and
          the liability sits with whoever touched the wall.
        </p>

        <h2 className="pt-6 text-heading font-semibold text-ink">The price curves stopped cooperating</h2>

        <p>
          The industrial robot is the most successful automation product in history and its cost
          curve is not what the stories imply. Dividing the IFR's annual market value by its
          annual installations gives an average selling price: $44,500 in 2016, about $30,600 in
          2022, $30,830 in 2025.
        </p>

        <p>
          Nominal down 31 percent over nine years, and with US consumer prices up roughly a
          third over the same period, the real price roughly halved. That is a real curve, over
          a decade, not per year.
        </p>

        <p>
          And it has flattened. The 2025 average is higher than the 2024 average, because the
          mix shifted toward larger machines. Anyone drawing an exponential through industrial
          robot prices is drawing a line the data stopped supporting four years ago.
        </p>

        <p>
          Humanoid bills of materials span $30,000 to $150,000, which is not noise. It is four
          different questions: what a Chinese supply chain charges for a mid spec biped at
          volume, what a Western integrator charges for a pilot build, what a bank models for a
          2031 product that does not exist, and what a teardown of today's machine actually adds
          up to.
        </p>

        <p>
          The two figures produced under disclosure obligation both say the same thing about
          composition. Semiconductors are 10 to 20 percent of the bill. Joints and hands are
          over 50. The actuator is the cost, not the intelligence.
        </p>

        <p>
          Batteries are already a rounding error. Packs averaged $108 per kilowatt hour in 2025,
          so a humanoid carrying one to two kilowatt hours spends $100 to $250 on cells, against
          an actuator set costing $16,000 to $40,000 at low volume. And because inference cost
          per robot hour is trivial and falling, the marginal cost of running a robot an extra
          hour is dominated by maintenance and supervision rather than electrons or tokens.
        </p>

        <p>
          Which reinforces the utilisation story rather than undermining it. The marginal hour
          is nearly free. The fixed annual charge is everything.
        </p>

        <h2 className="pt-6 text-heading font-semibold text-ink">What the shipment numbers hide</h2>

        <p>
          About 20,000 humanoids shipped worldwide in the first half of 2026. The distribution
          matters more than the total. In the first nine months of 2025, 73.6 percent of
          Unitree's humanoid revenue came from research and education, 17.4 percent from
          consumer and commercial, and 9.0 percent from industrial use. Of that industrial
          slice, about half was robots giving tours.
        </p>

        <p>
          That is a real business. It is a good business. It is not a labour market, and the gap
          between the two is the entire distance this industry has left to travel.
        </p>

        <h2 className="pt-6 text-heading font-semibold text-ink">What happened last time, four curves</h2>

        <p>
          <strong>Containerisation</strong> is the closest thing to a controlled experiment in
          total occupational destruction. New York longshore hours fell 75 percent between 1963
          and 1976. Cargo moved per hour per worker rose from 1.5 tons to 37.5. UK dock
          employment fell 72 percent between 1961 and 2001 and the occupation of dockworker fell
          by more than 90 percent. It was fast because the technology was trivially replicable
          (a box and a crane), it needed no per site engineering, and the capital was largely
          public.
        </p>

        <p>
          <strong>Tractors</strong> are the ceiling case. US agricultural employment fell from
          18.7 million in 1900 to 4.7 million in 1960, and agriculture's share of the workforce
          went from 41 percent to 1.2 percent by 2000. The tractor automated draught power, not
          farming. It worked because the substitution was one for one and mechanical, the fields
          were already structured, and the window was fifty years.
        </p>

        <p>
          <strong>ATMs</strong> are the elasticity lesson. Tellers needed to run a branch fell
          from about 20 to 13 between 1988 and 2004, which cut the cost of a branch, which
          caused banks to open 43 percent more branches in urban markets, which absorbed the
          displaced hours and then some. Full time equivalent tellers grew about 2 percent a
          year from 2000. Cheaper banking produced more banking.
        </p>

        <p>
          <strong>Industrial robots</strong> are the slowest revolution on record. Unimate went
          into a GM plant in 1961. Sixty four years later the world had 5.08 million robots in
          operation. US manufacturing employment peaked at 19.6 million in June 1979 and stood
          at 12.68 million in October 2026, while real manufacturing value added reached a
          record $3.2 trillion annualised.
        </p>

        <p>
          Four mechanisms, four different outcomes, and every one of them failed to do what the
          doom or the hype predicted, for reasons that are still present. The one that comes
          closest to physical AI's profile is CNC machine tools: a capital good with a long
          life, a payback test, an integration cost often exceeding the hardware, and a
          requirement that the work be presented to it in a structured way. CNC did not
          eliminate machinists. It turned the job into set up, fixture, program, inspect, and
          moved the wage premium to whoever could configure the machine.
        </p>

        <h2 className="pt-6 text-heading font-semibold text-ink">The research disagrees in sign</h2>

        <p>
          This is the part where the honest answer is a range rather than a number, and anyone
          giving you a number is selling something.
        </p>

        <p>
          Acemoglu and Restrepo, in the paper everyone cites, find that in US commuting zones
          one additional robot per thousand workers reduced the employment to population ratio
          by 0.18 to 0.34 percentage points and wages by 0.25 to 0.5 percent, which they
          translate as about 6.2 workers displaced per robot locally, and 360,000 to 670,000 net
          US jobs lost to robots between 1990 and 2007.
        </p>

        <p>
          Dauth and coauthors, on German administrative data from 1994 to 2014, find each robot
          destroyed two manufacturing jobs, about 275,000 in total and 23 percent of the
          manufacturing decline, and that the loss was fully offset by new service sector jobs,
          with the incidence falling almost entirely on young workers who never got hired rather
          than on incumbents who were fired.
        </p>

        <p>
          Graetz and Michaels, across seventeen countries from 1993 to 2007, find robots added
          about 0.37 percentage points to annual labour productivity growth with no significant
          effect on total employment, while shifting hours away from low skilled workers.
        </p>

        <p>
          Three estimates, three signs on employment. They are not reconcilable by cleverness.
          They are measuring different margins in different institutional settings, and the
          differences are labour demand elasticity, service sector absorption, and whether
          displaced workers are near retirement or just entering.
        </p>

        <p>
          What all three agree on is more useful than any of their headline numbers. The
          productivity gain was real. The aggregate employment effect was small. The
          distributional effect was concentrated on the young and the low skilled. That is the
          forecast to make for physical AI, and it is nearly the opposite of both the "nothing
          happens" and the "everyone is fired" narratives.
        </p>

        <h2 className="pt-6 text-heading font-semibold text-ink">China is the test, and it failed</h2>

        <p>
          China installed 354,226 industrial robots in 2025, up 20 percent and 59 percent of the
          world total, taking its operational stock to roughly two million units across a
          decade. Manufacturing employment stayed near 155 million, roughly flat since 2015,
          after peaking around 163 million in 2012.
        </p>

        <p>
          The largest automation programme in history has not produced mass manufacturing
          unemployment in the country that ran it. It produced output growth, and it produced a
          labour shortage response to demographics. Chinese factories run three shifts, which is
          the utilisation argument wearing a different hat.
        </p>

        <p>
          And the statistic everyone quotes about this was wrong for two years. For two editions
          the IFR reported China at around 470 robots per 10,000 manufacturing workers. In April
          2026 it revised that to 166, a cut of 2.8 times, because the denominator had been
          built on China's urban non private employment series, about 37 million workers, while
          the economic census counts more than 105 million manufacturing workers. China now sits
          19th in the world at 193.
        </p>

        <p>
          The single most quoted comparative statistic in automation was wrong by threefold, for
          the largest market on earth, in the direction that flattered the narrative, and it
          survived because nobody divides by the denominator. That is a good reason to be
          suspicious of every other number in this field, including the ones in this post.
        </p>

        <h2 className="pt-6 text-heading font-semibold text-ink">Sector by sector, briefly</h2>

        <table className="w-full border-collapse text-left">
          <thead>
            <tr className="border-t border-hairline">
              <th className="py-3 pr-4 text-label font-semibold uppercase text-muted">Sector</th>
              <th className="py-3 pr-4 text-label font-semibold uppercase text-muted">US employment</th>
              <th className="py-3 pr-4 text-label font-semibold uppercase text-muted">Loaded cost per hour</th>
              <th className="py-3 pr-4 text-label font-semibold uppercase text-muted">Automatable by 2031</th>
              <th className="py-3 pr-4 text-label font-semibold uppercase text-muted">Binding constraint</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-t border-hairline">
              <td className="py-3 pr-4">Manufacturing</td>
              <td className="py-3 pr-4">12.68M</td>
              <td className="py-3 pr-4">$48.62</td>
              <td className="py-3 pr-4">25 to 35%</td>
              <td className="py-3">Capex and integration engineering in small and mid sized plants</td>
            </tr>
            <tr className="border-t border-hairline">
              <td className="py-3 pr-4">Logistics</td>
              <td className="py-3 pr-4">~3.0M movers</td>
              <td className="py-3 pr-4">$26</td>
              <td className="py-3 pr-4">35 to 50%</td>
              <td className="py-3">Utilisation, needs three shifts; exception rate</td>
            </tr>
            <tr className="border-t border-hairline">
              <td className="py-3 pr-4">Healthcare</td>
              <td className="py-3 pr-4">3.38M nurses, 4.31M aides</td>
              <td className="py-3 pr-4">$63, $23</td>
              <td className="py-3 pr-4">10 to 15%, non clinical</td>
              <td className="py-3">Liability, licensure, physical intimacy</td>
            </tr>
            <tr className="border-t border-hairline">
              <td className="py-3 pr-4">Construction</td>
              <td className="py-3 pr-4">8.36M</td>
              <td className="py-3 pr-4">$52</td>
              <td className="py-3 pr-4">10 to 20%, mostly prefabrication</td>
              <td className="py-3">Portfolio economics: one off sites, thin margins, no utilisation</td>
            </tr>
            <tr className="border-t border-hairline">
              <td className="py-3 pr-4">Agriculture</td>
              <td className="py-3 pr-4">~2.3M</td>
              <td className="py-3 pr-4">$24</td>
              <td className="py-3 pr-4">30 to 50% row crops, 60%+ dairy</td>
              <td className="py-3">Wage too low to justify the capital</td>
            </tr>
            <tr className="border-t border-b border-hairline">
              <td className="py-3 pr-4">Defence</td>
              <td className="py-3 pr-4">1.3M active</td>
              <td className="py-3 pr-4">not a wage question</td>
              <td className="py-3 pr-4">Very high for attritable systems</td>
              <td className="py-3">Doctrine, export control, permission</td>
            </tr>
          </tbody>
        </table>

        <p>
          The pattern in that table is the argument. Manufacturing and logistics convert because
          they already run continuous operations at wages that clear the break even. Healthcare
          and construction do not convert despite high wages, for opposite reasons: one is
          forbidden, the other cannot amortise. Agriculture pays too little for the general
          purpose machine to ever appear, so it will be served by specialist machines instead.
        </p>

        <h2 className="pt-6 text-heading font-semibold text-ink">What gets created</h2>

        <p>
          The base rate for new work is higher than most people assume. Autor, Chin, Salomons
          and Seegmiller reconstructed job titles from 1940 to 2018 and found that roughly 60
          percent of US employment in 2018 sat in job titles that did not exist in 1940. New
          work is not a rounding error in the labour market. It is the majority of it.
        </p>

        <p>
          What physical AI is already creating, in order of how well documented:
        </p>

        <p>
          <strong>Data collection and teleoperation.</strong> One job board alone lists 1,143
          open roles, 256 of them demonstration collection or egocentric capture. On site robot
          data operators earn $28 to $36 an hour plus equity at 1X. Remote teleoperators are
          advertised at $30 to $55. Figure says it has paid $15 million to contributors through
          its Index app, which has 264,000 downloads across 108 countries. Separately, reported
          rates paid to data collection subjects in China run as low as about $1 an hour. That
          gap is the clearest illustration of where data labour sits in the value chain: the
          same output is worth $30 to $55 an hour when a US teleoperator produces it and a
          dollar when a Chinese data subject does.
        </p>

        <p>
          <strong>Robot operations.</strong> Fleet managers, maintenance technicians, site
          integration engineers. China formally recognised "embodied intelligence robot
          technician" as an occupation in 2026. The job category exists before the workforce
          does.
        </p>

        <p>
          <strong>Financial and insurance products.</strong> Robot as a service leasing,
          residual value underwriting, and robot liability insurance are all being invented now,
          because a machine operating autonomously in a shared space creates a risk that no
          existing policy class covers cleanly.
        </p>

        <p>
          <strong>Evaluation and assurance.</strong> The least glamorous and most durable.
          Somebody has to certify that a deployed policy behaves as claimed. The EU Machinery
          Regulation 2023/1230 becomes fully applicable on 20 January 2027, and the updated ISO
          10218 standards published in 2025 are the harmonised route to CE marking. Every
          humanoid placed on the EU market from that date needs conformity assessment from day
          one. That is a permanent, legally mandated demand for evidence about machines.
        </p>

        <h2 className="pt-6 text-heading font-semibold text-ink">What to expect by 2031</h2>

        <p>
          Five things, specific enough to be scored.
        </p>

        <p>
          US robot density reaches 400 to 450 per 10,000 manufacturing workers. A few hundred
          humanoid sites are in production worldwide, concentrated in multi shift fulfilment and
          automotive. Aggregate employment in the affected sectors is within a few percent of
          today. There is a visible squeeze on entry level hiring in exactly the occupations the
          German data predicts, and it is the most under reported labour story in the field
          because it shows up as a hiring rate, not a layoff. And a real compliance market forms
          around ISO 10218 and the EU Machinery Regulation.
        </p>

        <p>
          Four things would falsify all of that, and they are the ones to watch.
        </p>

        <p>
          If per task reliability in unstructured settings crosses about 99.5 percent, one human
          can oversee twenty robots instead of two, supervision cost falls by an order of
          magnitude, and the break even hours halve. If a commercial humanoid leases at $30,000
          a year at one to one throughput, it beats a $26 an hour worker at about 22 hours a
          week and utilisation stops binding. If loaded care and agriculture wages reach $40,
          machines enter those sectors on today's prices with no technical progress at all. And
          if a deployed robot can be reassigned from tote handling to kitting to machine tending
          without re engineering, the unit of automation becomes the job rather than the task,
          and every exposure estimate in the literature understates the effect by construction.
        </p>

        <p>
          If none of those happen by 2031, the honest forecast is slow recomposition,
          concentrated in a handful of sectors, aggregate employment roughly flat, and the wage
          distribution squeezed at both ends.
        </p>

        <p>
          Note which of those four is a technology variable and which is a price. One is about
          intelligence. Three are about money and permission. That ratio is the story.
        </p>

        <h2 className="pt-6 text-heading font-semibold text-ink">What to ask instead of reading the forecast</h2>

        <p>
          Three questions, and none of them is about capability.
        </p>

        <p>
          What utilisation can this site offer? A machine leased at $102,000 a year and run
          2,000 hours costs $51 an hour before you have done anything clever. Run it 6,000 and
          it costs $17.
        </p>

        <p>
          What is the exception rate? A task at 99 percent per attempt success and 200 attempts
          an hour fails twice an hour. If each failure needs a human, you have hired a
          supervisor at $40 an hour to watch a machine that costs $51 an hour to run. This is
          why "the robot can do 80 percent of the tasks" is a useless statement, and why the
          numbers that matter in a deployment report are cycles without intervention per shift,
          not throughput.
        </p>

        <p>
          What is the supervision ratio? Two robots per human, as JPMorgan currently assumes,
          doubles every hourly figure in this post. Twenty per human would halve them again.
          Nobody models this because nobody has data, and it is the single largest uncertainty
          in every economic estimate of this technology.
        </p>

        <p>
          The industry is not short of capability. It is short of buyers who run three shifts.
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
