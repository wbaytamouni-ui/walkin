'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import type { Post } from '@/types'
import { formatNumber } from '@/lib/data'

export default function PostCard({ post }: { post: Post }) {
  const [liked, setLiked] = useState(false)
  const [following, setFollowing] = useState(post.brand.is_following)
  const router = useRouter()

  return (
    <article className="mb-0.5 bg-[#0F0F0F]">
      {/* Header */}
      <div className="flex items-center gap-2.5 px-4 py-3">
        <div
          className={`w-9 h-9 rounded-full flex items-center justify-center text-[17px] flex-shrink-0 border border-white/10 bg-gradient-to-br ${post.brand.bg_gradient} cursor-pointer`}
          onClick={() => router.push(`/brands/${post.brand.id}`)}
        >
          {post.brand.emoji}
        </div>
        <div className="flex-1 cursor-pointer" onClick={() => router.push(`/brands/${post.brand.id}`)}>
          <div className="text-[13px] font-medium">{post.brand.name}</div>
          <div className="text-[10px] text-g3 mt-0.5">{post.brand.category}</div>
        </div>
        <button
          onClick={() => setFollowing(!following)}
          className={`text-[11px] border rounded-xl px-3 py-1 transition-all ${
            following
              ? 'text-g3 border-white/10'
              : 'text-accent border-accent/30'
          }`}
        >
          {following ? 'Following' : '+ Follow'}
        </button>
      </div>

      {/* Media */}
      <div
        className={`w-full flex items-center justify-center relative overflow-hidden bg-gradient-to-br ${post.brand.bg_gradient} cursor-pointer ${
          post.type === 'reel' ? 'aspect-[9/16] max-h-[420px]' : 'aspect-square'
        }`}
        onClick={() => router.push(`/brands/${post.brand.id}`)}
      >
        <span className="text-[80px]">{post.emoji}</span>
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/70" />
        {post.type === 'reel' && (
          <div className="absolute w-[52px] h-[52px] rounded-full bg-white/15 backdrop-blur-md flex items-center justify-center text-[20px]">▶</div>
        )}
        <div className="absolute bottom-3 left-3.5 right-3.5">
          <div className="font-serif text-[22px] font-light leading-[1.15] whitespace-pre-line">{post.title}</div>
          <div className="text-[11px] text-white/60 mt-1">{post.subtitle}</div>
        </div>
      </div>

      {/* Actions */}
      <div className="flex items-center px-4 py-2.5 gap-4">
        <button
          onClick={() => setLiked(!liked)}
          className="flex items-center gap-1.5 text-[12px] text-g3"
        >
          <span className="text-[18px]">{liked ? '❤️' : '🤍'}</span>
          {formatNumber(post.likes + (liked ? 1 : 0))}
        </button>
        <button className="flex items-center gap-1.5 text-[12px] text-g3">
          <span className="text-[18px]">💬</span>
          {formatNumber(post.comments)}
        </button>
        <button className="flex items-center gap-1.5 text-[12px] text-g3">
          <span className="text-[18px]">↗</span>
        </button>
        <button
          onClick={() => router.push(`/brands/${post.brand.id}`)}
          className="ml-auto flex items-center gap-1.5 text-[12px] text-g3"
        >
          <span className="text-[14px]">{post.brand.emoji}</span>
          {post.brand.name} →
        </button>
      </div>

      {/* Caption */}
      <div className="px-4 pb-2.5 text-[13px] text-g2 leading-relaxed">
        <span className="text-white font-medium">{post.brand.name}</span>{' '}
        {post.caption}{' '}
        {post.tags.map(t => <span key={t} className="text-accent">{t} </span>)}
      </div>

      {/* Drop alert */}
      {post.drop && post.drop.status === 'live' && (
        <div
          onClick={() => router.push(`/brands/${post.brand.id}`)}
          className="mx-4 mb-3.5 bg-gradient-to-br from-[#141A05] to-[#0F150A] border border-accent/20 rounded-xl p-3 flex items-center gap-2.5 cursor-pointer"
        >
          <div className="w-[7px] h-[7px] rounded-full bg-accent pulse flex-shrink-0" />
          <div className="flex-1">
            <div className="text-[12px] font-medium text-white">Drop is live — expires soon</div>
            <div className="text-[11px] text-g3 mt-0.5">Walk {(post.drop.unlock_steps ?? 0).toLocaleString()} steps today to unlock</div>
          </div>
          <span className="text-accent text-[14px]">→</span>
        </div>
      )}

      {/* Product chip */}
      {post.product && (
        <div className="mx-4 mb-3.5 bg-[#161616] border border-white/[0.08] rounded-xl flex items-center gap-3 px-3.5 py-2.5 cursor-pointer">
          <span className="text-[24px]">{post.product.emoji}</span>
          <div className="flex-1">
            <div className="text-[13px] font-medium">{post.product.name}</div>
            <div className="text-[11px] text-g3 mt-0.5">{post.product.currency} {post.product.price} · or {post.product.credits_price.toLocaleString()} credits</div>
          </div>
          <button className="bg-white text-black text-[11px] font-medium px-3.5 py-1.5 rounded-lg flex-shrink-0 font-sans">
            Shop
          </button>
        </div>
      )}
    </article>
  )
}
