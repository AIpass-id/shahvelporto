'use client'

import { useEffect, useState, type ReactNode } from 'react'
import Image from 'next/image'
import { AnimatePresence, motion } from 'motion/react'

export type HenryExperience = {
  label: string
  role: string
  period: string
  chip: string
  dot: string
}
export type HenryAction = {
  label: string
  href: string
}

export type HenryNavItem = {
  label: string
  key?: string
  href: string
  current?: boolean
}

export type HenryAvatar = {
  src: string | null
  alt: string
}

export type HenrySketch = {
  poster?: string
  width?: number
  height?: number
}

export type HenryTiming = {
  dock?: number
  typeHold?: number
}

export type HenryProps = {
  greeting?: string
  timing?: HenryTiming
  label?: string
  headline: ReactNode
  description: ReactNode
  primaryAction?: HenryAction
  secondaryAction?: HenryAction
  status?: string
  nav?: HenryNavItem[]
  avatars?: HenryAvatar[]
  sketch?: HenrySketch
}

export function MarkerHighlight({ children }: { children: ReactNode }) {
  return (
    <mark className="rounded-sm bg-[#efdfbf] px-1.5 py-0.5 text-[#1f1b16]">
      {children}
    </mark>
  )
}

export function NoWrap({ children }: { children: ReactNode }) {
  return <span className="whitespace-nowrap">{children}</span>
}

export function SoftBreak() {
  return <br className="hidden sm:inline" />
}

export function ExperienceBadge({ item }: { item: HenryExperience }) {
  return (
    <span
      title={`${item.role} (${item.period})`}
      className={`mx-0.5 inline-flex items-center gap-1.5 rounded-sm border border-[#cbc1b2] px-2 py-0.5 align-baseline text-sm font-bold text-[#1f1b16] ${item.chip}`}
    >
      <span
        aria-hidden="true"
        className={`inline-block size-2 rounded-full ${item.dot}`}
      />
      <span>{item.label}</span>
    </span>
  )
}
export default function Henry({
  greeting,
  timing,
  label,
  headline,
  description,
  primaryAction,
  secondaryAction,
  status,
  nav,
  avatars,
  sketch,
}: HenryProps) {
  const dockDuration = timing?.dock ?? 1.1
  const typeHoldDuration = timing?.typeHold ?? 0.55
  const [docked, setDocked] = useState(!greeting)
  const [tilt, setTilt] = useState({ x: 0, y: 0 })
  const [expanded, setExpanded] = useState(false)

  useEffect(() => {
    if (!expanded) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setExpanded(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [expanded])

  useEffect(() => {
    if (!greeting) return
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const delayMs = prefersReduced ? 0 : typeHoldDuration * 1000
    const timer = window.setTimeout(() => {
      setDocked(true)
    }, delayMs)
    return () => window.clearTimeout(timer)
  }, [greeting, typeHoldDuration])

  return (
    <section
      id="me"
      className="nb-gutter bg-[#f1ebe1] pt-8 pb-20 font-['Courier_Prime','Courier_New',ui-monospace,monospace] text-[#1f1b16] sm:pt-12 sm:pb-28"
    >
      <AnimatePresence>
        {greeting && !docked && (
          <motion.div
            key="greeting-intro"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{
              duration: dockDuration * 0.5,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#f1ebe1] px-6"
          >
            <motion.p
              initial={{ scale: 0.72, opacity: 0 }}
              animate={{ scale: 1.2, opacity: 1 }}
              exit={{ scale: 0.88, opacity: 0 }}
              transition={{
                duration: Math.min(typeHoldDuration, 0.75),
                ease: [0.22, 1, 0.36, 1],
              }}
              className="text-center text-3xl font-bold tracking-tight text-[#1f1b16] sm:text-5xl"
            >
              {greeting}
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>
      <div className="mx-auto max-w-6xl">
        {(nav?.length || status) && (
          <header className="flex flex-wrap items-center justify-between gap-4 border-b border-[#cbc1b2] pb-6">
            <div className="flex items-center gap-3">
              {avatars?.map((avatar, index) => (
                <div
                  key={`${avatar.alt}-${index}`}
                  className="flex size-9 items-center justify-center overflow-hidden rounded-full border border-[#cbc1b2] bg-[#faf6ee] text-xs font-bold text-[#4b433a]"
                >
                  {avatar.src ? (
                    <Image
                      src={avatar.src}
                      alt={avatar.alt}
                      width={36}
                      height={36}
                      className="size-full object-cover"
                    />
                  ) : (
                    <span>{avatar.alt.slice(0, 2).toUpperCase()}</span>
                  )}
                </div>
              ))}
              {status && (
                <span className="text-xs tracking-[0.06em] text-[#4b433a] uppercase">
                  {status}
                </span>
              )}
            </div>

            {nav && nav.length > 0 && (
              <nav aria-label="Primary" className="flex items-center gap-6">
                {nav.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    aria-current={item.current ? 'page' : undefined}
                    className={`text-sm transition-colors hover:text-[#1f1b16] ${
                      item.current
                        ? 'font-bold text-[#1f1b16] underline underline-offset-4'
                        : 'text-[#4b433a]'
                    }`}
                  >
                    {item.label}
                    {item.key && (
                      <span className="ml-1.5 text-xs text-[#a27b54]">
                        [{item.key}]
                      </span>
                    )}
                  </a>
                ))}
              </nav>
            )}
          </header>
        )}

        <div className="mt-14 grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="relative flex flex-wrap items-center gap-3 text-xs tracking-[0.08em] text-[#a27b54] uppercase sm:text-sm">
              {label && <span>Page 01 — {label}</span>}
              {greeting && (
                <motion.span
                  initial={{ y: 18, opacity: 0.9 }}
                  animate={docked ? { y: 0, opacity: 1 } : { y: 18, opacity: 0.9 }}
                  transition={{ duration: dockDuration, ease: [0.22, 1, 0.36, 1] }}
                  className="nb-greeting-intro inline-block text-[#4b433a] normal-case"
                >
                  {greeting}
                </motion.span>
              )}
            </div>

            <h1 className="mt-5 text-4xl font-bold leading-tight tracking-tight sm:text-6xl">
              {headline}
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#4b433a] sm:text-lg">
              {description}
            </p>

            {(primaryAction || secondaryAction) && (
              <div className="mt-10 flex flex-wrap items-center gap-5">
                {primaryAction && (
                  <a
                    href={primaryAction.href}
                    className="rounded-sm bg-[#1f1b16] px-6 py-3 text-sm font-bold text-[#f1ebe1] transition-colors hover:bg-[#2e2821]"
                  >
                    {primaryAction.label} ↗
                  </a>
                )}
                {secondaryAction && (
                  <a
                    href={secondaryAction.href}
                    className="text-sm font-bold underline underline-offset-4"
                  >
                    {secondaryAction.label}
                  </a>
                )}
              </div>
            )}
          </div>

          {sketch && (
            <div className="lg:col-span-5">
              <motion.button
                type="button"
                onClick={() => sketch.poster && setExpanded(true)}
                onMouseMove={(e) => {
                  const rect = e.currentTarget.getBoundingClientRect()
                  const px = (e.clientX - rect.left) / rect.width - 0.5
                  const py = (e.clientY - rect.top) / rect.height - 0.5
                  setTilt({ x: -py * 10, y: px * 10 })
                }}
                onMouseLeave={() => setTilt({ x: 0, y: 0 })}
                animate={{ rotateX: tilt.x, rotateY: tilt.y }}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.99 }}
                transition={{ type: 'spring', stiffness: 220, damping: 18 }}
                style={{ transformPerspective: 900 }}
                aria-label="Perbesar foto Shahvel"
                className="group relative block w-full cursor-pointer overflow-hidden rounded-sm border border-[#cbc1b2] bg-[#faf6ee] p-3 text-left shadow-sm transition-shadow hover:shadow-md"
              >
                <div className="relative aspect-[4/5] max-h-[520px] w-full overflow-hidden rounded-sm border border-[#cbc1b2] bg-[#f1ebe1]">
                  {sketch.poster ? (
                    <>
                      <Image
                        src={sketch.poster}
                        alt="Foto Shahvel"
                        width={sketch.width ?? 900}
                        height={sketch.height ?? 1600}
                        priority
                        className="size-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="pointer-events-none absolute inset-x-3 bottom-3 flex items-center justify-between rounded-sm border border-[#cbc1b2] bg-[#f1ebe1]/90 px-3 py-1.5 text-xs text-[#1f1b16] opacity-0 backdrop-blur-xs transition-opacity duration-300 group-hover:opacity-100">
                        <span className="font-bold">Shahvel · Jakarta</span>
                        <span className="text-[#a27b54]">Klik untuk perbesar ↗</span>
                      </div>
                    </>
                  ) : (
                    <div className="flex size-full items-center justify-center text-xs text-[#a27b54]">
                      <span>Sketch</span>
                    </div>
                  )}
                </div>
              </motion.button>
            </div>
          )}
        </div>
      </div>

      <AnimatePresence>
        {expanded && sketch?.poster && (
          <motion.div
            key="photo-lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setExpanded(false)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#1f1b16]/80 p-4 backdrop-blur-xs"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-md overflow-hidden rounded-sm border border-[#cbc1b2] bg-[#faf6ee] p-3"
            >
              <Image
                src={sketch.poster}
                alt="Foto Shahvel"
                width={sketch.width ?? 900}
                height={sketch.height ?? 1600}
                className="max-h-[80vh] w-full rounded-sm object-cover object-top"
              />
              <div className="mt-3 flex items-center justify-between text-xs text-[#4b433a]">
                <span>Shahvel · Monas, Jakarta</span>
                <button
                  type="button"
                  onClick={() => setExpanded(false)}
                  className="cursor-pointer font-bold text-[#1f1b16] underline underline-offset-4"
                >
                  Tutup [Esc]
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
