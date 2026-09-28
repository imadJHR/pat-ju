import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "@/components/brand-icons";

import heroCake from "@/public/pat (1).jpg";
import heroTart from "@/public/pat (20).jpg";
import heroSlice from "@/public/pat (45).jpg";

export function HeroSection() {
  return (
    <section
      id="home"
      aria-label="Pâtisserie Les Jumeaux"
      className="lj-home-hero relative isolate overflow-hidden border-b border-[#e7d6c2] bg-[#fff9f2]"
    >
      <div className="mx-auto grid w-full min-w-0 max-w-[1500px] grid-cols-1 items-center gap-10 px-5 py-10 sm:px-8 sm:py-14 xl:min-h-[min(760px,calc(100svh-72px))] xl:grid-cols-[1.08fr_.92fr] xl:gap-8 xl:px-12 xl:py-12 2xl:gap-12 2xl:px-16">
        <div className="relative z-10 flex w-full min-w-0 flex-col items-start lg:py-10">
          <p className="lj-hero-eyebrow flex items-center gap-3 pl-1 font-poppins text-[10px] font-bold uppercase tracking-[0.2em] text-[#8c5415] sm:text-xs">
            <span className="h-px w-8 bg-[#b97824]" /> Casablanca · Pâtisserie & boulangerie
          </p>
          <h1 className="lj-display-heading lj-hero-title mt-7 max-w-[780px] font-poppins text-[2.55rem] font-extrabold uppercase leading-[0.98] text-[#3a241c] sm:text-6xl xl:mt-9 xl:text-[5.75rem] 2xl:text-[6.25rem]">
            Pâtisserie{" "}
            <span className="relative z-10 block text-[#b97824]">Les Jumeaux</span>{" "}
            <span className="block">à Casablanca</span>
          </h1>
          <div className="mt-7 flex w-full min-w-0 max-w-[660px] flex-col items-start gap-6 sm:mt-8 sm:flex-row sm:items-center sm:gap-9 xl:mt-9">
            <Link
              href="/products"
              className="lj-hero-cta group inline-flex min-h-12 shrink-0 items-center gap-6 border-b border-[#3a241c] pb-2 pl-1 font-poppins text-xs font-bold uppercase tracking-[0.12em] text-[#3a241c] transition-colors duration-300 hover:border-[#8c5415] hover:text-[#8c5415]"
            >
              Explorer la collection
              <ArrowUpRight size={18} className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
            </Link>
            <p className="lj-hero-description w-full min-w-0 max-w-[calc(100vw_-_2.5rem)] whitespace-normal break-words border-l border-[#e7d6c2] pl-4 font-poppins text-sm leading-7 text-[#725b50] sm:ml-1 sm:max-w-[420px]">
              Pâtisseries, gâteaux et créations à découvrir dans le catalogue Les Jumeaux.
            </p>
          </div>
          <div className="lj-hero-signature mt-8 flex items-center gap-3 pl-5 font-poppins text-[9px] font-semibold uppercase tracking-[0.16em] text-[#725b50] sm:mt-10 lg:mt-14">
            <svg aria-hidden="true" viewBox="0 0 12 12" className="h-3 w-3 fill-[#b97824]">
              <path d="M6 0.8 11.2 6 6 11.2.8 6 6 .8Z" />
            </svg>
            Les Jumeaux · Casablanca
          </div>
        </div>

        <div className="lj-hero-photos relative mx-auto aspect-[1.08] w-[calc(100vw_-_2.5rem)] min-w-0 max-w-[680px] sm:aspect-[1.18] sm:w-full lg:aspect-[1.3] lg:max-w-[820px] xl:aspect-auto xl:min-h-[590px] xl:max-w-none">
          <figure className="lj-hero-photo lj-hero-photo-main group absolute inset-y-[4%] left-0 w-[69%] overflow-hidden border border-[#e7d6c2] bg-[#fffcf8]">
            <Image
              src={heroCake}
              alt="Gâteau de la collection Les Jumeaux"
              fill
              loading="eager"
              fetchPriority="high"
              className="object-cover object-[50%_68%] transition-transform duration-700 ease-out group-hover:scale-[1.015]"
              sizes="(max-width: 767px) 64vw, (max-width: 1279px) 58vw, (max-width: 1500px) 34vw, 650px"
            />
            <figcaption className="absolute bottom-3 left-3 border border-[#e7d6c2] bg-[#fffcf8] px-3 py-2 font-poppins text-[9px] font-semibold uppercase tracking-[0.12em] text-[#3a241c] sm:bottom-5 sm:left-5 sm:px-4">
              Créations Les Jumeaux
            </figcaption>
          </figure>
          <figure className="lj-hero-photo lj-hero-photo-upper group absolute right-0 top-0 hidden h-[43%] w-[26%] overflow-hidden border border-[#e7d6c2] bg-[#fffcf8] md:block">
            <Image src={heroTart} alt="Tarte pâtissière de la collection" fill className="scale-[1.18] object-cover transition-transform duration-700 ease-out group-hover:scale-[1.2]" sizes="(max-width: 1023px) 27vw, 230px" />
          </figure>
          <figure className="lj-hero-photo lj-hero-photo-lower group absolute bottom-[3%] right-[2%] hidden h-[39%] w-[25%] overflow-hidden border border-[#e7d6c2] bg-[#fffcf8] md:block">
            <Image src={heroSlice} alt="Pâtisserie au chocolat Les Jumeaux" fill className="scale-[1.18] object-cover transition-transform duration-700 ease-out group-hover:scale-[1.2]" sizes="(max-width: 1023px) 26vw, 220px" />
          </figure>
          <figure className="lj-hero-photo lj-hero-photo-mobile group absolute bottom-0 right-0 h-[42%] w-[39%] overflow-hidden border border-[#e7d6c2] bg-[#fffcf8] md:hidden">
            <Image src={heroTart} alt="Tarte pâtissière de la collection" fill className="scale-[1.18] object-cover transition-transform duration-700 ease-out group-hover:scale-[1.2]" sizes="38vw" />
          </figure>
        </div>
      </div>
    </section>
  );
}
