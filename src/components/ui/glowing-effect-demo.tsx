"use client"

import { GlowingEffect } from '@/components/ui/glowing-effect'
import { cn } from '@/lib/utils'
import {
    CalendarDays,
    Clock3,
    House,
    MapPin,
    Search,
    ShieldCheck,
    Sparkles,
} from 'lucide-react'
import type { ReactNode } from 'react'

const items = [
  {
    area: 'md:[grid-area:1/1/2/7] xl:[grid-area:1/1/2/5]',
    badge: 'Start here',
    icon: <Search className="h-4 w-4" />,
    title: 'Tell Avenor what help you need',
    description:
      'Search cleaning, repairs, beauty, moving, or wellness in seconds with clear choices and simple words.',
    detail: 'Cleaning · Repairs · Beauty · Moving',
  },
  {
    area: 'md:[grid-area:1/7/2/13] xl:[grid-area:2/1/3/5]',
    badge: 'Trust first',
    icon: <ShieldCheck className="h-4 w-4" />,
    title: 'See trusted local professionals before you book',
    description:
      'Ratings, prices, service details, and local coverage appear clearly so people can choose with confidence.',
    detail: 'Clear prices · Real ratings · Trusted providers',
  },
  {
    area: 'md:[grid-area:2/1/3/7] xl:[grid-area:1/5/3/8]',
    badge: 'Easy booking',
    icon: <CalendarDays className="h-4 w-4" />,
    title: 'Pick a day and time without stress',
    description:
      'The booking flow is broken into easy steps so anyone can choose a date, add an address, and confirm quickly.',
    detail: 'Big buttons · Clear steps · Fast checkout',
  },
  {
    area: 'md:[grid-area:2/7/3/13] xl:[grid-area:1/8/2/13]',
    badge: 'Built for here',
    icon: <MapPin className="h-4 w-4" />,
    title: 'Made for Brampton homes and nearby GTA communities',
    description:
      'Avenor feels local, with services shaped around families, working professionals, and busy homes in the region.',
    detail: 'Brampton · Mississauga · Vaughan · Peel',
  },
  {
    area: 'md:[grid-area:3/1/4/13] xl:[grid-area:2/8/3/13]',
    badge: 'Avenor promise',
    icon: <Sparkles className="h-4 w-4" />,
    title: 'A service experience that feels calm and premium',
    description:
      'From discovery to booking, everything is designed to feel cleaner, more beautiful, and easier to understand.',
    detail: 'Premium look · Simple wording · Easy for everyone',
  },
]

export function GlowingEffectDemo() {
  return (
    <div className="rounded-[2rem] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.04),rgba(255,255,255,0.015))] p-3 shadow-[0_24px_80px_rgba(0,0,0,0.35)] md:p-4">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-[1.5rem] border border-white/8 bg-white/[0.02] px-4 py-3 md:px-5">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-white/55">Avenor experience</p>
          <h3 className="mt-1 text-lg font-semibold tracking-[-0.03em] text-white md:text-xl">
            Better than a basic booking site.
          </h3>
        </div>
        <div className="flex flex-wrap items-center gap-2 text-xs text-white/65 md:text-sm">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5">
            <House className="h-3.5 w-3.5" /> Home-first design
          </span>
          <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5">
            <Clock3 className="h-3.5 w-3.5" /> Easy in a few steps
          </span>
        </div>
      </div>

      <ul className="grid grid-cols-1 gap-4 md:grid-cols-12 md:grid-rows-3 xl:max-h-[36rem] xl:grid-rows-2">
        {items.map((item) => (
          <GridItem key={item.title} {...item} />
        ))}
      </ul>
    </div>
  )
}

interface GridItemProps {
  area: string
  badge: string
  icon: ReactNode
  title: string
  description: ReactNode
  detail: ReactNode
}

function GridItem({ area, badge, icon, title, description, detail }: GridItemProps) {
  return (
    <li className={cn('min-h-[14rem] list-none', area)}>
      <div className="group relative h-full rounded-[1.25rem] border border-white/10 bg-white/[0.02] p-2 md:rounded-[1.5rem] md:p-3">
        <GlowingEffect
          variant="white"
          spread={48}
          glow
          disabled={false}
          proximity={80}
          inactiveZone={0.01}
          borderWidth={3}
        />
        <div className="relative flex h-full flex-col justify-between gap-6 overflow-hidden rounded-[1.1rem] border border-white/10 bg-[linear-gradient(180deg,rgba(13,13,14,0.96),rgba(13,13,14,0.86))] p-6 shadow-sm transition-transform duration-300 group-hover:-translate-y-0.5 md:p-7 dark:shadow-[0px_0px_27px_0px_rgba(45,45,45,0.3)]">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.08),transparent_32%)] opacity-80" />

          <div className="relative flex flex-1 flex-col justify-between gap-5">
            <div className="flex items-start justify-between gap-3">
              <div className="w-fit rounded-2xl border border-white/10 bg-white/[0.04] p-3 text-white shadow-[0_10px_30px_rgba(255,255,255,0.05)]">
                {icon}
              </div>
              <span className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-[11px] uppercase tracking-[0.18em] text-white/60">
                {badge}
              </span>
            </div>

            <div className="space-y-3">
              <h3 className="text-balance font-sans text-[1.35rem] leading-tight font-semibold tracking-[-0.04em] text-white md:text-[1.7rem]">
                {title}
              </h3>
              <p className="max-w-[30rem] font-sans text-sm leading-[1.55] text-white/68 md:text-base">
                {description}
              </p>
            </div>

            <div className="inline-flex w-fit items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-2 text-xs text-white/70 md:text-sm">
              <span className="h-2 w-2 rounded-full bg-white/65" />
              {detail}
            </div>
          </div>
        </div>
      </div>
    </li>
  )
}