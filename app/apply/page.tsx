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
    <div className="max-w-content mx-auto px-12 py-20">
      <h1 className="text-2xl font-normal text-ink mb-8">Work on Kepler</h1>

      <p className="text-ink leading-[1.75] mb-16">
        We're early. No funding, no team yet — just conviction that physical AI tooling is broken
        and fixable. If you want to build the workspace that robot learning engineers actually need,
        talk to us.
      </p>

      <div className="space-y-12">
        {roles.map((role) => (
          <div key={role.slug} className="border-t border-[rgba(255,255,255,0.08)] pt-8">
            <h2 className="text-lg font-normal text-ink mb-3">{role.title}</h2>
            <p className="text-ink leading-[1.75] mb-5">{role.description}</p>
            <Link
              href={`/contact?role=${role.slug}`}
              className="text-sm text-ink-dim hover:text-accent transition-colors"
            >
              Express interest →
            </Link>
          </div>
        ))}
      </div>

      <p className="text-ink-dim text-sm mt-16 pt-8 border-t border-[rgba(255,255,255,0.08)]">
        These aren't job postings. This is an expression of interest form. No résumé needed —
        just tell us what you've built.
      </p>
    </div>
  )
}
