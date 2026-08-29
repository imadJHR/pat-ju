"use client";

import { useAuth } from "@/hooks/use-auth";
import { useAuthModal } from "@/hooks/use-auth-modal";
import { Button } from "@/components/ui/button";
import { ShieldCheck, UserCircle2 } from "lucide-react";
import { motion } from "framer-motion";
import { AuthModal } from "@/components/auth/auth-modal";
import { MoroccanDivider } from "@/components/moroccan-divider";
import Link from "next/link";

export function AuthGate({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth();
  const { openModal } = useAuthModal();

  return (
    <>
      <AuthModal />
      {!loading && (!user || !user.verified) ? (
        <div className="min-h-screen bg-white relative overflow-x-hidden">
          <div className="absolute left-0 top-0 h-64 w-64 sm:h-96 sm:w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#cbad8c]/10 blur-3xl" />
          <div className="absolute right-0 bottom-0 h-64 w-64 sm:h-96 sm:w-96 translate-x-1/2 translate-y-1/2 rounded-full bg-[#cbad8c]/10 blur-3xl" />

          <header className="relative z-30 pt-20 sm:pt-24 lg:pt-28 pb-6 sm:pb-8">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
              <nav className="mb-6 sm:mb-8 flex flex-wrap items-center gap-2 font-poppins text-xs sm:text-sm text-neutral-600">
                <Link href="/" className="transition-colors hover:text-[#cbad8c]">Accueil</Link>
                <span>/</span>
                <span className="font-medium text-[#cbad8c]">Gâteau Personnalisé</span>
              </nav>
            </div>
          </header>

          <main className="container mx-auto px-4 sm:px-6 lg:px-8 pb-12 sm:pb-16 relative z-10">
            <div className="max-w-2xl mx-auto">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="rounded-3xl border border-[#cbad8c]/20 bg-white p-8 sm:p-10 text-center shadow-sm"
              >
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#cbad8c]/10">
                  <ShieldCheck className="h-8 w-8 text-[#cbad8c]" />
                </div>
                <h1 className="font-great-vibes text-4xl sm:text-5xl text-[#cbad8c] mt-4">
                  Presque !
                </h1>
                <p className="font-playfair text-lg sm:text-xl text-neutral-900 mt-2">
                  Connectez-vous pour envoyer votre demande
                </p>
                <MoroccanDivider className="my-6" />
                <p className="font-poppins text-sm text-neutral-600 leading-relaxed">
                  Pour éviter les demandes abusives, un compte vérifié est requis avant d&apos;accéder au formulaire.
                  Inscription rapide avec code reçu par email.
                </p>
                <Button
                  onClick={openModal}
                  className="mt-6 w-full rounded-full bg-gradient-to-r from-[#cbad8c] to-[#b89968] font-poppins font-semibold text-white shadow-md hover:opacity-90 h-12"
                >
                  <UserCircle2 className="mr-2 h-5 w-5" />
                  Se connecter / Créer un compte
                </Button>
              </motion.div>
            </div>
          </main>
        </div>
      ) : (
        <>{children}</>
      )}
    </>
  );
}
