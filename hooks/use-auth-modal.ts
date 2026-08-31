"use client";

import { useClerk } from "@clerk/nextjs";

/**
 * Drop-in replacement for the old `useAuthModal` zustand store.
 * `openModal()` now opens Clerk's sign-in modal; `closeModal()` closes it.
 */
export function useAuthModal() {
  const { openSignIn, closeSignIn } = useClerk();

  return {
    open: false,
    openModal: () => openSignIn(),
    closeModal: () => closeSignIn?.(),
    setOpen: (v: boolean) => (v ? openSignIn() : closeSignIn?.()),
  };
}
