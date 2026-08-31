"use client";

import { useUser, useAuth as useClerkAuth, useClerk } from "@clerk/nextjs";
import { useCallback } from "react";
import { toAuthUser, type AuthUser } from "@/lib/clerk-user";

/**
 * Drop-in replacement for the old `useAuth` (zustand) hook.
 * Components that previously did `const { user, loading, fetchMe } = useAuth()`
 * keep working. Clerk manages session/loading internally.
 */
export function useAuth() {
  const { user, isLoaded } = useUser();
  const clerkAuth = useClerkAuth();
  const { isSignedIn } = clerkAuth;

  const loading = !isLoaded;
  const authUser: AuthUser | null = user ? toAuthUser(user) : null;

  // Kept for API compatibility with old code paths. With Clerk the user is
  // already loaded via `useUser`, but some components call fetchMe() on mount.
  const fetchMe = useCallback(async () => authUser, [authUser]);
  const refresh = fetchMe;

  return {
    user: authUser,
    loading,
    isSignedIn,
    fetchMe,
    refresh,
    // No-op setters kept for API compatibility (state lives in Clerk).
    setUser: (_u: AuthUser | null) => {},
    setLoading: (_v: boolean) => {},
  };
}

export type { AuthUser };

// Re-export useClerk so callers needing the raw Clerk instance can grab it.
export { useClerk };
