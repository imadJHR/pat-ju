"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import atelierImage from "@/public/a2.jpg";

const values = [
  ["01", "Savoir-faire", "Des gestes précis et des recettes maîtrisées dans notre atelier."],
  ["02", "Produits choisis", "Des ingrédients sélectionnés pour leur goût, leur fraîcheur et leur qualité."],
  ["03", "Créations sur mesure", "Des gâteaux pensés pour vos fêtes, mariages et moments importants."],
];

export function AboutSection() {
  return (
    <section id="about" className="border-b border-[#b9812f]/35 bg-[#fffaf2]">
      <div className="mx-auto grid w-full max-w-[1600px] grid-cols-1 lg:grid-cols-2">
        <div className="relative min-h-[480px] overflow-hidden border-b border-[#b9812f]/35 lg:min-h-[780px] lg:border-b-0 lg:border-r">
          <Image
            src={atelierImage}
            alt="Assortiment artisanal Les Jumeaux"
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#2a190f]/60 via-transparent to-transparent" />
          <p className="absolute bottom-6 left-6 max-w-xs font-poppins text-sm font-medium leading-6 text-white sm:bottom-10 sm:left-10">
            Pâtisseries marocaines, créations modernes et coffrets préparés avec la même exigence.
          </p>
        </div>

        <div className="flex flex-col justify-between px-5 py-14 sm:px-8 sm:py-20 lg:px-12 lg:py-24 xl:px-16">
          <div>
            <h2 className="font-poppins text-[clamp(3rem,6vw,6.3rem)] font-extrabold uppercase leading-[0.88] tracking-[-0.065em] text-[#34231a]">
              Le goût,
              <span className="block text-[#b47720]">notre signature</span>
            </h2>
            <p className="mt-8 max-w-xl font-poppins text-base leading-7 text-[#684f41]">
              Les Jumeaux réunit tradition marocaine et pâtisserie contemporaine. Chaque création est préparée pour être aussi belle à offrir que bonne à partager.
            </p>
            <Link
              href="/about"
              className="group mt-9 inline-flex items-center gap-7 border-b border-[#34231a] pb-2 font-poppins text-xs font-bold uppercase tracking-[0.13em] text-[#34231a] hover:text-[#a66b1f]"
            >
              Découvrir la maison
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
            </Link>
          </div>

          <div className="mt-16 divide-y divide-[#b9812f]/30 border-y border-[#b9812f]/30">
            {values.map(([number, title, text]) => (
              <div key={number} className="grid grid-cols-[44px_1fr] gap-3 py-5 sm:grid-cols-[60px_160px_1fr] sm:items-start">
                <span className="font-poppins text-[10px] font-semibold text-[#a8742a]">{number}</span>
                <h3 className="font-poppins text-sm font-bold uppercase tracking-[0.06em] text-[#34231a]">{title}</h3>
                <p className="col-start-2 font-poppins text-sm leading-6 text-[#755d50] sm:col-start-auto">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
