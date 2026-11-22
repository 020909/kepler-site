import Link from 'next/link'

const roles = [
  {
    slug: 'technical-cofounder',
    title: 'Technical Co-founder',
    description: "You ship product and think about systems. You've worked on dev tools, robotics software, or ML infrastructure. You want to own something from scratch.",
  },
  {
    slug: 'founding-engineer',
    title: 'Founding Engineer',
    description: "You build fast and care about quality. Comfortable with TypeScript, Python, or both. Robotics background a plus, not required.",
  },
  {
    slug: 'robotics-ml-engineer',
    title: 'Robotics / ML Engineer',
    description: "You've trained policies. You know LeRobot, ROS 2, or Isaac Lab. You have opinions about what a good training loop looks like.",
  },
]

export default function Apply() {
  return (
    <div className="mx-auto w-full max-w-page px-6 pt-20 pb-24 sm:px-12 md:pt-24">
      <h1 className="max-w-content text-title font-normal text-ink">Work on Kepler</h1>

      <p className="mt-8 max-w-content text-lede text-ink">
        We're early. No funding, no team yet — just conviction that physical AI tooling is broken
        and fixable. If you want to build the workspace that robot learning engineers actually need,
        talk to us.
      </p>

      <div className="mt-20 max-w-content">
        {roles.map((role) => (
          <div key={role.slug} className="border-t border-hairline py-8">
            <h2 className="text-heading font-semibold text-ink">{role.title}</h2>
            <p className="mt-3 text-lede text-ink">{role.description}</p>
            <p className="mt-5">
              <Link
                href={`/contact?role=${role.slug}`}
                className="text-nav font-medium text-muted transition-colors hover:text-ink"
              >
                Express interest →
              </Link>
            </p>
          </div>
        ))}
      </div>

      <p className="mt-12 max-w-content border-t border-hairline pt-8 text-caption text-muted">
        These aren't job postings. This is an expression of interest form. No résumé needed —
        just tell us what you've built.
      </p>
    </div>
  )
}
