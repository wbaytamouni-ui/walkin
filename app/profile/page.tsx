'use client'
import { useState } from 'react'
import TopNav from '@/components/TopNav'
import BottomNav from '@/components/BottomNav'
import { currentUser, devices, activityLog, getNextTierThreshold } from '@/lib/data'

export default function ProfilePage() {
  const [connectedDevices, setConnectedDevices] = useState(
    devices.reduce((acc, d) => ({ ...acc, [d.id]: d.connected }), {} as Record<string, boolean>)
  )
  const nextTier = getNextTierThreshold(currentUser.tier)
  const progress = (currentUser.credits / nextTier) * 100

  const tierLabel = { bronze: 'Bronze', silver: 'Silver', gold: '🥇 Gold', platinum: '💎 Platinum' }[currentUser.tier]

  return (
    <div className="flex flex-col h-dvh bg-black max-w-[430px] mx-auto overflow-hidden">
      <TopNav showCredits={false} right={
        <button className="w-[34px] h-[34px] rounded-full border border-white/10 flex items-center justify-center text-sm">⚙️</button>
      } />

      <div className="flex-1 overflow-y-auto scrollbar-none">
        {/* Profile header */}
        <div className="flex items-center gap-3.5 px-5 pb-5">
          <div className="w-[60px] h-[60px] rounded-full bg-[#1A1A1A] border-2 border-accent flex items-center justify-center text-[26px] flex-shrink-0">
            {currentUser.avatar_emoji}
          </div>
          <div>
            <div className="font-serif text-[24px] font-light tracking-[-0.5px]">{currentUser.display_name}</div>
            <div className="text-[12px] text-g3 mt-0.5">@{currentUser.username} · {currentUser.location}</div>
            <div className="inline-flex items-center gap-1 bg-accent/10 border border-accent/25 rounded-full px-2.5 py-1 text-[11px] text-accent mt-1.5">
              {tierLabel} Member
            </div>
          </div>
        </div>

        {/* Credits card */}
        <div className="mx-5 bg-gradient-to-br from-[#141A05] to-[#0F150A] border border-accent/18 rounded-2xl p-4.5 mb-3.5" style={{ padding: '18px' }}>
          <div className="text-[10px] tracking-[1.5px] uppercase text-g3 mb-1.5">Walkin Credits</div>
          <div className="font-serif text-[48px] font-light text-accent leading-none mb-1">{currentUser.credits.toLocaleString()}</div>
          <div className="text-[11px] text-g3">+340 today · {currentUser.steps_today.toLocaleString()} steps</div>
          <div className="mt-3.5">
            <div className="flex justify-between text-[10px] text-g3 mb-1.5">
              <span>{tierLabel.replace('🥇 ','').replace('💎 ','')} → {currentUser.tier === 'gold' ? 'Platinum' : 'Next tier'}</span>
              <span>{currentUser.credits.toLocaleString()} / {nextTier.toLocaleString()}</span>
            </div>
            <div className="h-[3px] bg-white/[0.08] rounded-full">
              <div className="h-full bg-accent rounded-full" style={{ width: `${Math.min(progress, 100)}%` }} />
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="flex gap-2.5 px-5 mb-5">
          {[
            { v: currentUser.steps_today.toLocaleString(), l: 'Steps' },
            { v: currentUser.streak_days, l: 'Day streak' },
            { v: currentUser.drops_earned, l: 'Drops earned' },
            { v: currentUser.following_count, l: 'Following' },
          ].map(s => (
            <div key={s.l} className="flex-1 bg-[#111] border border-white/[0.07] rounded-xl p-3 text-center">
              <div className="font-serif text-[22px] font-light mb-0.5">{s.v}</div>
              <div className="text-[9px] text-g3 tracking-[0.5px] uppercase">{s.l}</div>
            </div>
          ))}
        </div>

        {/* Devices */}
        <div className="px-5 mb-5">
          <div className="font-serif text-[18px] font-light mb-3">Connected Devices</div>
          {devices.map(device => (
            <div key={device.id} className="flex items-center gap-3 py-2.5 border-b border-white/[0.05]">
              <div className="w-[34px] h-[34px] rounded-[9px] bg-[#151515] flex items-center justify-center text-[16px] flex-shrink-0">
                {device.icon}
              </div>
              <div className="flex-1">
                <div className="text-[13px] mb-0.5">{device.name}</div>
                <div className="text-[10px] text-g3">{device.metric}</div>
              </div>
              <button
                onClick={() => setConnectedDevices(prev => ({ ...prev, [device.id]: !prev[device.id] }))}
                className={`w-[40px] h-[22px] rounded-full relative transition-colors flex-shrink-0 ${
                  connectedDevices[device.id] ? 'bg-accent' : 'bg-[#2A2A2A]'
                }`}
              >
                <div className={`absolute w-[16px] h-[16px] rounded-full bg-black top-[3px] transition-transform ${
                  connectedDevices[device.id] ? 'right-[3px]' : 'left-[3px]'
                }`} />
              </button>
            </div>
          ))}
        </div>

        {/* Activity log */}
        <div className="px-5 mb-4">
          <div className="font-serif text-[18px] font-light mb-3">Recent Activity</div>
          {activityLog.map(item => (
            <div key={item.id} className="flex items-center gap-3 py-2.5 border-b border-white/[0.05]">
              <div className="w-[34px] h-[34px] rounded-[9px] bg-[#151515] flex items-center justify-center text-[15px] flex-shrink-0">
                {item.icon}
              </div>
              <div className="flex-1">
                <div className="text-[13px] mb-0.5">{item.name}</div>
                <div className="text-[10px] text-g3">{item.date}</div>
              </div>
              <div className="text-[13px] text-accent font-medium">+{item.credits} cr</div>
            </div>
          ))}
        </div>

        <div className="h-5" />
      </div>

      <BottomNav />
    </div>
  )
}
