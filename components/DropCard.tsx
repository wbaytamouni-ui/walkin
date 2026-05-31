'use client'
import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import type { Drop } from '@/types'
import clsx from 'clsx'

function useTimer(endsAt?: number) {
  const [time, setTime] = useState({ h: '00', m: '00', s: '00' })
  useEffect(() => {
    if (!endsAt) return
    const tick = () => {
      const diff = Math.max(0, endsAt - Date.now())
      const h = Math.floor(diff / 3600000)
      const m = Math.floor((diff % 3600000) / 60000)
      const s = Math.floor((diff % 60000) / 1000)
      setTime({ h: String(h).padStart(2,'0'), m: String(m).padStart(2,'0'), s: String(s).padStart(2,'0') })
    }
    tick()
    const id = setInterval(tick, 1000)
    return () => clearInterval(id)
  }, [endsAt])
  return time
}

interface DropCardProps {
  drop: Drop
  variant?: 'list' | 'featured'
}

export default function DropCard({ drop, variant = 'list' }: DropCardProps) {
  const router = useRouter()
  const timer = useTimer(drop.timer_ends)

  const statusBadge = {
    live: { label: '● LIVE', cls: 'bg-red-500/15 text-red-400' },
    earned: { label: '✓ Earned', cls: 'bg-accent/15 text-accent' },
    locked: { label: `🔒 ${drop.unlock_label ?? 'Locked'}`, cls: 'bg-white/8 text-g3' },
    upcoming: { label: drop.unlock_label ?? 'Soon', cls: 'bg-white/8 text-g3' },
  }[drop.status]

  const isBlocked = drop.status === 'locked' || drop.status === 'upcoming'

  if (variant === 'featured') {
    return (
      <div className="mx-5 bg-gradient-to-br from-[#141A05] to-[#0F150A] border border-accent/20 rounded-2xl overflow-hidden cursor-pointer" onClick={() => router.push(`/brands/${drop.brand_id}`)}>
        <div className={`h-[180px] flex items-center justify-center bg-gradient-to-br ${drop.bg_gradient} relative`}>
          <span className="text-[60px]">{drop.emoji}</span>
          <div className="absolute top-3 right-3 bg-accent text-black text-[10px] font-medium px-2.5 py-1 rounded-lg">
            ✓ You're in
          </div>
          {drop.timer_ends && (
            <div className="absolute bottom-2.5 left-3 flex gap-2.5">
              {[['h',timer.h],['m',timer.m],['s',timer.s]].map(([l,v]) => (
                <div key={l} className="text-center">
                  <span className="font-serif text-xl font-light block leading-none">{v}</span>
                  <span className="text-[8px] text-g3 tracking-[0.5px] uppercase">{l}</span>
                </div>
              ))}
            </div>
          )}
        </div>
        <div className="p-4">
          <div className="font-serif text-xl mb-1">{drop.name}</div>
          <div className="text-[12px] text-g3 leading-relaxed mb-3">{drop.description}</div>
          <div className="flex items-center justify-between">
            <div>
              <div className="font-serif text-[22px] font-light">{drop.currency} {drop.price}</div>
              <div className="text-[11px] text-accent">or {drop.credits_price.toLocaleString()} credits</div>
            </div>
            <button className="bg-accent text-black font-medium text-[13px] px-5 py-2.5 rounded-xl font-sans">
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div
      onClick={() => !isBlocked ? router.push(`/brands/${drop.brand_id}`) : undefined}
      className={clsx(
        'flex bg-[#111] border border-white/[0.07] rounded-2xl overflow-hidden cursor-pointer',
        isBlocked && 'opacity-50'
      )}
    >
      <div className={`w-24 h-24 flex items-center justify-center text-4xl bg-gradient-to-br ${drop.bg_gradient} flex-shrink-0`}>
        {drop.emoji}
      </div>
      <div className="p-3.5 flex-1">
        <div className="text-[10px] text-g3 uppercase tracking-[0.5px] mb-0.5">{drop.brand_name}</div>
        <div className="font-serif text-[17px] mb-1.5">{drop.name}</div>
        <div className="flex items-center justify-between">
          <div className="font-serif text-[16px]">{drop.currency} {drop.price}</div>
          <span className={clsx('text-[9px] font-medium px-2 py-0.5 rounded-md', statusBadge.cls)}>
            {statusBadge.label}
          </span>
        </div>
      </div>
    </div>
  )
}
