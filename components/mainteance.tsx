"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ArrowUpRight, Instagram } from "@/components/brand-icons";
import { motion } from "framer-motion";
import { CopyrightYear } from "@/components/copyright-year";

import heroCake from "@/public/pat (1).jpg";
import heroTart from "@/public/pat (20).jpg";
import heroSlice from "@/public/pat (45).jpg";

export default function MaintenancePage() {
  const [dots, setDots] = useState("");

  useEffect(() => {
    const interval = window.setInterval(() => {
      setDots((current) => (current.length >= 3 ? "" : `${current}.`));
    }, 650);

    return () => window.clearInterval(interval);
  }, []);

  return (
    <main className="maintenance-page relative isolate min-h-[100dvh] overflow-hidden bg-[#fffaf2] text-[#34231a]">
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="absolute -left-[26vw] top-[22%] h-[56vw] min-h-[540px] w-[72vw] rounded-[50%] border border-[#c7943c]/25" />
        <div className="absolute -right-[22vw] -top-[12vw] h-[74vw] min-h-[620px] w-[68vw] rounded-[50%] border border-[#c7943c]/20" />
        <div className="absolute left-[53%] top-[15%] h-2 w-2 rotate-45 border border-[#a8742a]/60" />
        <div className="absolute bottom-[14%] left-[8%] h-3 w-3 rotate-45 border border-[#a8742a]/45" />
        <div className="absolute right-[9%] top-[31%] h-40 w-40 rounded-full bg-[#e5c78f]/20 blur-3xl" />
        <div className="absolute bottom-[-10%] left-[28%] h-72 w-72 rounded-full bg-[#ead4af]/30 blur-3xl" />
      </div>

      <div className="relative mx-auto flex min-h-[100dvh] w-full max-w-[1600px] flex-col px-5 py-5 sm:px-8 sm:py-7 lg:px-12 lg:py-8 xl:px-16">
        <div className="flex items-center justify-between gap-4 border-b border-[#b9812f]/25 pb-5 sm:pb-6">
          <div className="flex items-center gap-3">
            <span className="relative h-12 w-12 shrink-0 sm:h-14 sm:w-14">
              <Image src="/logo.png" alt="Les Jumeaux" fill priority className="object-contain" sizes="56px" />
            </span>
            <span className="font-poppins text-[10px] font-bold uppercase leading-[1.15] tracking-[0.12em] text-[#34231a] sm:text-[11px]">
              Pâtisserie
              <br />
              Les Jumeaux
            </span>
          </div>
          <div className="flex items-center gap-2 font-poppins text-[9px] font-semibold uppercase tracking-[0.16em] text-[#8a622e] sm:text-[10px]">
            <span className="h-2 w-2 rounded-full bg-[#bc812c] shadow-[0_0_0_5px_rgba(188,129,44,.12)]" />
            Maintenance en cours
          </div>
        </div>

        <div className="grid flex-1 items-center gap-12 py-12 sm:py-16 lg:grid-cols-[minmax(0,1.12fr)_minmax(320px,.88fr)] lg:gap-8 lg:py-10 xl:gap-16">
          <section className="relative z-10 flex flex-col justify-center">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="mb-5 font-poppins text-[10px] font-semibold uppercase tracking-[0.24em] text-[#82551f] sm:text-xs"
            >
              Pâtisserie & boulangerie à Casablanca
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.12, duration: 0.75, ease: "easeOut" }}
              className="lj-display-heading max-w-[820px] font-poppins text-[clamp(3.3rem,10vw,8.8rem)] font-extrabold uppercase text-[#34231a]"
            >
              Douceurs
              <span className="block text-[#bc812c]">en préparation</span>
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, scaleX: 0.5 }}
              animate={{ opacity: 1, scaleX: 1 }}
              transition={{ delay: 0.38, duration: 0.65 }}
              className="mt-8 flex max-w-[390px] origin-left items-center gap-3"
            >
              <span className="h-px flex-1 bg-gradient-to-r from-transparent via-[#bc812c] to-[#bc812c]" />
              <span className="text-sm text-[#bc812c]">✦</span>
              <span className="h-px flex-1 bg-gradient-to-l from-transparent via-[#bc812c] to-[#bc812c]" />
            </motion.div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.55, duration: 0.75 }}
              className="mt-7 max-w-[530px] font-poppins text-sm leading-7 text-[#654b3c] sm:text-base"
            >
              Nous préparons une nouvelle expérience en ligne, aussi généreuse et raffinée que nos créations. Le site revient très bientôt
              <span aria-hidden="true">{dots}</span>
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.75, duration: 0.65 }}
              className="mt-9 flex flex-col items-start gap-5 sm:flex-row sm:items-center sm:gap-8"
            >
              <a
                href="https://www.instagram.com/patisserielesjumeaux/"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex min-h-12 items-center gap-5 border-b-2 border-[#34231a] pb-2 font-poppins text-xs font-bold uppercase tracking-[0.14em] text-[#34231a] transition-colors hover:border-[#bc812c] hover:text-[#bc812c]"
              >
                Suivre nos créations
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
              </a>
              <span className="font-poppins text-[10px] font-semibold uppercase tracking-[0.14em] text-[#9a6828]">
                Casablanca · à très bientôt
              </span>
            </motion.div>
          </section>

          <section className="relative mx-auto flex w-full max-w-[510px] items-center justify-center lg:max-w-none" aria-label="Création pâtissière">
            <motion.div
              initial={{ opacity: 0, y: 22, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ delay: 0.2, duration: 0.9, ease: "easeOut" }}
              className="relative aspect-[4/5] w-full max-w-[430px] overflow-hidden rounded-[48%_48%_12%_12%/38%_38%_12%_12%] border border-[#a8742a]/40 bg-white shadow-[0_28px_80px_rgba(76,44,24,.16)]"
            >
              <Image
                src={heroCake}
                alt="Gâteau chocolat artisanal Les Jumeaux"
                fill
                priority
                className="object-cover object-[50%_68%] scale-[1.1]"
                sizes="(max-width: 1024px) 82vw, 34vw"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: -12, rotate: -10 }}
              animate={{ opacity: 1, y: 0, rotate: -6 }}
              transition={{ delay: 0.55, duration: 0.7 }}
              className="absolute -left-1 top-[3%] h-28 w-28 overflow-hidden rounded-full border border-[#a8742a]/35 bg-[#f2dfc3] shadow-[0_18px_50px_rgba(86,50,21,.14)] sm:-left-7 sm:h-36 sm:w-36"
            >
              <Image src={heroTart} alt="Tarte artisanale" fill className="object-cover scale-[1.5]" sizes="144px" />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16, rotate: 2 }}
              animate={{ opacity: 1, y: 0, rotate: 6 }}
              transition={{ delay: 0.7, duration: 0.7 }}
              className="absolute -bottom-2 -right-1 h-24 w-36 overflow-hidden rounded-[48%] border border-[#a8742a]/35 bg-white shadow-[0_18px_50px_rgba(86,50,21,.12)] sm:-right-5 sm:h-32 sm:w-48"
            >
              <Image src={heroSlice} alt="Pâtisserie au chocolat" fill className="object-cover scale-[1.28]" sizes="192px" />
            </motion.div>

            <div className="absolute -bottom-5 left-2 max-w-48 border border-[#a8742a]/40 bg-[#fffaf2] px-4 py-3 sm:-left-8 sm:px-5">
              <p className="font-poppins text-[9px] font-semibold uppercase tracking-[0.16em] text-[#8a622e]">Créations Les Jumeaux</p>
              <p className="mt-1 font-poppins text-sm font-semibold text-[#34231a]">Chaque jour, avec passion</p>
            </div>
          </section>
        </div>

        <div className="flex flex-col gap-4 border-t border-[#b9812f]/25 pt-5 font-poppins text-[9px] uppercase tracking-[0.14em] text-[#826653] sm:flex-row sm:items-center sm:justify-between">
          <p><CopyrightYear /> Pâtisserie Les Jumeaux</p>
          <a
            href="https://www.instagram.com/patisserielesjumeaux/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 transition-colors hover:text-[#a66b1f]"
          >
            <Instagram className="h-3.5 w-3.5" />
            @patisserielesjumeaux
          </a>
        </div>
      </div>
    </main>
  );
}
