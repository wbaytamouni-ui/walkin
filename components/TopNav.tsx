'use client'
import { useRouter } from 'next/navigation'

interface TopNavProps {
  showBack?: boolean
  showCredits?: boolean
  credits?: number
  right?: React.ReactNode
}

export default function TopNav({ showBack, showCredits = true, credits = 2840, right }: TopNavProps) {
  const router = useRouter()
  return (
    <header className="h-[60px] flex items-center justify-between px-5 flex-shrink-0 z-10">
      {showBack ? (
        <button
          onClick={() => router.back()}
          className="w-[34px] h-[34px] rounded-full border border-white/10 flex items-center justify-center text-sm"
        >←</button>
      ) : (
        <span className="font-serif text-[22px] tracking-[-0.5px]">
          Walkin<span className="text-accent">.</span>
        </span>
      )}
      <div className="flex items-center gap-2.5">
        {right}
        {showCredits && (
          <button
            onClick={() => router.push('/profile')}
            className="bg-accent text-black text-[11px] font-medium px-3 py-[5px] rounded-full tracking-[0.2px]"
          >
            {credits.toLocaleString()} cr
          </button>
        )}
      </div>
    </header>
  )
}
