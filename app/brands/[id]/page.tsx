'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import BottomNav from '@/components/BottomNav'
import DropCard from '@/components/DropCard'
import { getBrandById, drops, challenges, plugins, currentUser, formatNumber } from '@/lib/data'

const TABS = ['Posts', 'Collections', 'Drop', 'Challenges'] as const
type Tab = typeof TABS[number]

export default function BrandPage({ params }: { params: { id: string } }) {
  const brand = getBrandById(params.id)
  const [tab, setTab] = useState<Tab>('Posts')
  const [following, setFollowing] = useState(brand.is_following)
  const router = useRouter()
  const brandDrops = drops.filter(d => d.brand_id === brand.id)
  const brandChallenges = challenges.filter(c => c.brand_id === brand.id)
  const brandPlugins = plugins.filter(p => p.brand_id === brand.id)

  const gridItems = ['🏆','⚡','🌟','🔥','💫','🎯','✨','🌈']

  return (
    <div className="flex flex-col h-dvh bg-black max-w-[430px] mx-auto overflow-hidden">
      {/* Cover */}
      <div className={`h-[240px] relative flex-shrink-0 overflow-hidden bg-gradient-to-br ${brand.bg_gradient}`}>
        <div className="w-full h-full flex items-center justify-center text-[72px]">{brand.emoji}</div>
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black" />
        <button onClick={() => router.back()} className="absolute top-4 left-4 w-[34px] h-[34px] rounded-full bg-black/50 flex items-center justify-center text-[16px]">←</button>
        <div className="absolute bottom-4 left-5 right-5">
          <h1 className="font-serif text-[32px] font-light tracking-[-0.8px] mb-1.5">{brand.name}</h1>
          <div className="flex items-center gap-3.5">
            <span className="text-[11px] text-g3"><span className="text-white font-medium">{formatNumber(brand.followers)}</span> followers</span>
            <span className="text-[11px] text-g3"><span className="text-white font-medium">{formatNumber(brand.live_now)}</span> here now</span>
            {brand.is_live && <span className="text-[10px] text-accent flex items-center gap-1"><span className="w-1.5 h-1.5 rounded-full bg-accent pulse inline-block" />LIVE DROP</span>}
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="flex gap-2.5 px-5 py-3 flex-shrink-0">
        <button onClick={() => setFollowing(!following)} className="flex-1 bg-white text-black rounded-xl text-[13px] font-medium py-2.5 font-sans">
          {following ? 'Following ✓' : '+ Follow'}
        </button>
        <button className="w-[42px] h-[42px] rounded-xl border border-white/12 flex items-center justify-center text-[18px]">🔔</button>
        <button className="w-[42px] h-[42px] rounded-xl border border-white/12 flex items-center justify-center text-[16px]">↗</button>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-white/[0.07] px-5 flex-shrink-0">
        {TABS.map(t => (
          <button key={t} onClick={() => setTab(t)}
            className={`py-3 mr-6 text-[12px] tracking-[0.5px] border-b-[1.5px] transition-all whitespace-nowrap ${
              tab === t ? 'text-white border-accent' : 'text-g3 border-transparent'
            }`}>
            {t}
          </button>
        ))}
      </div>

      {/* Tab content */}
      <div className="flex-1 overflow-y-auto scrollbar-none">

        {tab === 'Posts' && (
          <div className="grid grid-cols-3 gap-0.5 p-0.5">
            {gridItems.map((em, i) => (
              <div key={i} className={`flex items-center justify-center bg-[#161616] cursor-pointer ${i===0 ? 'col-span-2 row-span-2 text-[60px]' : 'text-[32px]'}`}
                style={{ aspectRatio: '1/1' }}>
                {em}
              </div>
            ))}
          </div>
        )}

        {tab === 'Collections' && (
          <div className="p-5 flex flex-col gap-3">
            {[
              { emoji: brand.emoji, name: `${brand.name} Exclusive`, desc: 'Walkin exclusive · Earned with steps', price: 620 },
              { emoji: '🎽', name: 'Classic Collection', desc: 'Always available', price: 340 },
              { emoji: '⚡', name: 'Performance Series', desc: 'Earns 2× credits per use', price: 480 },
              { emoji: '🌟', name: 'Limited Edition', desc: 'Drop access required', price: 890 },
            ].map((p, i) => (
              <div key={i} className="flex gap-3.5 items-center p-3.5 bg-[#111] border border-white/[0.06] rounded-2xl cursor-pointer">
                <div className="w-16 h-16 rounded-xl bg-[#1A1A1A] flex items-center justify-center text-[28px] flex-shrink-0">{p.emoji}</div>
                <div className="flex-1">
                  <div className="text-[14px] font-medium mb-1">{p.name}</div>
                  <div className="text-[11px] text-g3 leading-relaxed">{p.desc}</div>
                </div>
                <div className="font-serif text-[20px] font-light">AED {p.price}</div>
              </div>
            ))}
          </div>
        )}

        {tab === 'Drop' && (
          <div className="py-4 flex flex-col gap-3">
            {brandDrops.length > 0
              ? brandDrops.map(d => (
                  <div key={d.id} className="px-5">
                    <DropCard drop={d} variant={d.status === 'live' ? 'featured' : 'list'} />
                  </div>
                ))
              : <div className="px-5 py-10 text-center text-g3 text-[13px]">No active drops right now.<br/>Follow to get notified.</div>
            }
          </div>
        )}

        {tab === 'Challenges' && (
          <div className="p-5 flex flex-col gap-3">
            {brandChallenges.map(ch => (
              <div key={ch.id} className="bg-[#111] border border-white/[0.07] rounded-2xl p-4">
                <div className="font-serif text-[18px] mb-1.5">{ch.title}</div>
                <div className="text-[12px] text-g3 leading-relaxed mb-3.5">{ch.description}</div>
                <div className="flex gap-1 mb-3.5">
                  {Array.from({ length: ch.days_total }).map((_, i) => (
                    <div key={i} className={`flex-1 h-1 rounded-sm ${i < ch.days_done ? 'bg-accent' : 'bg-white/[0.08]'}`} />
                  ))}
                </div>
                <div className="flex items-center justify-between">
                  <div className="text-[12px] text-g3">Day {ch.days_done} of {ch.days_total} · +{ch.reward_credits.toLocaleString()} cr reward</div>
                  <button className="bg-accent text-black text-[12px] font-medium px-4 py-2 rounded-xl font-sans">Active ✓</button>
                </div>
              </div>
            ))}
            {brandPlugins.map(pl => (
              <div key={pl.id} className="bg-[#111] border border-white/[0.07] rounded-2xl p-4">
                <div className="flex items-start justify-between mb-1.5">
                  <div className="font-serif text-[18px]">{pl.name}</div>
                  {pl.locked && <span className="text-[10px] text-g3 border border-white/10 rounded-lg px-2 py-0.5 flex-shrink-0 ml-2">Plugin</span>}
                </div>
                <div className="text-[12px] text-g3 leading-relaxed mb-3">{pl.description}</div>
                {pl.locked
                  ? <div className="text-[11px] text-accent">🔒 {pl.unlock_condition}</div>
                  : <button className="bg-white/[0.08] text-white text-[12px] font-medium px-4 py-2 rounded-xl font-sans">Open Plugin →</button>
                }
              </div>
            ))}
          </div>
        )}

        <div className="h-4" />
      </div>

      <BottomNav />
    </div>
  )
}
