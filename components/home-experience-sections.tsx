import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { ArrowUpRight, MapPin } from "lucide-react";

import celebrationImage from "@/public/pat (1).jpg";
import giftImage from "@/public/a2.jpg";
import sharingImage from "@/public/a3.jpg";
import signatureImage from "@/public/a1.jpg";

const landmarks = [
  ["1952", "Naissance de la maison"],
  ["03", "Générations de savoir-faire"],
  ["04", "Adresses à Casablanca"],
  ["01", "Même exigence de qualité"],
] as const;

const moments: Array<{
  number: string;
  title: string;
  description: string;
  image: StaticImageData;
  href: string;
  linkLabel: string;
}> = [
  {
    number: "01",
    title: "Célébrations sur mesure",
    description: "Anniversaires, mariages et moments uniques imaginés avec notre équipe.",
    image: celebrationImage,
    href: "/demande-gateau-personnalise",
    linkLabel: "Créer mon gâteau",
  },
  {
    number: "02",
    title: "Coffrets à offrir",
    description: "Des assortiments soignés pour remercier, féliciter ou simplement faire plaisir.",
    image: giftImage,
    href: "/products",
    linkLabel: "Voir la collection",
  },
  {
    number: "03",
    title: "Douceurs à partager",
    description: "Petits fours, pâtisseries et créations à réunir autour de vos tables.",
    image: sharingImage,
    href: "/products",
    linkLabel: "Découvrir nos créations",
  },
];

const stores = [
  {
    number: "01",
    name: "Les Jumeaux — Florida",
    area: "Florida · Sidi Maarouf",
    href: "https://maps.app.goo.gl/BjBgJdZ1BNc6FM1V7",
  },
  {
    number: "02",
    name: "Boulangerie Pâtisserie Les Jumeaux",
    area: "Casablanca",
    href: "https://maps.app.goo.gl/BDEUUKjzfTjRXV3j9",
  },
  {
    number: "03",
    name: "Les Jumeaux — Aïn Sebaâ",
    area: "Ibno Badis · Aïn Sebaâ",
    href: "https://maps.app.goo.gl/UcyLTACgq87Qssu18",
  },
  {
    number: "04",
    name: "Les Jumeaux — Boulangerie & Pâtisserie",
    area: "Casablanca",
    href: "https://maps.app.goo.gl/Dv9FfkAxo4EF3UjY7",
  },
] as const;

export function HeritageStrip() {
  return (
    <section className="border-b border-[#d7a34b]/35 bg-[#34231a] text-[#fffaf2]" aria-label="Les Jumeaux en quelques repères">
      <div className="mx-auto grid w-full max-w-[1600px] grid-cols-2 px-5 sm:px-8 lg:grid-cols-4 lg:px-12 xl:px-16">
        {landmarks.map(([value, label], index) => (
          <div
            key={label}
            className={`flex min-h-32 flex-col justify-center py-6 sm:min-h-36 sm:py-8 lg:px-8 ${
              index % 2 === 1 ? "border-l border-[#d7a34b]/30 pl-5 sm:pl-8" : "pr-5 sm:pr-8"
            } ${index > 1 ? "border-t border-[#d7a34b]/30 lg:border-t-0" : ""} ${
              index === 2 ? "lg:border-l lg:pl-8" : ""
            }`}
          >
            <strong className="font-poppins text-3xl font-extrabold tracking-[-0.05em] text-[#e1b862] sm:text-4xl">{value}</strong>
            <span className="mt-2 max-w-44 font-poppins text-[9px] font-semibold uppercase leading-4 tracking-[0.12em] text-[#eadfd4]/80 sm:text-[10px]">
              {label}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}

export function MomentsSection() {
  return (
    <section className="border-b border-[#b9812f]/35 bg-[#f8eee2] px-5 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-28 xl:px-16">
      <div className="mx-auto w-full max-w-[1600px]">
        <div className="grid gap-7 border-b border-[#b9812f]/35 pb-9 lg:grid-cols-[1.15fr_.85fr] lg:items-end lg:gap-16">
          <div>
            <p className="font-poppins text-[10px] font-bold uppercase tracking-[0.2em] text-[#95672c]">Pour tous vos moments</p>
            <h2 className="mt-4 max-w-5xl font-poppins text-[clamp(2.9rem,6.5vw,6.5rem)] font-extrabold uppercase leading-[0.86] tracking-[-0.065em] text-[#34231a]">
              Une création pour
              <span className="block text-[#b47720]">chaque occasion</span>
            </h2>
          </div>
          <p className="max-w-xl font-poppins text-sm leading-7 text-[#6f5546] sm:text-base lg:justify-self-end">
            Du gâteau imaginé pour un grand jour au coffret partagé en famille, notre maison accompagne les moments qui comptent.
          </p>
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {moments.map((moment) => (
            <article key={moment.number} className="group flex min-h-[600px] flex-col border border-[#b9812f]/45 bg-[#fffaf2]">
              <div className="relative min-h-[330px] flex-1 overflow-hidden border-b border-[#b9812f]/35 bg-white">
                <Image
                  src={moment.image}
                  alt={moment.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.035]"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
                <span className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center border border-[#b9812f]/45 bg-[#fffaf2]/95 font-poppins text-[10px] font-bold text-[#95672c]">
                  {moment.number}
                </span>
              </div>
              <div className="flex min-h-[245px] flex-col p-6 sm:p-7">
                <h3 className="font-poppins text-2xl font-extrabold uppercase leading-tight tracking-[-0.04em] text-[#34231a] sm:text-[1.7rem]">
                  {moment.title}
                </h3>
                <p className="mt-4 font-poppins text-sm leading-6 text-[#735c4d]">{moment.description}</p>
                <Link
                  href={moment.href}
                  className="group/link mt-auto inline-flex items-center justify-between border-t border-[#b9812f]/30 pt-5 font-poppins text-[10px] font-bold uppercase tracking-[0.12em] text-[#34231a] transition-colors hover:text-[#b47720]"
                >
                  {moment.linkLabel}
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function BoutiquesSection() {
  return (
    <section className="border-b border-[#b9812f]/35 bg-[#fffaf2] px-5 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-28 xl:px-16">
      <div className="mx-auto w-full max-w-[1600px]">
        <div className="grid overflow-hidden border border-[#b9812f]/45 lg:grid-cols-[.92fr_1.08fr]">
          <div className="relative min-h-[440px] border-b border-[#b9812f]/35 lg:min-h-[720px] lg:border-b-0 lg:border-r">
            <Image
              src={signatureImage}
              alt="Sélection de pâtisseries Les Jumeaux"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 46vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#25170f]/75 via-transparent to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-6 text-white sm:p-10">
              <p className="font-poppins text-[9px] font-bold uppercase tracking-[0.2em] text-[#efd49b]">La maison à Casablanca</p>
              <p className="mt-3 max-w-md font-poppins text-xl font-semibold leading-7 sm:text-2xl">Retrouvez le savoir-faire Les Jumeaux au plus près de chez vous.</p>
            </div>
          </div>

          <div className="flex flex-col bg-[#fffaf2] p-6 sm:p-10 lg:p-12 xl:p-16">
            <div>
              <p className="font-poppins text-[10px] font-bold uppercase tracking-[0.2em] text-[#95672c]">Nos boutiques</p>
              <h2 className="mt-4 font-poppins text-[clamp(2.8rem,5vw,5.6rem)] font-extrabold uppercase leading-[0.86] tracking-[-0.06em] text-[#34231a]">
                Quatre adresses,
                <span className="block text-[#b47720]">une même maison</span>
              </h2>
              <p className="mt-6 max-w-xl font-poppins text-sm leading-7 text-[#735c4d]">
                Choisissez votre boutique et ouvrez directement votre itinéraire dans Google Maps.
              </p>
            </div>

            <div className="mt-10 divide-y divide-[#b9812f]/30 border-y border-[#b9812f]/30">
              {stores.map((store) => (
                <a
                  key={store.number}
                  href={store.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group grid grid-cols-[38px_1fr_auto] items-center gap-3 py-5 transition-colors hover:bg-[#f8eee2] sm:grid-cols-[48px_1fr_auto] sm:px-3"
                >
                  <span className="font-poppins text-[10px] font-bold text-[#b47720]">{store.number}</span>
                  <span>
                    <strong className="block font-poppins text-sm font-bold text-[#34231a] sm:text-base">{store.name}</strong>
                    <span className="mt-1 block font-poppins text-[10px] uppercase tracking-[0.1em] text-[#806b5e]">{store.area}</span>
                  </span>
                  <MapPin className="h-4 w-4 text-[#95672c] transition-transform group-hover:-translate-y-0.5" />
                </a>
              ))}
            </div>

            <div className="mt-auto flex flex-col gap-4 pt-10 sm:flex-row">
              <Link href="/contact" className="inline-flex min-h-12 items-center justify-center bg-[#34231a] px-6 font-poppins text-[10px] font-bold uppercase tracking-[0.12em] text-white transition-colors hover:bg-[#b47720]">
                Toutes nos coordonnées
              </Link>
              <Link href="/products" className="inline-flex min-h-12 items-center justify-center gap-5 border border-[#34231a] px-6 font-poppins text-[10px] font-bold uppercase tracking-[0.12em] text-[#34231a] transition-colors hover:border-[#b47720] hover:text-[#b47720]">
                Commander en ligne
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
