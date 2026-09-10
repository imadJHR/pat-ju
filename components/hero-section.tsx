"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import heroCake from "@/public/pat (1).jpg";
import heroTart from "@/public/pat (20).jpg";
import heroSlice from "@/public/pat (45).jpg";

export function HeroSection() {
  return (
    <section
      id="home"
      aria-label="Pâtisserie Les Jumeaux"
      className="relative isolate min-h-[calc(100dvh-72px)] overflow-hidden border-b border-[#a8742a]/35 bg-[#fffaf2]"
    >
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="absolute -left-[18vw] top-[12%] h-[38vw] min-h-72 w-[55vw] rounded-[50%] border border-[#c7943c]/25" />
        <div className="absolute -right-[18vw] top-[8%] h-[70vw] min-h-[520px] w-[62vw] rounded-[50%] border border-[#c7943c]/20" />
        <div className="absolute left-[43%] top-[18%] h-2 w-2 rotate-45 border border-[#a8742a]/60" />
        <div className="absolute bottom-[18%] left-[8%] h-3 w-3 rotate-45 border border-[#a8742a]/45" />
      </div>

      <div className="relative mx-auto grid min-h-[calc(100dvh-72px)] w-full max-w-[1600px] grid-cols-1 items-center px-5 py-12 sm:px-8 sm:py-16 lg:grid-cols-[minmax(0,1.35fr)_minmax(280px,.65fr)] lg:px-12 lg:py-10 xl:px-16">
        <div className="relative z-10 flex min-h-[520px] flex-col justify-center lg:min-h-[650px]">
          <p className="mb-5 font-poppins text-[11px] font-semibold uppercase tracking-[0.24em] text-[#82551f] sm:text-xs">
            Maison artisanale à Casablanca
          </p>

          <h1 className="max-w-[980px] font-poppins text-[clamp(3.9rem,10vw,9.8rem)] font-extrabold uppercase leading-[0.78] tracking-[-0.075em] text-[#34231a]">
            Douceurs
            <span className="block text-[#bc812c]">d&apos;exception</span>
          </h1>

          <div className="mt-9 flex flex-col items-start gap-6 sm:flex-row sm:items-center lg:mt-12">
            <Link
              href="/products"
              className="group inline-flex min-h-12 items-center gap-8 border-b-2 border-[#34231a] pb-2 font-poppins text-sm font-bold uppercase tracking-[0.12em] text-[#34231a] transition-colors hover:border-[#bc812c] hover:text-[#bc812c]"
            >
              Voir la collection
              <ArrowUpRight className="h-5 w-5 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
            </Link>
            <p className="max-w-[330px] font-poppins text-sm leading-6 text-[#654b3c]">
              Pâtisseries fines, gâteaux et créations sur mesure préparés avec soin dans notre atelier.
            </p>
          </div>

          <div className="pointer-events-none absolute left-[55%] top-[4%] hidden h-40 w-40 -rotate-6 overflow-hidden rounded-full border border-[#a8742a]/35 bg-[#f2dfc3] shadow-[0_18px_50px_rgba(86,50,21,.14)] md:block lg:left-[68%] lg:top-[2%] lg:h-44 lg:w-44">
            <Image src={heroTart} alt="Tarte artisanale Les Jumeaux" fill priority className="object-cover scale-[1.55]" sizes="176px" />
          </div>

          <div className="pointer-events-none absolute bottom-[4%] left-[46%] hidden h-36 w-52 rotate-6 overflow-hidden rounded-[48%] border border-[#a8742a]/35 bg-white shadow-[0_18px_50px_rgba(86,50,21,.12)] sm:block lg:bottom-[5%] lg:left-[58%] lg:h-40 lg:w-60">
            <Image src={heroSlice} alt="Pâtisserie au chocolat Les Jumeaux" fill className="object-cover scale-[1.28]" sizes="240px" />
          </div>
        </div>

        <div className="relative z-0 mx-auto flex w-full max-w-[520px] items-center justify-center pb-6 lg:max-w-none lg:pb-0">
          <div className="relative aspect-[4/5] w-full max-w-[460px] overflow-hidden rounded-[48%_48%_12%_12%/38%_38%_12%_12%] border border-[#a8742a]/40 bg-white shadow-[0_28px_80px_rgba(76,44,24,.16)]">
            <Image src={heroCake} alt="Gâteau chocolat artisanal Les Jumeaux" fill priority className="object-cover object-[50%_68%] scale-[1.1]" sizes="(max-width: 1024px) 90vw, 34vw" />
          </div>
          <div className="absolute -bottom-1 -left-3 max-w-52 border border-[#a8742a]/40 bg-[#fffaf2] px-4 py-3 sm:-left-8 sm:px-5">
            <p className="font-poppins text-[10px] font-semibold uppercase tracking-[0.16em] text-[#8a622e]">Fait maison</p>
            <p className="mt-1 font-poppins text-sm font-semibold text-[#34231a]">Chaque jour, avec passion</p>
          </div>
        </div>
      </div>
    </section>
  );
}
