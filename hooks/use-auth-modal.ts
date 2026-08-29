"use client"

import { create } from "zustand"

interface AuthModalState {
  open: boolean
  openModal: () => void
  closeModal: () => void
  setOpen: (v: boolean) => void
}

export const useAuthModal = create<AuthModalState>((set) => ({
  open: false,
  openModal: () => set({ open: true }),
  closeModal: () => set({ open: false }),
  setOpen: (v) => set({ open: v }),
}))
