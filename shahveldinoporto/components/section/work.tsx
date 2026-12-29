
type Project = {
  code: string
  name: string
  role: string
  year: string
  summary: string
  tags: string[]
  href: string
}

const WORK_ITEMS: Project[] = [
  {
    code: '01',
    name: 'AIPass — AIPoster',
    role: 'Founder & Product Builder',
    year: '2026',
    summary:
      'Building an AI-powered creative platform that helps Indonesian MSMEs transform product photos into promotional posters. Combining AI automation, accessible design, and simple workflows to make digital marketing easier for small businesses.',
    tags: [
      'AI Integration',
      'Claude AI',
      'Product Development',
      'Entrepreneurship',
    ],
    href: '#contact',
  },
  {
    code: '02',
    name: 'CIMB Niaga — ARJUNA',
    role: 'UI/UX Designer & Researcher',
    year: '2026',
    summary:
      'Collaborated on a UI/UX project with CIMB Niaga, exploring improvements to the internal employee communication experience through user research, system architecture, user flows, and interface redesign. Achieved 1st Place in the UI/UX course competition.',
    tags: [
      'UI/UX Design',
      'UX Research',
      'System Flow',
      'CIMB Niaga',
    ],
    href: '#contact',
  },
  {
    code: '03',
    name: 'Roblox Game Development',
    role: 'Project Manager',
    year: '2026',
    summary:
      'Managing Roblox game development projects by coordinating team members, organizing development workflows, tracking project progress, and aligning creative ideas with technical execution. Focused on collaboration, problem-solving, and delivering engaging player experiences.',
    tags: [
      'Project Management',
      'Team Coordination',
      'Game Development',
      'Roblox Studio',
    ],
    href: '#contact',
  },
  {
    code: '04',
    name: 'SISO Digital Platform',
    role: 'Web Developer & Organization Leader',
    year: '2026',
    summary:
      'Contributing to the digital development of the STEM student organization through a Next.js-based website. Focused on building a stronger digital identity, improving organizational communication, and supporting student collaboration.',
    tags: [
      'Next.js',
      'React',
      'Web Development',
      'Leadership',
    ],
    href: '#contact',
  },
  {
    code: '05',
    name: 'ProAqua Indonesia',
    role: 'Dealer Manager and Business Development',
    year: '2026',
    summary:
      'Supporting dealer operations and business development at ProAqua Indonesia, focusing on project coordination, product knowledge, sales initiatives, and collaboration to strengthen dealer performance and customer engagement.',
    tags: [
      'Project Management',
      'Dealer Management',
      'Business Development',
      'Sales Strategy',
      'Product Knowledge',
    ],
    href: '#contact',
  },
  {
    code: '06',
    name: 'Abang None Jakarta Barat',
    role: 'Abang None Representative',
    year: '2025',
    summary:
      'Representing West Jakarta through cultural engagement, public communication, and community involvement. Exploring opportunities to promote Betawi heritage, local identity, tourism, and cultural preservation while connecting with the wider community.',
    tags: [
      'Cultural Ambassador',
      'Public Relations',
      'Public Speaking',
      'Cultural Preservation',
      'Community Engagement',
    ],
    href: '#contact',
  },
]

export function WorkSection() {
  return (
    <section
      id="work"
      className="nb-gutter border-t border-[#cbc1b2] bg-[#f1ebe1] py-20 font-['Courier_Prime','Courier_New',ui-monospace,monospace] text-[#1f1b16] sm:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <p className="text-xs tracking-[0.08em] text-[#a27b54] uppercase sm:text-sm">
          Page 02 — Work & Experiments
        </p>

        <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-5xl">
          Things I Build & Learn.
        </h2>

        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#4b433a]">
          From AI-powered products to digital experiences, I enjoy
          turning ideas into meaningful solutions through technology,
          creativity, and collaboration.
        </p>

        <div className="mt-12 divide-y divide-[#cbc1b2] border-y border-[#cbc1b2]">
          {WORK_ITEMS.map((item) => (
            <article
              key={item.code}
              className="grid gap-4 py-8 transition-colors hover:bg-[#faf6ee]/70 sm:grid-cols-12 sm:px-4"
            >
              <span className="text-sm text-[#a27b54] sm:col-span-1">
                {item.code}
              </span>

              <div className="sm:col-span-4">
                <h3 className="text-xl font-bold">{item.name}</h3>
                <p className="mt-1 text-xs text-[#4b433a] uppercase">
                  {item.role} · {item.year}
                </p>
              </div>

              <div className="sm:col-span-5">
                <p className="text-sm leading-relaxed text-[#4b433a]">
                  {item.summary}
                </p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-sm bg-[#efdfbf] px-2.5 py-0.5 text-xs text-[#1f1b16]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="sm:col-span-2 sm:text-right">
                <a
                  href={item.href}
                  className="text-sm font-bold hover:underline"
                >
                  Inquire ↗
                </a>
              </div>
            </article>
          ))}
        </div>

        <p className="mt-8 text-xs text-[#a27b54]">
          More ideas, experiments, and things to build — always in progress.
        </p>
      </div>
    </section>
  )
}
