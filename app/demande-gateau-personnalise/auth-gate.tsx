"use client";

import Image from "next/image";
import { ArrowUpRight, Check, ShieldCheck } from "@/components/brand-icons";
import { motion } from "framer-motion";
import { SignInButton } from "@clerk/nextjs";

import { useAuth } from "@/hooks/use-auth";
import { Button } from "@/components/ui/button";
import customCakeImage from "@/public/a1.jpg";
import recruitmentImage from "@/public/a2.jpg";

export function AuthGate({ children, variant = "custom-cake" }: { children: React.ReactNode; variant?: "custom-cake" | "recruitment" }) {
  const { user, loading } = useAuth();
  const isRecruitment = variant === "recruitment";
  const image = isRecruitment ? recruitmentImage : customCakeImage;
  const imageAlt = isRecruitment ? "Coffret de pâtisseries Les Jumeaux" : "Créations pâtissières personnalisées Les Jumeaux";
  const eyebrow = isRecruitment ? "Votre candidature" : "Votre espace gourmand";
  const titleAccent = isRecruitment ? "pour postuler" : "pour commencer";
  const description = isRecruitment
    ? "Un compte est nécessaire pour protéger votre candidature et vous permettre de retrouver facilement les informations liées à votre demande."
    : "Un compte est nécessaire pour protéger votre demande de gâteau personnalisé et vous permettre de suivre les échanges avec notre atelier.";
  const benefits = isRecruitment
    ? ["Envoyez votre candidature en toute simplicité", "Retrouvez la confirmation de votre envoi", "Recevez les nouvelles de notre équipe recrutement"]
    : ["Envoyez votre demande en toute sécurité", "Retrouvez facilement vos échanges", "Recevez la confirmation de notre atelier"];

  return (
    <>
      {!loading && !user ? (
        <main className="auth-gate-page min-h-[calc(100dvh-72px)] bg-[#fffaf2] px-5 py-8 text-[#34231a] sm:px-8 sm:py-12 lg:px-12 lg:py-16 xl:px-16">
          <div className="mx-auto grid min-h-[calc(100dvh-200px)] w-full max-w-[1500px] overflow-hidden border border-[#b9812f]/45 bg-[#fffaf2] lg:grid-cols-[46%_54%]">
            <motion.section
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.55 }}
              className="relative min-h-[300px] overflow-hidden bg-[#f1eee9] sm:min-h-[430px] lg:min-h-[650px]"
              aria-label="Créations personnalisées"
            >
              <Image
                src={image}
                alt={imageAlt}
                fill
                priority
                className="object-cover object-center"
                sizes="(max-width: 1024px) 100vw, 46vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#34231a]/45 via-transparent to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-5 text-white sm:p-8">
                <p className="font-poppins text-[10px] font-bold uppercase tracking-[0.2em] text-[#f2d79d]">Création artisanale</p>
                <p className="mt-2 max-w-sm font-poppins text-lg font-semibold leading-snug sm:text-2xl">Une idée personnelle, réalisée avec le savoir-faire Les Jumeaux.</p>
              </div>
            </motion.section>

            <motion.section
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.08, duration: 0.55 }}
              className="flex flex-col justify-center p-6 sm:p-10 lg:p-12 xl:p-16"
            >
              <div className="flex h-12 w-12 items-center justify-center border border-[#b9812f]/40 bg-[#ead4af]/30 text-[#a8742a]">
                <ShieldCheck className="h-6 w-6" />
              </div>
              <p className="mt-7 font-poppins text-[10px] font-semibold uppercase tracking-[0.22em] text-[#95672c]">
                {eyebrow}
              </p>
              <h1 className="mt-4 max-w-3xl font-poppins text-[clamp(2.5rem,6vw,5.7rem)] font-extrabold uppercase leading-[0.88] tracking-[-0.065em] text-[#34231a]">
                Connectez-vous
                <span className="block text-[#b47720]">{titleAccent}</span>
              </h1>
              <p className="mt-6 max-w-xl font-poppins text-sm leading-7 text-[#6f5546] sm:text-base sm:leading-8">
                {description}
              </p>

              <ul className="mt-7 grid gap-3 border-y border-[#b9812f]/25 py-5">
                {benefits.map((benefit) => (
                  <li key={benefit} className="flex items-center gap-3 font-poppins text-xs text-[#735c4d] sm:text-sm">
                    <Check className="h-4 w-4 shrink-0 text-[#b47720]" />
                    {benefit}
                  </li>
                ))}
              </ul>

              <SignInButton mode="modal">
                <Button className="group mt-7 h-14 w-full rounded-none border border-[#34231a] bg-[#34231a] px-5 font-poppins text-xs font-bold uppercase tracking-[0.11em] text-white shadow-none transition-colors hover:border-[#b47720] hover:bg-[#b47720] sm:w-fit sm:px-8">
                  Se connecter / Créer un compte
                  <ArrowUpRight className="ml-3 h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </Button>
              </SignInButton>

              <p className="mt-4 font-poppins text-[9px] uppercase tracking-[0.13em] text-[#967b68]">
                Connexion simple et sécurisée
              </p>
            </motion.section>
          </div>
        </main>
      ) : (
        <>{children}</>
      )}
    </>
  );
}
