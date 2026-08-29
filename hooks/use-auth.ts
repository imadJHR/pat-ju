"use client"

import { create } from "zustand"
import { persist } from "zustand/middleware"

export interface AuthUser {
  id: string
  firstName: string
  lastName: string
  email: string
  phone: string
  verified: boolean
}

interface AuthState {
  user: AuthUser | null
  loading: boolean
  setUser: (user: AuthUser | null) => void
  setLoading: (v: boolean) => void
  fetchMe: () => Promise<AuthUser | null>
  logout: () => Promise<void>
  refresh: () => Promise<void>
}

export const useAuth = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      loading: true,

      setUser: (user) => set({ user }),
      setLoading: (v) => set({ loading: v }),

      fetchMe: async () => {
        set({ loading: true })
        try {
          const res = await fetch("/api/auth/me", { cache: "no-store" })
          const data = await res.json()
          if (data.user) {
            set({ user: data.user, loading: false })
            return data.user as AuthUser
          }
          set({ user: null, loading: false })
          return null
        } catch {
          set({ user: null, loading: false })
          return null
        }
      },

      logout: async () => {
        try {
          await fetch("/api/auth/logout", { method: "POST" })
        } catch {
          /* ignore */
        }
        set({ user: null })
      },

      refresh: async () => {
        await get().fetchMe()
      },
    }),
    {
      name: "lj-auth",
      partialize: (s) => ({ user: s.user }),
    }
  )
)
