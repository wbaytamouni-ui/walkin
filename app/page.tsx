'use client'
import { useState } from 'react'
import TopNav from '@/components/TopNav'
import BottomNav from '@/components/BottomNav'
import PostCard from '@/components/PostCard'
import DropCard from '@/components/DropCard'
import { currentUser, feedPosts, brands, drops } from '@/lib/data'
import { useRouter } from 'next/navigation'

const categories = ['All', 'Fashion', 'Fitness', 'Food & Drink', 'Baby', 'Tech', 'Wellness']

export default function FeedPage() {
  const [feedTab, setFeedTab] = useState<'following' | 'discover'>('following')
  const [category, setCategory] = useState('All')
  const router = useRouter()
  const newDrops = drops.slice(0, 5)

  return (
    <div className="flex flex-col h-dvh bg-black max-w-[430px] mx-auto overflow-hidden">
      <TopNav credits={currentUser.credits} right={
        <button className="w-[34px] h-[34px] rounded-full border border-white/10 flex items-center justify-center text-sm">🔔</button>
      } />

      {/* Stories */}
      <div className="flex gap-3 px-5 pb-4 overflow-x-auto scrollbar-none flex-shrink-0">
        {brands.filter(b => b.is_following).concat(brands.filter(b => !b.is_following)).slice(0,7).map(brand => (
          <button key={brand.id} onClick={() => router.push(`/brands/${brand.id}`)} className="flex flex-col items-center gap-1.5 flex-shrink-0">
            <div className="w-[58px] h-[58px] rounded-full bg-gradient-to-br from-accent to-[#8BC34A] p-0.5">
              <div className={`w-full h-full rounded-full bg-black flex items-center justify-center text-[24px] border-2 border-black bg-gradient-to-br ${brand.bg_gradient}`}>
                {brand.emoji}
              </div>
            </div>
            <span className="text-[10px] text-g3 max-w-[58px] text-center overflow-hidden text-ellipsis whitespace-nowrap">{brand.name}</span>
          </button>
        ))}
      </div>

      {/* Feed toggle */}
      <div className="flex px-5 pb-4 flex-shrink-0">
        {(['following','discover'] as const).map(tab => (
          <button
            key={tab}
            onClick={() => setFeedTab(tab)}
            className={`flex-1 text-center py-2 text-[12px] tracking-[0.5px] capitalize transition-all border-b-[1.5px] ${
              feedTab === tab
                ? 'text-white border-accent'
                : 'text-g3 border-white/[0.08]'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Scrollable feed */}
      <div className="flex-1 overflow-y-auto scrollbar-none">

        {/* New Drops */}
        <div className="px-5 mb-5">
          <div className="flex items-baseline justify-between mb-3">
            <h2 className="font-serif text-xl tracking-[-0.3px]">New Drops</h2>
            <button onClick={() => router.push('/drops')} className="text-[11px] text-g3">See all →</button>
          </div>
          <div className="flex gap-2.5 overflow-x-auto scrollbar-none">
            {newDrops.map(drop => (
              <button key={drop.id} onClick={() => router.push(`/brands/${drop.brand_id}`)} className="flex-shrink-0 w-[130px] text-left">
                <div className={`w-[130px] h-[150px] rounded-xl flex items-center justify-center text-[40px] bg-gradient-to-br ${drop.bg_gradient} relative mb-2 ${drop.status === 'locked' || drop.status === 'upcoming' ? 'opacity-60' : ''}`}>
                  {drop.emoji}
                  <span className={`absolute top-2 left-2 text-[9px] font-medium px-1.5 py-0.5 rounded-md ${
                    drop.status === 'live' ? 'bg-red-500 text-white' :
                    drop.status === 'earned' ? 'bg-accent text-black' :
                    'bg-white/12 text-g2'
                  }`}>
                    {drop.status === 'live' ? '● LIVE' : drop.status === 'earned' ? 'NEW' : drop.unlock_label ?? 'Soon'}
                  </span>
                </div>
                <div className="text-[10px] text-g3 uppercase tracking-[0.5px] mb-0.5">{drop.brand_name}</div>
                <div className="text-[13px] font-medium mb-0.5">{drop.name}</div>
                <div className="text-[12px] text-g3">{drop.currency} {drop.price}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Category filter */}
        <div className="flex gap-2 px-5 mb-4 overflow-x-auto scrollbar-none">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`flex-shrink-0 px-4 py-1.5 rounded-full text-[12px] border transition-all whitespace-nowrap ${
                category === cat
                  ? 'bg-white text-black border-white'
                  : 'text-g3 border-white/12'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Posts */}
        {feedPosts.map(post => (
          <PostCard key={post.id} post={post} />
        ))}

        <div className="h-4" />
      </div>

      <BottomNav />
    </div>
  )
}
