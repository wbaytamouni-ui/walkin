'use client'
import { useRouter } from 'next/navigation'
import TopNav from '@/components/TopNav'
import BottomNav from '@/components/BottomNav'
import { currentUser, brands, formatNumber } from '@/lib/data'
import clsx from 'clsx'

export default function BrandsPage() {
  const router = useRouter()
  const following = brands.filter(b => b.is_following)
  const discover = brands.filter(b => !b.is_following)

  return (
    <div className="flex flex-col h-dvh bg-black max-w-[430px] mx-auto overflow-hidden">
      <TopNav credits={currentUser.credits} />
      <div className="flex-1 overflow-y-auto scrollbar-none">
        <div className="px-5 pb-4">
          <h1 className="font-serif text-[28px] font-light tracking-[-0.5px]">Brand Worlds</h1>
        </div>

        {following.length > 0 && (
          <div className="mb-6">
            <div className="px-5 mb-3">
              <span className="text-[11px] text-g3 tracking-[1px] uppercase">Following</span>
            </div>
            <div className="px-5 flex flex-col gap-2.5">
              {following.map(brand => (
                <BrandRow key={brand.id} brand={brand} onClick={() => router.push(`/brands/${brand.id}`)} />
              ))}
            </div>
          </div>
        )}

        <div className="mb-6">
          <div className="px-5 mb-3">
            <span className="text-[11px] text-g3 tracking-[1px] uppercase">Discover brands</span>
          </div>
          <div className="px-5 flex flex-col gap-2.5">
            {discover.map(brand => (
              <BrandRow key={brand.id} brand={brand} onClick={() => router.push(`/brands/${brand.id}`)} />
            ))}
          </div>
        </div>

        <div className="h-4" />
      </div>
      <BottomNav />
    </div>
  )
}

function BrandRow({ brand, onClick }: { brand: typeof brands[0], onClick: () => void }) {
  return (
    <div onClick={onClick} className="flex items-center gap-3 bg-[#111] border border-white/[0.07] rounded-2xl p-3 cursor-pointer">
      <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-[24px] bg-gradient-to-br ${brand.bg_gradient} flex-shrink-0`}>
        {brand.emoji}
      </div>
      <div className="flex-1">
        <div className="flex items-center gap-2">
          <span className="text-[14px] font-medium">{brand.name}</span>
          {brand.is_live && (
            <span className="text-[9px] text-red-400 flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-red-400 pulse inline-block" />LIVE
            </span>
          )}
        </div>
        <div className="text-[11px] text-g3 mt-0.5">{brand.category}</div>
        <div className="flex items-center gap-3 mt-1">
          <span className="text-[10px] text-g3">{formatNumber(brand.followers)} followers</span>
          {brand.live_now > 0 && <span className="text-[10px] text-g3">{formatNumber(brand.live_now)} here now</span>}
        </div>
      </div>
      <div className="text-right flex-shrink-0">
        <div className="text-[10px] text-g3 mb-1">Rank</div>
        <div className="font-serif text-[18px] font-light">#{brand.rank}</div>
        <div className={clsx('text-[10px]', brand.rank_change === 'up' ? 'text-accent' : brand.rank_change === 'down' ? 'text-red-400' : 'text-g3')}>
          {brand.rank_change === 'up' ? '↑' : brand.rank_change === 'down' ? '↓' : '–'}
        </div>
      </div>
    </div>
  )
}
