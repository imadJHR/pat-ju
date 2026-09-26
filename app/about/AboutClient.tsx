"use client";

import type { ElementType } from "react";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight, CakeSlice, Gem, Lightbulb, MapPin, ScrollText } from "@/components/brand-icons";
import { motion } from "framer-motion";

import heritageImage from "@/public/a2.jpg";
import atelierImage from "@/public/a3.jpg";
import signatureCake from "@/public/pat (45).jpg";

type Language = "fr" | "ar" | "en";

const translations = {
  fr: {
    title: "Pâtisserie Les Jumeaux à Casablanca",
    subtitle: "Pâtisserie, gâteaux et boulangerie",
    eyebrow: "Pâtisserie & boulangerie à Casablanca",
    introduction: "Une sélection de pâtisseries marocaines, de gâteaux et de créations pour les moments à partager.",
    explore: "Découvrir notre histoire",
    stats: [["Casa", "Pâtisserie à Casablanca"], ["04", "Adresses référencées"], ["FR", "Accueil en français"]],
    heritage: {
      eyebrow: "Les activités",
      title: "Les catégories du catalogue",
      introduction: "Les Jumeaux présente à Casablanca un catalogue de pâtisserie et de boulangerie, consultable en ligne par catégories.",
      era1_year: "Pâtisserie",
      era1_title: "Gâteaux et pâtisseries",
      era1_content: "Le catalogue regroupe des pâtisseries et des gâteaux sous différentes références.",
      era2_year: "Boulangerie",
      era2_title: "Pains et viennoiseries",
      era2_content: "Les catégories Boulangerie et Viennoiserie permettent de retrouver les produits correspondants.",
      era3_year: "Autres catégories",
      era3_title: "Beldi et salé",
      era3_content: "Le catalogue comporte également les catégories Beldi et Salé.",
    },
    craftsmanship: {
      eyebrow: "Le savoir-faire",
      title: "Le goût des créations",
      content: "Le catalogue permet de parcourir les pâtisseries, les gâteaux, les viennoiseries et les produits de boulangerie proposés sous le nom Les Jumeaux.",
      note: "Les catégories telles qu’elles figurent au catalogue",
    },
    ingredients: {
      eyebrow: "La sélection",
      title: "La justesse des produits",
      content: "Le catalogue met en avant des pâtisseries marocaines, gâteaux, viennoiseries et coffrets travaillés avec soin. Chaque fiche produit conserve ses informations propres, sans promesse ajoutée.",
      note: "Des informations produit conservées depuis le catalogue existant.",
    },
    values: {
      eyebrow: "Informations utiles",
      title: "Parcourir et contacter",
      quality: "Le catalogue",
      qualityDesc: "Consultez les catégories et les fiches produit disponibles en ligne.",
      tradition: "Les adresses",
      traditionDesc: "Retrouvez les lieux et les informations publiés sur la page Contact.",
      innovation: "Les demandes",
      innovationDesc: "Un formulaire dédié permet de transmettre une demande de gâteau personnalisé.",
    },
    cta: {
      eyebrow: "Les Jumeaux · Casablanca",
      title: "Les Jumeaux à Casablanca",
      content: "Consultez les coordonnées et les lieux répertoriés avant votre visite.",
      button: "Voir les adresses",
    },
    breadcrumb: { home: "Accueil", about: "À Propos" },
  },
  en: {
    title: "Les Jumeaux",
    subtitle: "Pastry and bakery excellence in Casablanca",
    eyebrow: "Pastry and bakery in Casablanca",
    introduction: "A selection of Moroccan pastries, cakes and creations for moments to share.",
    explore: "Discover our story",
    stats: [["Casa", "Pastry in Casablanca"], ["04", "Listed locations"], ["FR", "French catalog"]],
    heritage: {
      eyebrow: "Our journey",
      title: "A signature rooted in Casablanca",
      introduction: "Three markers, one standard: a generous catalog, refined creations and accessible locations across the city.",
      era1_year: "Creations",
      era1_title: "The Les Jumeaux taste",
      era1_content: "Pastries, bakery, viennoiserie and celebration cakes make up the Les Jumeaux universe.",
      era2_year: "Workshop",
      era2_title: "Daily craft",
      era2_content: "The catalog highlights precise gestures, careful finishing and generous presentation.",
      era3_year: "Casa",
      era3_title: "Several locations",
      era3_content: "Les Jumeaux welcomes customers in Casablanca, with locations listed in the site's practical information.",
    },
    craftsmanship: {
      eyebrow: "Our craft",
      title: "A taste for every occasion",
      content: "Our master bakers and pastry chefs craft every creation by hand. From dough preparation to delicate decorative details, each gesture reflects unique expertise and unwavering passion.",
      note: "Made daily in our workshop",
    },
    ingredients: {
      eyebrow: "Our selection",
      title: "Product clarity",
      content: "The catalog presents Moroccan pastries, cakes, viennoiseries and gift boxes with care. Each product keeps its own existing information, without added claims.",
      note: "Product information is preserved from the existing catalog.",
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
    eyebrow: "حلويات ومخبوزات في الدار البيضاء",
    introduction: "تشكيلة من الحلويات المغربية والكعكات والإبداعات للحظات المشتركة.",
    explore: "اكتشف قصتنا",
    stats: [["كازا", "حلويات في الدار البيضاء"], ["04", "عناوين مذكورة"], ["FR", "كتالوج بالفرنسية"]],
    heritage: {
      eyebrow: "مسيرتنا",
      title: "بصمة في الدار البيضاء",
      introduction: "ثلاث علامات ومعيار واحد: كتالوج غني، إبداعات أنيقة، وعناوين مذكورة داخل المدينة.",
      era1_year: "إبداعات",
      era1_title: "مذاق Les Jumeaux",
      era1_content: "تشكل الحلويات والمخبوزات والڤيونواظري وكعكات المناسبات عالم Les Jumeaux.",
      era2_year: "الورشة",
      era2_title: "حرفة يومية",
      era2_content: "يعكس الكتالوج دقة العمل، العناية بالتشطيب، والتقديم السخي.",
      era3_year: "كازا",
      era3_title: "عدة عناوين",
      era3_content: "تستقبل Les Jumeaux زبائنها في الدار البيضاء، مع عناوين مذكورة في معلومات الموقع العملية.",
    },
    craftsmanship: {
      eyebrow: "خبرتنا",
      title: "حرفة الصانع",
      content: "يصنع خبراؤنا من الخبازين والحلوانيين كل إبداع يدوياً. من إعداد العجين إلى أدق الزخارف، يشهد كل تفصيل على خبرة فريدة وشغف لا يتزعزع.",
      note: "يُحضّر يومياً داخل ورشتنا",
    },
    ingredients: {
      eyebrow: "اختيارنا",
      title: "وضوح المنتجات",
      content: "يعرض الكتالوج حلويات مغربية، كعكات، ڤيونواظري وصناديق هدايا بعناية. تحتفظ كل صفحة منتج بمعلوماتها الموجودة دون وعود إضافية.",
      note: "معلومات المنتجات محفوظة من الكتالوج الحالي.",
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
              Pâtisserie Les Jumeaux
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
          <Link href="/contact" className="inline-flex min-h-13 w-fit items-center border border-white/45 px-6 py-3 font-poppins text-[11px] font-bold uppercase tracking-[0.1em] text-white transition-colors hover:border-[#efd49b] hover:text-[#efd49b]">
            Coordonnées et adresses
          </Link>
        </div>
      </section>
    </main>
  );
}
