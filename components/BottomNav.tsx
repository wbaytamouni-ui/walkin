'use client'
import { usePathname, useRouter } from 'next/navigation'
import clsx from 'clsx'

const tabs = [
  { id: 'feed',    label: 'Feed',    icon: '◎', href: '/' },
  { id: 'drops',   label: 'Drops',   icon: '⚡', href: '/drops' },
  { id: 'brands',  label: 'Brands',  icon: '🏬', href: '/brands' },
  { id: 'profile', label: 'Profile', icon: '◉', href: '/profile' },
]

export default function BottomNav() {
  const pathname = usePathname()
  const router = useRouter()

  return (
    <nav className="h-[72px] flex items-center justify-around border-t border-white/[0.07] bg-black/95 backdrop-blur-xl flex-shrink-0 pb-2">
      {tabs.map(tab => {
        const active = pathname === tab.href || (tab.href !== '/' && pathname.startsWith(tab.href))
        return (
          <button
            key={tab.id}
            onClick={() => router.push(tab.href)}
            className={clsx(
              'flex flex-col items-center gap-1 px-4 py-1.5 transition-opacity',
              active ? 'opacity-100' : 'opacity-35'
            )}
          >
            <span className="text-[19px] leading-none">{tab.icon}</span>
            <span className={clsx(
              'text-[9px] tracking-[0.8px] uppercase',
              active ? 'text-accent' : 'text-g3'
            )}>
              {tab.label}
            </span>
          </button>
        )
      })}
    </nav>
  )
}
