"use client"

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog"
import { AuthPanel } from "./auth-panel"
import { useAuthModal } from "@/hooks/use-auth-modal"
import { useAuth } from "@/hooks/use-auth"

export function AuthModal() {
  const { open, setOpen } = useAuthModal()
  const { user } = useAuth()

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="sm:max-w-md rounded-2xl border border-[#cbad8c]/20 bg-white p-6">
        <DialogHeader>
          <DialogTitle className="sr-only">Compte Les Jumeaux</DialogTitle>
          <DialogDescription className="sr-only">
            Connexion ou création de compte requise pour commander
          </DialogDescription>
        </DialogHeader>
        <AuthPanel
          onVerified={() => setOpen(false)}
          onClose={() => setOpen(false)}
        />
        {/* user is set; the parent will re-render to show the checkout form */}
        {user?.verified && null}
      </DialogContent>
    </Dialog>
  )
}
