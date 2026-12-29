
const NOTES = [
  {
    date: '2026',
    topic: 'AI & Entrepreneurship',
    title: 'Turning AI into practical solutions for Indonesian MSMEs',
    summary:
      'Exploring how AI can simplify digital marketing for small businesses through AIPass and AIPoster, making technology more accessible and useful for everyday entrepreneurs.',
  },
  {
    date: '2026',
    topic: 'Product & Technology',
    title: 'Building products is more than just writing code',
    summary:
      'Learning to connect user needs, business strategy, UI/UX, and technical execution when developing digital products, from early prototypes to real-world solutions.',
  },
  {
    date: '2026',
    topic: 'Leadership & Management',
    title: 'Learning to lead people, not just manage tasks',
    summary:
      'Experiences in SISO, Roblox game development, and ProAqua Indonesia have taught me the importance of communication, accountability, teamwork, project coordination, and turning shared ideas into action.',
  },
  {
    date: '2026',
    topic: 'Branding, Marketing & Sales',
    title: 'Turning products into brands people trust',
    summary:
      'Exploring branding, marketing strategies, and selling initiatives at ProAqua Indonesia. Learning how to communicate product value, create compelling brand experiences, understand customer needs, deliver product demonstrations, and build meaningful customer relationships.',
  },
  {
    date: '2025',
    topic: 'Culture & Communication',
    title: 'Representing West Jakarta through Abang None',
    summary:
      'My Abang None Jakarta Barat 2025 journey introduced me to cultural representation, public communication, Betawi heritage, and the importance of preserving local identity while connecting with the community.',
  },
  {
    date: '2026',
    topic: 'Learning Journey',
    title: 'From knowing little about technology to building with it',
    summary:
      'My university journey has pushed me to learn unfamiliar things, from programming and databases to AI integration and product development. Every new challenge is an opportunity to grow.',
  },
  {
    date: '2026',
    topic: 'Personal Growth',
    title: 'Building discipline beyond the classroom',
    summary:
      'Balancing university, organizational responsibilities, business experiments, and personal goals while learning that consistency, curiosity, and collaboration matter more than doing everything at once.',
  },
]

export function NotesSection() {
  return (
    <section
      id="notes"
      className="nb-gutter border-t border-[#cbc1b2] bg-[#faf6ee] py-20 font-['Courier_Prime','Courier_New',ui-monospace,monospace] text-[#1f1b16] sm:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <p className="text-xs tracking-[0.08em] text-[#a27b54] uppercase sm:text-sm">
          Page 03 — Notes & Reflections
        </p>

        <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-5xl">
          Thoughts in progress.
        </h2>

        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#4b433a]">
          A collection of lessons, experiments, and reflections
          from my journey across technology, business, branding,
          leadership, and personal growth.
        </p>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {NOTES.map((note) => (
            <article
              key={note.title}
              className="rounded-sm border border-[#cbc1b2] bg-[#f1ebe1] p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
            >
              <div className="flex justify-between gap-3 text-xs text-[#a27b54] uppercase">
                <span>{note.topic}</span>
                <span>{note.date}</span>
              </div>

              <h3 className="mt-4 text-lg font-bold leading-snug">
                {note.title}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-[#4b433a]">
                {note.summary}
              </p>

              <div className="mt-6 border-t border-[#cbc1b2] pt-3">
                <span className="text-xs text-[#a27b54]">
                  Personal journal ↗
                </span>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-12 border-l-2 border-[#a27b54] pl-5">
          <p className="text-sm italic leading-relaxed text-[#4b433a]">
            &ldquo;I&apos;m not trying to have everything figured out.
            I&apos;m here to keep learning, building, selling,
            and creating meaningful impact.&rdquo;
          </p>

          <p className="mt-3 text-xs text-[#a27b54] uppercase">
            — Shahveldino F.G.
          </p>
        </div>
      </div>
    </section>
  )
}
