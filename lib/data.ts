// ── MOCK DATA — replace with Supabase queries ──────────────

import type { User, Device, ActivityLog, Drop, Brand, Post, Challenge, Plugin } from '@/types'

export const currentUser: User = {
  id: 'user_1',
  username: 'wael',
  display_name: 'Wael',
  location: 'Dubai, UAE',
  avatar_emoji: '🧑',
  tier: 'gold',
  credits: 2840,
  credits_to_next: 4000,
  steps_today: 11200,
  streak_days: 18,
  drops_earned: 7,
  following_count: 4,
  created_at: '2026-01-01',
}

export const devices: Device[] = [
  { id: 'd1', name: 'Apple Health', icon: '❤️', metric: '11,200 steps · 480 cal today', connected: true, type: 'apple_health' },
  { id: 'd2', name: 'Whoop 4.0', icon: '⌚', metric: 'Recovery 82% · HRV 68ms', connected: true, type: 'whoop' },
  { id: 'd3', name: 'Garmin', icon: '🏃', metric: 'Not connected', connected: false, type: 'garmin' },
  { id: 'd4', name: 'Oura Ring', icon: '💍', metric: 'Not connected', connected: false, type: 'oura' },
]

export const activityLog: ActivityLog[] = [
  { id: 'a1', icon: '🚶', name: 'Morning walk — 6,400 steps', date: 'Today, 7:30 AM', credits: 192, type: 'walk' },
  { id: 'a2', icon: '👟', name: 'Unlocked Nike drop', date: 'Today, 10:14 AM', credits: 50, type: 'drop' },
  { id: 'a3', icon: '🏃', name: 'Afternoon run — 4,800 steps', date: 'Today, 5:00 PM', credits: 144, type: 'walk' },
  { id: 'a4', icon: '🎽', name: 'Completed Lululemon 7-day challenge', date: 'Yesterday', credits: 500, type: 'challenge' },
  { id: 'a5', icon: '💧', name: 'Evian hydration streak — Day 6', date: 'Yesterday', credits: 80, type: 'streak' },
]

export const brands: Brand[] = [
  { id: 'nike', name: 'Nike', category: 'Footwear · Fitness', emoji: '👟', bg_gradient: 'from-[#0d0d1a] to-[#1a1a3a]', followers: 142000, live_now: 2400, drops_this_month: 14, is_following: true, is_live: true, rank: 1, rank_change: 'up' },
  { id: 'whoop', name: 'Whoop', category: 'Health · Wearables', emoji: '⌚', bg_gradient: 'from-[#0a0a1a] to-[#151530]', followers: 89000, live_now: 1200, drops_this_month: 6, is_following: true, is_live: false, rank: 2, rank_change: 'same' },
  { id: 'lululemon', name: 'Lululemon', category: 'Activewear · Wellness', emoji: '🧘', bg_gradient: 'from-[#1a0a1a] to-[#2a1530]', followers: 118000, live_now: 890, drops_this_month: 9, is_following: true, is_live: false, rank: 3, rank_change: 'up' },
  { id: 'evian', name: 'Evian', category: 'Beverage · Wellness', emoji: '💧', bg_gradient: 'from-[#0a1520] to-[#0d2030]', followers: 44000, live_now: 340, drops_this_month: 4, is_following: false, is_live: false, rank: 4, rank_change: 'up' },
  { id: 'adidas', name: 'Adidas', category: 'Footwear · Sportswear', emoji: '🎽', bg_gradient: 'from-[#1a0d0d] to-[#2a1515]', followers: 136000, live_now: 760, drops_this_month: 11, is_following: false, is_live: false, rank: 5, rank_change: 'down' },
  { id: 'garmin', name: 'Garmin', category: 'Tech · Wearables', emoji: '🏃', bg_gradient: 'from-[#0a1a0a] to-[#152515]', followers: 62000, live_now: 210, drops_this_month: 3, is_following: false, is_live: false, rank: 6, rank_change: 'same' },
  { id: 'pampers', name: 'Pampers', category: 'Baby · Family', emoji: '🍼', bg_gradient: 'from-[#1a1510] to-[#251e12]', followers: 78000, live_now: 520, drops_this_month: 5, is_following: false, is_live: false, rank: 7, rank_change: 'up' },
]

export const getBrandById = (id: string) => brands.find(b => b.id === id) ?? brands[0]

export const drops: Drop[] = [
  { id: 'drop_1', brand_id: 'nike', brand_name: 'Nike', name: 'Air Max Pulse', description: 'Walkin exclusive. Walk 8,000+ steps today to unlock. 847 members qualified.', price: 620, currency: 'AED', credits_price: 6200, emoji: '👟', bg_gradient: 'from-[#111] to-[#1a1a2e]', status: 'live', unlock_steps: 8000, timer_ends: Date.now() + 2*3600*1000 + 14*60*1000, available_count: 847 },
  { id: 'drop_2', brand_id: 'lululemon', brand_name: 'Lululemon', name: 'Define Jacket 2.0', description: 'Complete the 7-day challenge to earn early access.', price: 480, currency: 'AED', credits_price: 4800, emoji: '🎽', bg_gradient: 'from-[#111] to-[#1a2e1a]', status: 'earned' },
  { id: 'drop_3', brand_id: 'whoop', brand_name: 'Whoop', name: 'Band 5.0 Exclusive', description: 'Reach Gold tier to unlock this drop.', price: 890, currency: 'AED', credits_price: 8900, emoji: '⌚', bg_gradient: 'from-[#111] to-[#2e1a1a]', status: 'locked', unlock_credits: 500, unlock_label: '500 more cr' },
  { id: 'drop_4', brand_id: 'adidas', brand_name: 'Adidas', name: 'Originals Collab', description: 'Limited collab drop. Opens at 8PM tonight.', price: 340, currency: 'AED', credits_price: 3400, emoji: '👕', bg_gradient: 'from-[#111] to-[#2e2a1a]', status: 'upcoming', unlock_label: '8PM tonight' },
  { id: 'drop_5', brand_id: 'evian', brand_name: 'Evian', name: 'Alpine Limited Bottle', description: 'Log 2L water daily for 7 days to earn this drop.', price: 45, currency: 'AED', credits_price: 450, emoji: '💧', bg_gradient: 'from-[#0a1520] to-[#0d2030]', status: 'earned' },
  { id: 'drop_6', brand_id: 'pampers', brand_name: 'Pampers', name: 'Premium Care Bundle', description: 'Stroller walk challenge. Walk with your baby for 5 days.', price: 180, currency: 'AED', credits_price: 1800, emoji: '🍼', bg_gradient: 'from-[#1a1510] to-[#251e12]', status: 'earned' },
  { id: 'drop_7', brand_id: 'garmin', brand_name: 'Garmin', name: 'Forerunner 965', description: 'Run 50km this month to unlock. 34km completed.', price: 2200, currency: 'AED', credits_price: 22000, emoji: '🏃', bg_gradient: 'from-[#0a1a0a] to-[#111]', status: 'locked', unlock_label: '16km to go' },
]

export const feedPosts: Post[] = [
  {
    id: 'post_1',
    brand: brands[0],
    type: 'reel',
    emoji: '🏃',
    bg_gradient: 'from-[#0d0d1a] to-[#1a1a3a]',
    title: 'Run the city.\nOwn the drop.',
    subtitle: '10,000 steps unlocks early access',
    caption: 'The Air Max Pulse was made for the streets. Walk in. Earn yours.',
    tags: ['#Walkin', '#AirMaxPulse', '#EarnYourWay'],
    likes: 2400,
    comments: 318,
    drop: drops[0],
  },
  {
    id: 'post_2',
    brand: brands[3],
    type: 'image',
    emoji: '💧',
    bg_gradient: 'from-[#0a1520] to-[#0d2030]',
    title: 'Stay hydrated.\nUnlock the limited edition.',
    subtitle: 'Log 2L water daily for 7 days',
    caption: 'Our limited edition alpine bottle. Available only to the most hydrated walkers.',
    tags: ['#Walkin', '#StayHydrated', '#EarnYourWay'],
    likes: 891,
    comments: 74,
    product: { name: 'Alpine Limited Edition Bottle', price: 45, currency: 'AED', credits_price: 450, emoji: '💧' },
  },
  {
    id: 'post_3',
    brand: brands[2],
    type: 'image',
    emoji: '🧘',
    bg_gradient: 'from-[#1a0a1a] to-[#2a1530]',
    title: '7 days.\n7,000 steps.\n1 jacket.',
    subtitle: 'Complete the challenge to unlock',
    caption: 'The Define Jacket 2.0. Earn it in 7 days. Day 5 of 7 — you\'re almost there.',
    tags: ['#Walkin', '#DefineJacket', '#EarnYourWay'],
    likes: 1800,
    comments: 203,
    drop: drops[1],
  },
  {
    id: 'post_4',
    brand: brands[6],
    type: 'image',
    emoji: '🍼',
    bg_gradient: 'from-[#1a1510] to-[#251e12]',
    title: 'Every walk counts.\nEven the stroller ones.',
    subtitle: 'Stroller walks earn double credits',
    caption: 'New parents walk a lot. We see you. Tag your stroller walk and earn double credits this week.',
    tags: ['#Walkin', '#PampersWalk', '#NewParents'],
    likes: 3100,
    comments: 412,
    product: { name: 'Premium Care Bundle — 3 months', price: 180, currency: 'AED', credits_price: 1800, emoji: '🍼' },
  },
]

export const challenges: Challenge[] = [
  { id: 'ch_1', brand_id: 'nike', brand_name: 'Nike', title: 'Run the City — 7 Day Challenge', description: 'Walk 10,000 steps every day for 7 days. Unlock the Nike training plugin and earn 1,000 credits.', reward_credits: 1000, days_total: 7, days_done: 5, unlocks_plugin: 'Nike Training Plan' },
  { id: 'ch_2', brand_id: 'lululemon', brand_name: 'Lululemon', title: 'Morning Flow — 14 Days', description: 'Complete a morning workout every day for 14 days. Earn the Define Jacket drop access.', reward_credits: 700, days_total: 14, days_done: 7 },
  { id: 'ch_3', brand_id: 'evian', brand_name: 'Evian', title: 'Hydration Streak', description: 'Log 2L of water daily for 7 days. Earn the Alpine Limited Bottle.', reward_credits: 350, days_total: 7, days_done: 6 },
]

export const plugins: Plugin[] = [
  { id: 'pl_1', brand_id: 'nike', name: 'Nike Training Plan', description: "Nike's AI training plan generator. Built exclusively for Walkin members. Personalised to your fitness data.", locked: true, unlock_condition: 'Complete Run the City challenge' },
  { id: 'pl_2', brand_id: 'whoop', name: 'Whoop Recovery Dashboard', description: 'Deep recovery analytics inside Walkin. Your HRV, strain, and sleep score feed directly into your credit multiplier.', locked: false },
  { id: 'pl_3', brand_id: 'lululemon', name: 'Lululemon Yoga Streak', description: 'Daily yoga prompts, pose guides, and a streak tracker. Consistency earns early collection access.', locked: false },
]

// ── CREDITS ENGINE ──────────────────────────────────────────

export const CREDITS_PER_STEP = 0.03
export const TIER_THRESHOLDS = {
  bronze: 0,
  silver: 1000,
  gold: 2500,
  platinum: 5000,
}

export function stepsToCredits(steps: number): number {
  return Math.floor(steps * CREDITS_PER_STEP)
}

export function getTier(credits: number): User['tier'] {
  if (credits >= TIER_THRESHOLDS.platinum) return 'platinum'
  if (credits >= TIER_THRESHOLDS.gold) return 'gold'
  if (credits >= TIER_THRESHOLDS.silver) return 'silver'
  return 'bronze'
}

export function getNextTierThreshold(tier: User['tier']): number {
  const map: Record<User['tier'], number> = {
    bronze: TIER_THRESHOLDS.silver,
    silver: TIER_THRESHOLDS.gold,
    gold: TIER_THRESHOLDS.platinum,
    platinum: TIER_THRESHOLDS.platinum,
  }
  return map[tier]
}

export function canUnlockDrop(drop: Drop, user: User): boolean {
  if (drop.status === 'earned') return true
  if (drop.status === 'locked' && drop.unlock_credits) {
    return user.credits >= drop.unlock_credits
  }
  if (drop.unlock_steps) {
    return user.steps_today >= drop.unlock_steps
  }
  return false
}

export function formatNumber(n: number): string {
  if (n >= 1000000) return (n / 1000000).toFixed(1) + 'M'
  if (n >= 1000) return (n / 1000).toFixed(1) + 'K'
  return n.toString()
}
