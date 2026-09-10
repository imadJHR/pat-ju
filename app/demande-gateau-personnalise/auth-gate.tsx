"use client";

import Image from "next/image";
import { ArrowUpRight, ShieldCheck, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import { SignInButton } from "@clerk/nextjs";

import { useAuth } from "@/hooks/use-auth";
import { Button } from "@/components/ui/button";

import customCakeImage from "@/public/a1.jpg";
import heroCake from "@/public/pat (1).jpg";

export function AuthGate({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth();

  return (
    <>
      {!loading && !user ? (
        <div className="auth-gate-page relative min-h-[calc(100dvh-72px)] overflow-hidden bg-[#fffaf2] text-[#34231a]">
          <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
            <div className="absolute -left-[30vw] top-[16%] h-[58vw] min-h-[520px] w-[74vw] rounded-[50%] border border-[#c7943c]/20" />
            <div className="absolute -right-[24vw] -top-[14vw] h-[72vw] min-h-[620px] w-[70vw] rounded-[50%] border border-[#c7943c]/20" />
            <div className="absolute left-[48%] top-[17%] h-2 w-2 rotate-45 border border-[#a8742a]/60" />
            <div className="absolute bottom-[18%] left-[8%] h-3 w-3 rotate-45 border border-[#a8742a]/45" />
            <div className="absolute right-[10%] top-[30%] h-56 w-56 rounded-full bg-[#e5c78f]/20 blur-3xl" />
          </div>

          <div className="relative mx-auto grid min-h-[calc(100dvh-72px)] w-full max-w-[1600px] items-center gap-12 px-5 py-12 sm:px-8 sm:py-16 lg:grid-cols-[minmax(0,.9fr)_minmax(0,1.1fr)] lg:gap-16 lg:px-12 lg:py-12 xl:px-16">
            <motion.section
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, ease: "easeOut" }}
              className="relative order-2 mx-auto w-full max-w-[540px] lg:order-1"
              aria-label="Créations personnalisées"
            >
              <div className="relative aspect-[4/5] overflow-hidden rounded-[48%_48%_12%_12%/38%_38%_12%_12%] border border-[#a8742a]/40 bg-white shadow-[0_28px_80px_rgba(76,44,24,.16)]">
                <Image
                  src={customCakeImage}
                  alt="Créations pâtissières Les Jumeaux"
                  fill
                  priority
                  className="object-cover object-center"
                  sizes="(max-width: 1024px) 86vw, 40vw"
                />
              </div>

              <div className="absolute -right-2 top-[8%] h-28 w-28 rotate-6 overflow-hidden rounded-full border border-[#a8742a]/35 bg-[#f2dfc3] shadow-[0_18px_50px_rgba(86,50,21,.14)] sm:-right-7 sm:h-36 sm:w-36">
                <Image src={heroCake} alt="Gâteau chocolat artisanal" fill className="object-cover object-[50%_68%] scale-[1.12]" sizes="144px" />
              </div>

              <div className="absolute -bottom-4 left-2 max-w-52 border border-[#a8742a]/40 bg-[#fffaf2] px-4 py-3 sm:-left-8 sm:px-5">
                <p className="font-poppins text-[9px] font-semibold uppercase tracking-[0.16em] text-[#8a622e]">Fait maison</p>
                <p className="mt-1 font-poppins text-sm font-semibold text-[#34231a]">Une création, une histoire</p>
              </div>
            </motion.section>

            <motion.section
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.12, duration: 0.7, ease: "easeOut" }}
              className="relative order-1 lg:order-2"
            >
              <div className="mb-6 inline-flex items-center gap-2.5 border border-[#b9812f]/35 bg-[#fffaf2]/85 px-4 py-2 backdrop-blur-xl sm:px-5">
                <Sparkles className="h-4 w-4 fill-[#bc812c] text-[#bc812c]" />
                <span className="font-poppins text-[10px] font-bold uppercase tracking-[0.22em] text-[#82551f] sm:text-xs">
                  Votre espace gourmand
                </span>
              </div>

              <div className="max-w-[700px] border border-[#b9812f]/25 bg-[#fffdf8]/90 p-6 shadow-[0_24px_70px_rgba(76,44,24,.1)] backdrop-blur-xl sm:p-9 lg:p-12">
                <div className="mb-7 flex h-14 w-14 items-center justify-center border border-[#b9812f]/30 bg-[#ead4af]/30 text-[#a8742a]">
                  <ShieldCheck className="h-7 w-7" />
                </div>

                <p className="font-poppins text-[10px] font-semibold uppercase tracking-[0.24em] text-[#82551f]">Presque prêt</p>
                <h1 className="mt-4 font-poppins text-[clamp(2.6rem,6vw,5.5rem)] font-extrabold uppercase leading-[0.86] tracking-[-0.07em] text-[#34231a]">
                  Connectez-vous
                  <span className="block text-[#bc812c]">pour commencer</span>
                </h1>

                <div className="mt-7 flex max-w-[360px] items-center gap-3">
                  <span className="h-px flex-1 bg-gradient-to-r from-transparent via-[#bc812c] to-[#bc812c]" />
                  <span className="text-sm text-[#bc812c]">✦</span>
                  <span className="h-px flex-1 bg-gradient-to-l from-transparent via-[#bc812c] to-[#bc812c]" />
                </div>

                <p className="mt-7 max-w-xl font-poppins text-sm leading-7 text-[#654b3c] sm:text-base sm:leading-8">
                  Connectez-vous pour envoyer votre demande et créer un gâteau unique pour votre prochain moment précieux.
                </p>

                <div className="mt-8 border-l-2 border-[#bc812c] bg-[#ead4af]/20 px-4 py-3">
                  <p className="font-poppins text-xs leading-6 text-[#725642] sm:text-sm">
                    Un compte est requis pour protéger vos demandes et vous permettre de retrouver facilement vos échanges avec notre atelier.
                  </p>
                </div>

                <SignInButton mode="modal">
                  <Button className="group mt-8 h-14 w-full rounded-none bg-[#34231a] px-6 font-poppins text-sm font-bold uppercase tracking-[0.12em] text-white shadow-lg transition-colors hover:bg-[#bc812c] sm:h-16 sm:text-base">
                    Se connecter / Créer un compte
                    <ArrowUpRight className="ml-3 h-5 w-5 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
                  </Button>
                </SignInButton>

                <p className="mt-5 font-poppins text-[10px] uppercase tracking-[0.14em] text-[#967b68]">
                  Simple, sécurisé et prêt en quelques secondes
                </p>
              </div>
            </motion.section>
          </div>
        </div>
      ) : (
        <>{children}</>
      )}
    </>
  );
}
