
const CONTACTS = {
  whatsapp: 'https://wa.me/6281290352478',
  linkedin: 'https://www.linkedin.com/in/muhammad-shahveldino-8514b9379',
  instagram: 'https://www.instagram.com/shahveldinoo/',
  tiktok: 'https://www.tiktok.com/@shahveldino',
}

export function ContactSection() {
  return (
    <footer
      id="contact"
      className="nb-gutter border-t border-[#cbc1b2] bg-[#f1ebe1] py-20 font-['Courier_Prime','Courier_New',ui-monospace,monospace] text-[#1f1b16] sm:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <p className="text-xs tracking-[0.08em] text-[#a27b54] uppercase sm:text-sm">
          Page 04 — Contact
        </p>

        <h2 className="mt-4 max-w-2xl text-3xl font-bold leading-tight tracking-tight sm:text-5xl">
          Have an idea? Let&apos;s build something together.
        </h2>

        <p className="mt-5 max-w-xl text-sm leading-relaxed text-[#4b433a]">
          Open for business opportunities, technology projects,
          collaborations, and meaningful conversations.
          Feel free to reach out!
        </p>

        <div className="mt-10 flex flex-wrap items-center gap-4">
          <a
            href={CONTACTS.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-sm bg-[#1f1b16] px-7 py-3.5 text-sm font-bold text-[#f1ebe1] transition-colors hover:bg-[#2e2821]"
          >
            Chat on WhatsApp ↗
          </a>

          <a
            href="#me"
            className="text-sm font-bold underline underline-offset-4"
          >
            Back to top ↑
          </a>
        </div>

        <div className="mt-14 border-t border-[#cbc1b2] pt-8">
          <p className="text-xs tracking-[0.08em] text-[#a27b54] uppercase">
            Find me around the internet
          </p>

          <div className="mt-5 flex flex-wrap gap-x-8 gap-y-4">
            <a
              href={CONTACTS.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-bold hover:underline"
            >
              LinkedIn ↗
            </a>

            <a
              href={CONTACTS.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-bold hover:underline"
            >
              Instagram ↗
            </a>

            <a
              href={CONTACTS.tiktok}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-bold hover:underline"
            >
              TikTok ↗
            </a>
          </div>
        </div>

        <div className="mt-16 flex flex-wrap justify-between gap-3 border-t border-[#cbc1b2] pt-6 text-xs text-[#a27b54]">
          <span>© 2026 Shahveldino F.G.</span>
          <span>Think Business. Build Technology. Create Impact.</span>
        </div>
      </div>
    </footer>
  )
}
