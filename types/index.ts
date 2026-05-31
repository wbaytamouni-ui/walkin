// ── CORE TYPES ──────────────────────────────────────────────

export type UserTier = 'bronze' | 'silver' | 'gold' | 'platinum'

export interface User {
  id: string
  username: string
  display_name: string
  location: string
  avatar_emoji: string
  tier: UserTier
  credits: number
  credits_to_next: number
  steps_today: number
  streak_days: number
  drops_earned: number
  following_count: number
  created_at: string
}

export interface Device {
  id: string
  name: string
  icon: string
  metric: string
  connected: boolean
  type: 'apple_health' | 'whoop' | 'garmin' | 'oura'
}

export interface ActivityLog {
  id: string
  icon: string
  name: string
  date: string
  credits: number
  type: 'walk' | 'drop' | 'challenge' | 'streak'
}

export type DropStatus = 'live' | 'earned' | 'locked' | 'upcoming'

export interface Drop {
  id: string
  brand_id: string
  brand_name: string
  name: string
  description: string
  price: number
  currency: string
  credits_price: number
  emoji: string
  bg_gradient: string
  status: DropStatus
  unlock_steps?: number
  unlock_credits?: number
  unlock_label?: string
  timer_ends?: number // unix timestamp
  available_count?: number
}

export interface Brand {
  id: string
  name: string
  category: string
  emoji: string
  bg_gradient: string
  followers: number
  live_now: number
  drops_this_month: number
  is_following: boolean
  is_live: boolean
  rank: number
  rank_change: 'up' | 'down' | 'same'
}

export interface Post {
  id: string
  brand: Brand
  type: 'image' | 'reel'
  emoji: string
  bg_gradient: string
  title: string
  subtitle: string
  caption: string
  tags: string[]
  likes: number
  comments: number
  drop?: Drop
  product?: {
    name: string
    price: number
    currency: string
    credits_price: number
    emoji: string
  }
}

export interface Challenge {
  id: string
  brand_id: string
  brand_name: string
  title: string
  description: string
  reward_credits: number
  days_total: number
  days_done: number
  unlocks_plugin?: string
}

export interface Plugin {
  id: string
  brand_id: string
  name: string
  description: string
  locked: boolean
  unlock_condition?: string
}
