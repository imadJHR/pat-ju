import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "@/components/brand-icons";

import heroCake from "@/public/pat (1).jpg";
import heroTart from "@/public/pat (20).jpg";
import heroSlice from "@/public/pat (45).jpg";

export function HeroSection() {
  return (
    <section id="home" aria-label="Pâtisserie Les Jumeaux" className="relative isolate overflow-hidden border-b border-[#b9812f]/35 bg-[#fffaf2]">
      <div className="mx-auto grid min-h-[min(760px,calc(100svh-72px))] w-full max-w-[1600px] grid-cols-1 items-center gap-8 px-5 py-10 sm:px-8 sm:py-14 lg:grid-cols-[1.3fr_.7fr] lg:gap-10 lg:px-12 lg:py-12 xl:grid-cols-[1.2fr_.8fr] xl:px-16">
        <div className="relative z-10 flex flex-col items-start lg:py-12">
          <p className="flex items-center gap-3 font-poppins text-[10px] font-bold uppercase tracking-[0.2em] text-[#82551f] sm:text-xs">
            <span className="h-px w-8 bg-[#b47720]" /> Casablanca · Pâtisserie & boulangerie
          </p>
          <h1 className="lj-display-heading mt-7 max-w-[900px] font-poppins text-[clamp(3.1rem,8.8vw,8.5rem)] font-extrabold uppercase text-[#34231a]">
            Pâtisserie{" "}
            <span className="relative z-10 block text-[#b47720]">Les Jumeaux</span>{" "}
            <span className="block">à Casablanca</span>
          </h1>
          <div className="mt-8 grid w-full max-w-[620px] gap-6 sm:grid-cols-[auto_1fr] sm:items-center sm:gap-9 lg:mt-10">
            <Link href="/products" className="group inline-flex min-h-12 w-fit items-center gap-7 border-b-2 border-[#34231a] pb-2 font-poppins text-xs font-bold uppercase tracking-[0.12em] text-[#34231a] transition-colors hover:border-[#b47720] hover:text-[#b47720]">
              Explorer la collection
              <ArrowUpRight size={19} className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
            </Link>
            <p className="max-w-[350px] border-l border-[#b9812f]/45 pl-4 font-poppins text-sm leading-6 text-[#654b3c]">
              Pâtisseries, gâteaux et créations à découvrir dans le catalogue Les Jumeaux.
            </p>
          </div>
          <div className="mt-10 hidden items-center gap-3 font-poppins text-[9px] font-semibold uppercase tracking-[0.16em] text-[#806b5e] sm:flex lg:mt-14">
            <span className="h-2 w-2 rotate-45 bg-[#b47720]" /> Les Jumeaux · Casablanca
          </div>
        </div>

        <div className="relative mx-auto grid min-h-[390px] w-full max-w-[640px] grid-cols-[1.1fr_.82fr] grid-rows-[1fr_.62fr] gap-3 sm:min-h-[500px] sm:gap-4 lg:min-h-[590px] lg:max-w-none">
          <figure className="relative row-span-2 min-h-0 overflow-hidden bg-[#eadcc8]">
            <Image src={heroCake} alt="Gâteau de la collection Les Jumeaux" fill loading="eager" fetchPriority="high" className="object-cover object-[50%_68%]" sizes="(max-width: 767px) 64vw, (max-width: 1024px) 62vw, 32vw" />
            <figcaption className="absolute bottom-3 left-3 border border-white/70 bg-[#fffaf2]/95 px-3 py-2 font-poppins text-[9px] font-semibold uppercase tracking-[0.12em] text-[#34231a] sm:bottom-5 sm:left-5 sm:px-4">Créations Les Jumeaux</figcaption>
          </figure>
          <figure className="relative min-h-0 overflow-hidden bg-[#eadcc8]">
            <Image src={heroTart} alt="Tarte pâtissière de la collection" fill className="object-cover" sizes="(max-width: 1024px) 40vw, 24vw" />
          </figure>
          <figure className="relative min-h-0 overflow-hidden bg-[#eadcc8]">
            <Image src={heroSlice} alt="Pâtisserie au chocolat Les Jumeaux" fill className="object-cover" sizes="(max-width: 1024px) 40vw, 24vw" />
          </figure>
          <div aria-hidden="true" className="pointer-events-none absolute -right-2 top-[41%] z-10 h-14 w-14 border border-[#fffaf2] bg-[#b47720] sm:-right-3 sm:h-[72px] sm:w-[72px]">
            <span className="absolute inset-[7px] border border-white/60" />
          </div>
        </div>
      </div>
    </section>
  );
}
