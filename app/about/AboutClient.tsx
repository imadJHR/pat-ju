"use client";

import type { ElementType } from "react";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight, CakeSlice, Gem, Lightbulb, MapPin, ScrollText } from "lucide-react";
import { motion } from "framer-motion";

import heritageImage from "@/public/a2.jpg";
import atelierImage from "@/public/a3.jpg";
import signatureCake from "@/public/pat (45).jpg";

type Language = "fr" | "ar" | "en";

const translations = {
  fr: {
    title: "Les Jumeaux",
    subtitle: "L’excellence pâtissière et boulangère à Casablanca",
    eyebrow: "Maison artisanale à Casablanca",
    introduction: "Une maison familiale où la tradition marocaine rencontre une pâtisserie contemporaine, préparée chaque jour avec la même exigence.",
    explore: "Découvrir notre histoire",
    stats: [["1952", "Naissance de la maison"], ["03", "Générations"], ["Casa", "Trois adresses"]],
    heritage: {
      eyebrow: "Notre parcours",
      title: "Notre Histoire : Tradition et Expansion",
      introduction: "Trois étapes, une même passion : transmettre des recettes authentiques tout en faisant évoluer le savoir-faire de la maison.",
      era1_year: "1952",
      era1_title: "Les Racines de la Maison",
      era1_content: "La première pierre de notre héritage est posée, guidée par une passion pour les saveurs authentiques du Maroc.",
      era2_year: "1985",
      era2_title: "Transmission et Évolution",
      era2_content: "La seconde génération reprend le flambeau, modernisant l’artisanat pour répondre à l’attrait croissant de Casablanca pour la qualité.",
      era3_year: "Aujourd’hui",
      era3_title: "Pâtisserie Les Jumeaux : Plusieurs Adresses",
      era3_content: "Nous servons nos clients depuis nos adresses à Casablanca — Florida, Moustakbal et Ain Sebaa — avec la même exigence en pâtisserie, boulangerie et viennoiserie.",
    },
    craftsmanship: {
      eyebrow: "Le savoir-faire",
      title: "Le Geste de l’Artisan",
      content: "Nos maîtres boulangers et pâtissiers façonnent chaque création à la main. De la préparation de la pâte aux délicats motifs de décoration, chaque geste témoigne d’un savoir-faire unique et d’une passion inébranlable.",
      note: "Préparé chaque jour dans notre atelier",
    },
    ingredients: {
      eyebrow: "La sélection",
      title: "Le Secret de nos Ingrédients",
      content: "Nous sélectionnons les trésors de notre terroir : miel pur de l’Atlas, amandes de Tafilalet et fleur d’oranger distillée traditionnellement. C’est notre engagement envers une qualité sans compromis.",
      note: "Des ingrédients choisis pour leur goût, leur fraîcheur et leur origine.",
    },
    values: {
      eyebrow: "Nos engagements",
      title: "Nos Valeurs Fondamentales",
      quality: "Qualité Premium",
      qualityDesc: "Des ingrédients nobles pour un goût d’exception.",
      tradition: "Respect des Traditions",
      traditionDesc: "Des recettes ancestrales qui racontent une histoire.",
      innovation: "Innovation Créative",
      innovationDesc: "Des créations inspirées qui surprennent les palais.",
    },
    cta: {
      eyebrow: "Les Jumeaux · Casablanca",
      title: "Visitez l’une de nos adresses",
      content: "Chaque pâtisserie est un chapitre de notre livre de famille. Nous vous invitons à le découvrir.",
      button: "Découvrir nos créations",
    },
    breadcrumb: { home: "Accueil", about: "À Propos" },
  },
  en: {
    title: "Les Jumeaux",
    subtitle: "Pastry and bakery excellence in Casablanca",
    eyebrow: "Artisanal house in Casablanca",
    introduction: "A family house where Moroccan tradition meets contemporary pastry, made every day with the same exacting standards.",
    explore: "Discover our story",
    stats: [["1952", "The house begins"], ["03", "Generations"], ["Casa", "Three locations"]],
    heritage: {
      eyebrow: "Our journey",
      title: "Our Story: Tradition and Growth",
      introduction: "Three defining moments, one passion: preserving authentic recipes while evolving the craft of our house.",
      era1_year: "1952",
      era1_title: "The Roots of the House",
      era1_content: "The foundation of our heritage was laid, driven by a passion for Morocco’s authentic flavors.",
      era2_year: "1985",
      era2_title: "Transmission and Evolution",
      era2_content: "The second generation took over, modernizing the craft to meet Casablanca’s growing demand for quality.",
      era3_year: "Today",
      era3_title: "Les Jumeaux: Multiple Locations",
      era3_content: "We welcome our customers in Casablanca — Florida, Moustakbal and Ain Sebaa — with the same standards in pastry, bakery and viennoiserie.",
    },
    craftsmanship: {
      eyebrow: "Our craft",
      title: "The Artisan’s Touch",
      content: "Our master bakers and pastry chefs craft every creation by hand. From dough preparation to delicate decorative details, each gesture reflects unique expertise and unwavering passion.",
      note: "Made daily in our workshop",
    },
    ingredients: {
      eyebrow: "Our selection",
      title: "The Secret of Our Ingredients",
      content: "We select treasures from our land: pure Atlas honey, Tafilalet almonds and traditionally distilled orange blossom. This is our commitment to uncompromising quality.",
      note: "Ingredients selected for their taste, freshness and origin.",
    },
    values: {
      eyebrow: "Our commitments",
      title: "Our Core Values",
      quality: "Premium Quality",
      qualityDesc: "Noble ingredients for an exceptional taste.",
      tradition: "Respect for Traditions",
      traditionDesc: "Ancestral recipes that tell a story.",
      innovation: "Creative Innovation",
      innovationDesc: "Inspired creations that delight every palate.",
    },
    cta: {
      eyebrow: "Les Jumeaux · Casablanca",
      title: "Visit one of our locations",
      content: "Each pastry shop is a chapter in our family book. We invite you to discover it.",
      button: "Discover our creations",
    },
    breadcrumb: { home: "Home", about: "About Us" },
  },
  ar: {
    title: "حلويات التوأم",
    subtitle: "التميز في الحلويات والمخبوزات بالدار البيضاء",
    eyebrow: "دار حرفية في الدار البيضاء",
    introduction: "دار عائلية تجمع بين التقاليد المغربية وفن الحلويات المعاصر، بإتقان يتجدد كل يوم.",
    explore: "اكتشف قصتنا",
    stats: [["1952", "بداية الدار"], ["03", "أجيال"], ["كازا", "ثلاثة فروع"]],
    heritage: {
      eyebrow: "مسيرتنا",
      title: "قصتنا: تقليد وتوسع",
      introduction: "ثلاث محطات وشغف واحد: الحفاظ على الوصفات الأصيلة وتطوير خبرة الدار عبر الأجيال.",
      era1_year: "1952",
      era1_title: "جذور الدار",
      era1_content: "وُضعت اللبنة الأولى لإرثنا، مدفوعة بشغف النكهات الأصيلة للمغرب.",
      era2_year: "1985",
      era2_title: "التوارث والتطور",
      era2_content: "تولى الجيل الثاني المشعل، مجدداً الحرفية لتلبية الإقبال المتزايد في الدار البيضاء على الجودة.",
      era3_year: "اليوم",
      era3_title: "حلويات التوأم: عدة فروع",
      era3_content: "نستقبل زبائننا في الدار البيضاء — فلوريدا والمستقبل وعين السبع — بنفس الإتقان في الحلويات والمخبوزات والڤيونواظري.",
    },
    craftsmanship: {
      eyebrow: "خبرتنا",
      title: "حرفة الصانع",
      content: "يصنع خبراؤنا من الخبازين والحلوانيين كل إبداع يدوياً. من إعداد العجين إلى أدق الزخارف، يشهد كل تفصيل على خبرة فريدة وشغف لا يتزعزع.",
      note: "يُحضّر يومياً داخل ورشتنا",
    },
    ingredients: {
      eyebrow: "اختيارنا",
      title: "سر مكوناتنا",
      content: "نختار كنوز تراثنا: عسل الأطلس النقي، لوز تافيلالت وزهر البرتقال المقطر تقليدياً. هذا هو التزامنا بجودة لا تقبل المساومة.",
      note: "مكونات مختارة لمذاقها وطراوتها وأصلها.",
    },
    values: {
      eyebrow: "التزاماتنا",
      title: "قيمنا الأساسية",
      quality: "جودة ممتازة",
      qualityDesc: "مكونات نبيلة لنكهة استثنائية.",
      tradition: "احترام التقاليد",
      traditionDesc: "وصفات عريقة تحكي قصة.",
      innovation: "ابتكار إبداعي",
      innovationDesc: "إبداعات ملهمة تفاجئ الأذواق.",
    },
    cta: {
      eyebrow: "حلويات التوأم · الدار البيضاء",
      title: "زوروا أحد فروعنا",
      content: "كل محل حلويات هو فصل من كتاب عائلتنا. ندعوكم لاكتشافه.",
      button: "اكتشف إبداعاتنا",
    },
    breadcrumb: { home: "الرئيسية", about: "من نحن" },
  },
} as const;

function ValueCard({ icon: Icon, index, title, description }: { icon: ElementType; index: string; title: string; description: string }) {
  return (
    <article className="flex min-h-[260px] flex-col border border-[#b9812f]/45 bg-[#fffaf2] p-5 sm:p-7">
      <div className="flex items-start justify-between gap-4">
        <span className="flex h-11 w-11 items-center justify-center border border-[#b9812f]/40 bg-[#ead4af]/30 text-[#a8742a]">
          <Icon className="h-5 w-5" />
        </span>
        <span className="font-poppins text-[10px] font-bold tracking-[0.16em] text-[#b47720]">{index}</span>
      </div>
      <h3 className="mt-auto pt-12 font-poppins text-xl font-bold tracking-[-0.025em] text-[#34231a] sm:text-2xl">{title}</h3>
      <p className="mt-3 font-poppins text-xs leading-6 text-[#735c4d] sm:text-sm">{description}</p>
    </article>
  );
}

export default function AboutClient() {
  const [language, setLanguage] = useState<Language>("fr");
  const t = translations[language];
  const isArabic = language === "ar";
  const timeline = [
    ["01", t.heritage.era1_year, t.heritage.era1_title, t.heritage.era1_content],
    ["02", t.heritage.era2_year, t.heritage.era2_title, t.heritage.era2_content],
    ["03", t.heritage.era3_year, t.heritage.era3_title, t.heritage.era3_content],
  ] as const;

  return (
    <main className="min-h-screen overflow-hidden bg-[#fffaf2] text-[#34231a]" dir={isArabic ? "rtl" : "ltr"}>
      <div className="border-b border-[#b9812f]/30 px-5 py-4 sm:px-8 lg:px-12 xl:px-16">
        <div className="mx-auto flex w-full max-w-[1600px] flex-col items-stretch justify-between gap-4 sm:flex-row sm:items-center">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 font-poppins text-[10px] font-semibold uppercase tracking-[0.12em] text-[#806b5e]">
            <Link href="/" className="transition-colors hover:text-[#b47720]">{t.breadcrumb.home}</Link>
            <span className="text-[#b9812f]">/</span>
            <span className="text-[#704717]">{t.breadcrumb.about}</span>
          </nav>

          <div className="grid w-full grid-cols-3 border border-[#b9812f]/40 bg-[#fffaf2] sm:flex sm:w-auto" aria-label="Choisir la langue">
            {(["fr", "en", "ar"] as const).map((lang) => (
              <button
                key={lang}
                type="button"
                onClick={() => setLanguage(lang)}
                aria-pressed={language === lang}
                className={`min-h-9 min-w-11 border-e border-[#b9812f]/30 px-3 font-poppins text-[10px] font-bold uppercase tracking-[0.1em] transition-colors last:border-e-0 ${
                  language === lang ? "bg-[#34231a] text-white" : "text-[#704717] hover:bg-[#ead4af]/35"
                }`}
              >
                {lang}
              </button>
            ))}
          </div>
        </div>
      </div>

      <section className="border-b border-[#b9812f]/30 px-5 py-8 sm:px-8 sm:py-12 lg:px-12 lg:py-16 xl:px-16">
        <div className="mx-auto grid min-w-0 w-full max-w-[1600px] overflow-hidden border border-[#b9812f]/45 bg-[#fffaf2] lg:grid-cols-[48%_52%]">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.55 }}
            className="relative min-h-[340px] overflow-hidden bg-[#f1eee9] sm:min-h-[480px] lg:min-h-[670px]"
          >
            <Image src={heritageImage} alt="Assortiment artisanal Les Jumeaux" fill priority className="object-cover object-center" sizes="(max-width: 1024px) 100vw, 48vw" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#2a190f]/45 via-transparent to-transparent" />
            <p className="absolute bottom-5 left-5 border border-[#b9812f]/50 bg-[#fffaf2]/95 px-3 py-2 font-poppins text-[9px] font-bold uppercase tracking-[0.16em] text-[#704717] sm:bottom-7 sm:left-7 rtl:left-auto rtl:right-5 sm:rtl:right-7">
              Depuis 1952
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08, duration: 0.55 }}
            className="flex min-w-0 flex-col justify-center p-6 sm:p-10 lg:p-12 xl:p-16"
          >
            <p className="font-poppins text-[10px] font-semibold uppercase tracking-[0.22em] text-[#95672c] sm:text-xs">{t.eyebrow}</p>
            <h1 className="mt-5 break-words font-poppins text-[clamp(2.5rem,7vw,6.8rem)] font-extrabold uppercase leading-[0.86] tracking-[-0.065em] text-[#34231a]">
              {t.title}
            </h1>
            <p className="mt-5 max-w-2xl font-poppins text-lg font-bold leading-snug text-[#b47720] sm:text-2xl">{t.subtitle}</p>
            <p className="mt-5 max-w-xl font-poppins text-sm leading-7 text-[#6f5546] sm:text-base sm:leading-8">{t.introduction}</p>
            <a href="#notre-histoire" className="mt-8 inline-flex min-h-12 w-fit items-center gap-4 border border-[#34231a] bg-[#34231a] px-5 py-3 font-poppins text-[11px] font-bold uppercase tracking-[0.11em] text-white transition-colors hover:border-[#b47720] hover:bg-[#b47720] sm:px-7">
              {t.explore}
              <ArrowDown className="h-4 w-4" />
            </a>

            <div className="mt-9 grid border-t border-[#b9812f]/25 sm:grid-cols-3">
              {t.stats.map(([value, label], index) => (
                <div key={value} className={`py-4 sm:px-4 sm:py-5 ${index > 0 ? "border-t border-[#b9812f]/25 sm:border-l sm:border-t-0 rtl:sm:border-l-0 rtl:sm:border-r" : ""}`}>
                  <p className="font-poppins text-xl font-extrabold text-[#34231a]">{value}</p>
                  <p className="mt-1 font-poppins text-[9px] font-semibold uppercase tracking-[0.08em] text-[#806b5e]">{label}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      <section id="notre-histoire" className="scroll-mt-24 border-b border-[#b9812f]/30 px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24 xl:px-16">
        <div className="mx-auto w-full max-w-[1600px]">
          <div className="grid items-end gap-6 lg:grid-cols-[minmax(0,1.1fr)_minmax(320px,.9fr)] lg:gap-16">
            <div>
              <p className="font-poppins text-[10px] font-semibold uppercase tracking-[0.2em] text-[#95672c]">{t.heritage.eyebrow}</p>
              <h2 className="mt-3 max-w-5xl font-poppins text-[clamp(2.3rem,5.6vw,5.8rem)] font-extrabold uppercase leading-[0.9] tracking-[-0.06em] text-[#34231a]">{t.heritage.title}</h2>
            </div>
            <p className="font-poppins text-sm leading-7 text-[#6f5546] sm:text-base">{t.heritage.introduction}</p>
          </div>

          <div className="mt-10 grid gap-3 lg:grid-cols-3">
            {timeline.map(([number, year, title, content]) => (
              <article
                key={number}
                className="flex min-h-[320px] flex-col border border-[#b9812f]/45 bg-[#fffaf2] p-5 sm:p-7"
              >
                <div className="flex items-center justify-between gap-4 border-b border-[#b9812f]/25 pb-5">
                  <span className="flex h-10 w-10 items-center justify-center bg-[#34231a] font-poppins text-xs font-bold text-white">{number}</span>
                  <span className="font-poppins text-xs font-bold uppercase tracking-[0.12em] text-[#b47720]">{year}</span>
                </div>
                <h3 className="mt-auto pt-12 font-poppins text-xl font-bold leading-tight tracking-[-0.025em] text-[#34231a] sm:text-2xl">{title}</h3>
                <p className="mt-4 font-poppins text-xs leading-6 text-[#735c4d] sm:text-sm">{content}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-[#b9812f]/30 px-5 py-12 sm:px-8 sm:py-16 lg:px-12 lg:py-20 xl:px-16">
        <div className="mx-auto grid w-full max-w-[1600px] overflow-hidden border border-[#b9812f]/45 bg-[#fffaf2] lg:grid-cols-2">
          <div className="flex flex-col justify-center p-6 sm:p-10 lg:p-12 xl:p-16">
            <p className="font-poppins text-[10px] font-semibold uppercase tracking-[0.2em] text-[#95672c]">{t.craftsmanship.eyebrow}</p>
            <h2 className="mt-4 font-poppins text-[clamp(2.3rem,5vw,5.2rem)] font-extrabold uppercase leading-[0.9] tracking-[-0.055em] text-[#34231a]">{t.craftsmanship.title}</h2>
            <p className="mt-6 max-w-xl font-poppins text-sm leading-7 text-[#6f5546] sm:text-base sm:leading-8">{t.craftsmanship.content}</p>
            <div className="mt-8 border-l-2 border-[#b47720] bg-[#ead4af]/25 px-4 py-3 rtl:border-l-0 rtl:border-r-2">
              <p className="font-poppins text-[10px] font-bold uppercase tracking-[0.12em] text-[#704717]">{t.craftsmanship.note}</p>
            </div>
          </div>
          <div className="relative min-h-[360px] border-t border-[#b9812f]/35 bg-[#f1eee9] sm:min-h-[500px] lg:min-h-[650px] lg:border-l lg:border-t-0 rtl:lg:border-l-0 rtl:lg:border-r">
            <Image src={atelierImage} alt="Savoir-faire pâtissier Les Jumeaux" fill className="object-cover object-center" sizes="(max-width: 1024px) 100vw, 50vw" />
          </div>
        </div>
      </section>

      <section className="border-b border-[#b9812f]/30 bg-[#34231a] px-5 py-12 text-white sm:px-8 sm:py-16 lg:px-12 lg:py-20 xl:px-16">
        <div className="mx-auto grid w-full max-w-[1600px] overflow-hidden border border-[#d7a34b]/35 lg:grid-cols-[42%_58%]">
          <div className="relative min-h-[340px] bg-[#f1eee9] sm:min-h-[460px] lg:min-h-[590px]">
            <Image src={signatureCake} alt="Création signature Les Jumeaux" fill className="object-cover object-center" sizes="(max-width: 1024px) 100vw, 42vw" />
          </div>
          <div className="flex flex-col justify-center border-t border-[#d7a34b]/35 p-6 sm:p-10 lg:border-l lg:border-t-0 lg:p-12 xl:p-16 rtl:lg:border-l-0 rtl:lg:border-r">
            <p className="font-poppins text-[10px] font-semibold uppercase tracking-[0.2em] text-[#d7a34b]">{t.ingredients.eyebrow}</p>
            <h2 className="mt-4 font-poppins text-[clamp(2.3rem,5vw,5.2rem)] font-extrabold uppercase leading-[0.9] tracking-[-0.055em]">{t.ingredients.title}</h2>
            <p className="mt-6 max-w-2xl font-poppins text-sm leading-7 text-white/70 sm:text-base sm:leading-8">{t.ingredients.content}</p>
            <p className="mt-8 border-t border-white/15 pt-5 font-poppins text-[10px] font-semibold uppercase tracking-[0.12em] text-[#e5c98f]">{t.ingredients.note}</p>
          </div>
        </div>
      </section>

      <section className="border-b border-[#b9812f]/30 px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24 xl:px-16">
        <div className="mx-auto w-full max-w-[1600px]">
          <p className="font-poppins text-[10px] font-semibold uppercase tracking-[0.2em] text-[#95672c]">{t.values.eyebrow}</p>
          <h2 className="mt-3 max-w-4xl font-poppins text-[clamp(2.3rem,5.6vw,5.8rem)] font-extrabold uppercase leading-[0.9] tracking-[-0.06em] text-[#34231a]">{t.values.title}</h2>
          <div className="mt-10 grid gap-3 md:grid-cols-3">
            <ValueCard icon={Gem} index="01" title={t.values.quality} description={t.values.qualityDesc} />
            <ValueCard icon={ScrollText} index="02" title={t.values.tradition} description={t.values.traditionDesc} />
            <ValueCard icon={Lightbulb} index="03" title={t.values.innovation} description={t.values.innovationDesc} />
          </div>
        </div>
      </section>

      <section className="bg-[#fffaf2] px-5 py-12 sm:px-8 sm:py-16 lg:px-12 lg:py-20 xl:px-16">
        <div className="mx-auto flex w-full max-w-[1600px] flex-col justify-between gap-8 border border-[#34231a] bg-[#34231a] p-6 text-white sm:p-10 lg:flex-row lg:items-end lg:p-14">
          <div className="max-w-4xl">
            <p className="flex items-center gap-2 font-poppins text-[10px] font-semibold uppercase tracking-[0.18em] text-[#d7a34b]"><MapPin className="h-4 w-4" />{t.cta.eyebrow}</p>
            <h2 className="mt-4 font-poppins text-[clamp(2.2rem,5vw,5.2rem)] font-extrabold uppercase leading-[0.9] tracking-[-0.055em]">{t.cta.title}</h2>
            <p className="mt-5 max-w-2xl font-poppins text-sm leading-7 text-white/70 sm:text-base">{t.cta.content}</p>
          </div>
          <Link href="/products" className="group inline-flex min-h-13 w-fit shrink-0 items-center gap-5 bg-[#d7a34b] px-6 py-3 font-poppins text-[11px] font-bold uppercase tracking-[0.1em] text-[#34231a] transition-colors hover:bg-[#efd49b] sm:px-8">
            <CakeSlice className="h-4 w-4" />
            {t.cta.button}
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1" />
          </Link>
        </div>
      </section>
    </main>
  );
}
