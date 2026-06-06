import { useState, useEffect } from 'react'
import { ensureGuestSession } from '@/lib/supabase'
import type { User } from '@supabase/supabase-js'

export function useAuth() {
  const [user, setUser]       = useState<User | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError]     = useState<string | null>(null)

  useEffect(() => {
    ensureGuestSession()
      .then(setUser)
      .catch(e => setError(e.message))
      .finally(() => setLoading(false))
  }, [])

  return { user, loading, error }
}
