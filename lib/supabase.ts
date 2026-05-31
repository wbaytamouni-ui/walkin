// ── SUPABASE CLIENT ─────────────────────────────────────────
// When you deploy, add these to your .env.local:
//   NEXT_PUBLIC_SUPABASE_URL=your_project_url
//   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key

import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL ?? ''
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? ''

// Only create client if env vars are set (safe for local dev without Supabase)
export const supabase = supabaseUrl && supabaseAnonKey
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null

// ── DATABASE HELPERS ─────────────────────────────────────────
// These replace the mock data in lib/data.ts once you connect Supabase

export async function getUser(userId: string) {
  if (!supabase) return null
  const { data } = await supabase
    .from('users')
    .select('*')
    .eq('id', userId)
    .single()
  return data
}

export async function updateCredits(userId: string, newCredits: number) {
  if (!supabase) return null
  const { data } = await supabase
    .from('users')
    .update({ credits: newCredits })
    .eq('id', userId)
  return data
}

export async function getDrops() {
  if (!supabase) return []
  const { data } = await supabase
    .from('drops')
    .select('*, brands(*)')
    .order('created_at', { ascending: false })
  return data ?? []
}

export async function getFeedPosts(userId: string, type: 'following' | 'discover') {
  if (!supabase) return []
  if (type === 'following') {
    const { data: follows } = await supabase
      .from('follows')
      .select('brand_id')
      .eq('user_id', userId)
    const brandIds = (follows ?? []).map((f: { brand_id: string }) => f.brand_id)
    if (brandIds.length === 0) return []
    const { data } = await supabase
      .from('posts')
      .select('*, brands(*)')
      .in('brand_id', brandIds)
      .order('created_at', { ascending: false })
    return data ?? []
  }
  const { data } = await supabase
    .from('posts')
    .select('*, brands(*)')
    .order('created_at', { ascending: false })
    .limit(20)
  return data ?? []
}

export async function syncSteps(userId: string, steps: number) {
  if (!supabase) return null
  const { stepsToCredits } = await import('./data')
  const credits = stepsToCredits(steps)
  const { data } = await supabase
    .from('users')
    .update({ steps_today: steps, credits })
    .eq('id', userId)
  return data
}
