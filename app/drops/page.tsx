'use client'
import TopNav from '@/components/TopNav'
import BottomNav from '@/components/BottomNav'
import DropCard from '@/components/DropCard'
import { currentUser, drops } from '@/lib/data'

export default function DropsPage() {
  const live = drops.filter(d => d.status === 'live')
  const earned = drops.filter(d => d.status === 'earned')
  const locked = drops.filter(d => d.status === 'locked' || d.status === 'upcoming')

  return (
    <div className="flex flex-col h-dvh bg-black max-w-[430px] mx-auto overflow-hidden">
      <TopNav credits={currentUser.credits} />
      <div className="flex-1 overflow-y-auto scrollbar-none">
        <div className="px-5 pb-4">
          <h1 className="font-serif text-[28px] font-light tracking-[-0.5px] mb-1">Today's Drops</h1>
          <p className="text-[12px] text-g3">{earned.length} available · {locked.length} locked · {live.length} live</p>
        </div>

        {live.length > 0 && (
          <div className="mb-6">
            <div className="px-5 mb-3 flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-red-400 pulse" />
              <span className="text-[11px] text-g3 tracking-[1px] uppercase">Live now</span>
            </div>
            <div className="px-5 flex flex-col gap-3">
              {live.map(d => <DropCard key={d.id} drop={d} />)}
            </div>
          </div>
        )}

        {earned.length > 0 && (
          <div className="mb-6">
            <div className="px-5 mb-3">
              <span className="text-[11px] text-g3 tracking-[1px] uppercase">Earned</span>
            </div>
            <div className="px-5 flex flex-col gap-3">
              {earned.map(d => <DropCard key={d.id} drop={d} />)}
            </div>
          </div>
        )}

        {locked.length > 0 && (
          <div className="mb-6">
            <div className="px-5 mb-3">
              <span className="text-[11px] text-g3 tracking-[1px] uppercase">Keep walking to unlock</span>
            </div>
            <div className="px-5 flex flex-col gap-3">
              {locked.map(d => <DropCard key={d.id} drop={d} />)}
            </div>
          </div>
        )}

        <div className="h-4" />
      </div>
      <BottomNav />
    </div>
  )
}
