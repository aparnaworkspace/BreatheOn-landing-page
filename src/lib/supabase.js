import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

// Dev visibility: log configuration status without exposing full secrets
if (import.meta.env.DEV) {
  const maskedKey = supabaseAnonKey
    ? `${String(supabaseAnonKey).slice(0, 6)}...${String(supabaseAnonKey).slice(-4)}`
    : '(missing)'
  // eslint-disable-next-line no-console
  console.log('[Supabase] URL:', supabaseUrl || '(missing)')
  // eslint-disable-next-line no-console
  console.log('[Supabase] ANON KEY:', maskedKey)
}

function createMockSupabase() {
  // Minimal mock that mirrors the chained API used in the app
  const notConfiguredError = new Error('Supabase is not configured. Set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY in your .env.')
  return {
    from() {
      return {
        insert() {
          return {
            select() {
              return Promise.resolve({ data: null, error: notConfiguredError })
            },
          }
        },
        select() {
          return Promise.resolve({ data: null, error: notConfiguredError })
        },
      }
    },
  }
}

let supabaseClient
if (!supabaseUrl || !supabaseAnonKey) {
  // eslint-disable-next-line no-console
  console.warn('[Supabase] Missing environment variables. Falling back to mock client.\n  Expected VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY in .env')
  supabaseClient = createMockSupabase()
} else {
  supabaseClient = createClient(supabaseUrl, supabaseAnonKey)
}

export const supabase = supabaseClient

