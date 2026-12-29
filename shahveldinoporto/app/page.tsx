import Henry, {
  ExperienceBadge,
  MarkerHighlight,
  NoWrap,
  SoftBreak,
} from '@/components/ui/henry'
import type { HenryExperience } from '@/components/ui/henry'
import { WorkSection } from '@/components/section/work'
import { NotesSection } from '@/components/section/notes'
import { ContactSection } from '@/components/section/contect'
const PRASMUL_SE: HenryExperience = {
  label: 'Prasmul',
  role: 'Digital Business Technology · Software Engineering',
  period: '2025 – Present',
  chip: 'bg-nb-tag-studio',
  dot: 'bg-nb-dot-studio',
}

const AIPASS: HenryExperience = {
  label: 'aipass',
  role: 'AI Solutions Store Builder',
  period: '2026',
  chip: 'bg-nb-tag-freelance',
  dot: 'bg-nb-dot-freelance',
}

const SISO: HenryExperience = {
  label: 'SISO',
  role: 'Student Organization & Fundraising',
  period: '2026',
  chip: 'bg-nb-tag-startup',
  dot: 'bg-nb-dot-startup',
}

export default function HomePage() {
  return (
    <div className="bg-[#f1ebe1] text-[#1f1b16]">
      <Henry
        greeting="Hi, I’m Shahvel."
        timing={{
          dock: 1.6,
          typeHold: 0.9,
        }}
        label="Who am I"
        headline={
          <>
            THINK BUSINESS. BUILD TECHNOLOGY. CREATE IMPACT. <MarkerHighlight> </MarkerHighlight>
          </>
        }
        description={
          <>
            Informatics &amp; <ExperienceBadge item={PRASMUL_SE} /> student
            shipping <ExperienceBadge item={AIPASS} />
            <SoftBreak /> with <ExperienceBadge item={SISO} /> and{' '}
            <NoWrap>UMKM founders.</NoWrap>
          </>
        }
        primaryAction={{ label: 'View work', href: '#work' }}
        secondaryAction={{ label: 'Say hello', href: '#contact' }}
        status="Building · BSD & Jakarta"
        nav={[
          { label: 'Work', key: 'w', href: '#work', current: true },
          { label: 'Notes', key: 'n', href: '#notes' },
          { label: 'Contact', key: 'c', href: '#contact' },
        ]}
        avatars={[{ src: '/images/shahvel.jpg', alt: 'Shahvel' }]}
        sketch={{
          poster: '/images/shahvel.jpg',
          width: 900,
          height: 1600,
        }}
      />

      <WorkSection />
      <NotesSection />
      <ContactSection />
    </div>
  )
}