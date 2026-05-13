"use client"

import { MoroccanDivider } from "@/components/moroccan-divider"
import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import logo from "@/public/logo.png"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Gem, ScrollText, Sparkles, ArrowRight, MapPin } from "lucide-react"
import { motion } from "framer-motion"

const ValueCard = ({ 
  icon: Icon, 
  title, 
  description 
}: { 
  icon: React.ElementType
  title: string
  description: string 
}) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5 }}
  >
    <Card className="group overflow-hidden rounded-3xl border border-[#cbad8c]/20 bg-white shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-2">
      <CardContent className="p-8 text-center">
        <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-[#cbad8c]/10 ring-4 ring-[#cbad8c]/5 transition-all duration-300 group-hover:bg-[#cbad8c]/20 group-hover:ring-[#cbad8c]/10">
          <Icon className="h-10 w-10 text-[#cbad8c]" />
        </div>
        <h3 className="font-playfair text-2xl font-semibold text-neutral-900 mb-3">
          {title}
        </h3>
        <p className="font-poppins text-neutral-600 leading-relaxed">
          {description}
        </p>
      </CardContent>
    </Card>
  </motion.div>
)

export default function AboutClient() {
  const [language, setLanguage] = useState<"fr" | "ar" | "en">("fr")

  const translations = {
    fr: {
      title: "Les Jumeaux",
      subtitle: "L'Excellence Pâtissière et Boulangère à Casablanca",
      heritage: {
        title: "Notre Histoire : Tradition et Expansion",
        era1_year: "1952",
        era1_title: "Les Racines de la Maison",
        era1_content: "La première pierre de notre héritage est posée, guidée par une passion pour les saveurs authentiques du Maroc.",
        era2_year: "1985",
        era2_title: "Transmission et Évolution",
        era2_content: "La seconde génération reprend le flambeau, modernisant l'artisanat pour répondre à l'attrait croissant de Casablanca pour la qualité.",
        era3_year: "Aujourd'hui",
        era3_title: "Pâtisserie Les Jumeaux : Multiple Adresses",
        era3_content: "Nous servons nos clients depuis nos multiples adresses à **Casablanca** (Florida, Moustakbal, Ain sebaa), assurant la même excellence dans la **Pâtisserie, la Boulangerie et la Viennoiserie**.",
      },
      craftsmanship: {
        title: "Le Geste de l'Artisan",
        content: "Nos maîtres boulangers et pâtissiers façonnent chaque création à la main. De la préparation de la pâte aux délicats motifs de décoration, chaque geste témoigne d'un savoir-faire unique et d'une passion inébranlable.",
      },
      ingredients: {
        title: "Le Secret de nos Ingrédients",
        content: "Nous sélectionnons uniquement les trésors de notre terroir : miel pur de l'Atlas, amandes de Tafilalet, et fleur d'oranger distillée traditionnellement. C'est notre engagement envers la **Qualité Premium**.",
      },
      values: {
        title: "Nos Valeurs Fondamentales",
        quality: "Qualité Premium",
        qualityDesc: "Des ingrédients nobles pour un goût d'exception.",
        tradition: "Respect des Traditions",
        traditionDesc: "Des recettes ancestrales qui racontent une histoire.",
        innovation: "Innovation Créative",
        innovationDesc: "Des créations inspirées qui surprennent les palais.",
      },
      cta: {
        title: "Visitez l'une de nos adresses à Casablanca",
        content: "Chaque pâtisserie est un chapitre de notre livre de famille. Nous vous invitons à le découvrir.",
        button: "Découvrir nos Créations",
      },
      breadcrumb: { home: "Accueil", about: "À Propos" },
    },
    ar: {
      title: "التوأم",
      subtitle: "التميز في الحلويات والمخبوزات بالدار البيضاء",
      heritage: {
        title: "قصتنا: تقليد وتوسع",
        era1_year: "1952",
        era1_title: "جذور الدار",
        era1_content: "وُضِعت اللبنة الأولى لإرثنا، مدفوعة بشغف النكهات الأصيلة للمغرب.",
        era2_year: "1985",
        era2_title: "التوارث والتطور",
        era2_content: "تولت الجيل الثاني المشعل، مجددًا الحرفية لتلبية الإقبال المتزايد في الدار البيضاء على الجودة.",
        era3_year: "اليوم",
        era3_title: "حلويات التوأم: عدة فروع",
        era3_content: "نخدم زبائننا من خلال عدة فروع في **الدار البيضاء** (فلوريدا، المستقبل، عين السبع)، مع الحفاظ على نفس التميز في **الحلويات، المخبوزات والڤيونواظري**.",
      },
      craftsmanship: {
        title: "حرفة الصانع",
        content: "يصنع خبراؤنا من الخبازين والحلوانيين كل إبداع يدويًا. من إعداد العجين إلى أدق الزخارف، يشهد كل تفصيل على خبرة فريدة وشغف لا يتزعزع.",
      },
      ingredients: {
        title: "سر مكوّناتنا",
        content: "نختار فقط كنوز تراثنا: عسل الأطلس النقي، لوز تافيلالت، وزهر البرتقال المقطر تقليديًا. إنه التزامنا تجاه **الجودة الممتازة**.",
      },
      values: {
        title: "قيمنا الأساسية",
        quality: "جودة ممتازة",
        qualityDesc: "مكوّنات نبيلة لنكهة استثنائية.",
        tradition: "احترام التقاليد",
        traditionDesc: "وصفات عريقة تحكي قصة.",
        innovation: "ابتكار إبداعي",
        innovationDesc: "إبداعات ملهمة تفاجئ الأذواق.",
      },
      cta: {
        title: "زوروا أحد فروعنا في الدار البيضاء",
        content: "كل محل حلويات هو فصل من كتاب عائلتنا. ندعوكم لاكتشافه.",
        button: "اكتشف إبداعاتنا",
      },
      breadcrumb: { home: "الرئيسية", about: "من نحن" },
    },
    en: {
      title: "Les Jumeaux",
      subtitle: "Pastry and Bakery Excellence in Casablanca",
      heritage: {
        title: "Our Story: Tradition and Growth",
        era1_year: "1952",
        era1_title: "The Roots of the House",
        era1_content: "The foundation of our heritage was laid, driven by a passion for Morocco's authentic flavors.",
        era2_year: "1985",
        era2_title: "Transmission and Evolution",
        era2_content: "The second generation took over, modernizing the craft to meet Casablanca's growing demand for quality.",
        era3_year: "Today",
        era3_title: "Les Jumeaux Pastry: Multiple Locations",
        era3_content: "We proudly serve our customers from multiple locations in **Casablanca** (Florida, Moustakbal, Ain Sebaa), delivering the same excellence in **Pastry, Bakery, and Viennoiserie**.",
      },
      craftsmanship: {
        title: "The Artisan's Touch",
        content: "Our master bakers and pastry chefs craft every creation by hand. From dough preparation to delicate decorative details, each gesture reflects unique expertise and unwavering passion.",
      },
      ingredients: {
        title: "The Secret of Our Ingredients",
        content: "We carefully select treasures from our land: pure Atlas honey, Tafilalet almonds, and traditionally distilled orange blossom. This is our commitment to **Premium Quality**.",
      },
      values: {
        title: "Our Core Values",
        quality: "Premium Quality",
        qualityDesc: "Noble ingredients for an exceptional taste.",
        tradition: "Respect for Traditions",
        traditionDesc: "Ancestral recipes that tell a story.",
        innovation: "Creative Innovation",
        innovationDesc: "Inspired creations that delight every palate.",
      },
      cta: {
        title: "Visit One of Our Locations in Casablanca",
        content: "Each pastry shop is a chapter in our family book. We invite you to discover it.",
        button: "Discover Our Creations",
      },
      breadcrumb: { home: "Home", about: "About Us" },
    }
  }

  const t = translations[language]

  return (
    <div className={`min-h-screen bg-white ${language === "ar" ? "rtl" : "ltr"}`} dir={language === "ar" ? "rtl" : "ltr"}>
      {/* Header Section */}
      <header className="relative z-30 pt-24 sm:pt-28 pb-8">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            {/* Breadcrumb */}
            <nav aria-label="Breadcrumb" className="flex items-center gap-2 font-poppins text-sm text-neutral-600">
              <Link href="/" className="transition-colors hover:text-[#cbad8c]">
                {t.breadcrumb.home}
              </Link>
              <span className="rtl:hidden">/</span>
              <span className="ltr:hidden">\</span>
              <span className="font-medium text-[#cbad8c]">{t.breadcrumb.about}</span>
            </nav>

            {/* Language Switcher */}
            <div className="inline-flex gap-1 rounded-full border border-[#cbad8c]/20 bg-white p-1 shadow-sm">
              {(["fr", "en", "ar"] as const).map(lang => (
                <button
                  key={lang}
                  onClick={() => setLanguage(lang)}
                  className={`px-4 py-1.5 text-xs font-semibold rounded-full transition-all ${
                    language === lang
                      ? "bg-gradient-to-r from-[#cbad8c] to-[#b89968] text-white shadow-sm"
                      : "text-neutral-600 hover:text-[#cbad8c]"
                  }`}
                >
                  {lang.toUpperCase()}
                </button>
              ))}
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#cbad8c]/5 to-white pt-12 pb-20">
        {/* Background Decorations */}
        <div className="absolute left-0 top-0 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#cbad8c]/10 blur-3xl" />
        <div className="absolute right-0 bottom-0 h-96 w-96 translate-x-1/2 translate-y-1/2 rounded-full bg-[#cbad8c]/10 blur-3xl" />

        <div className="container relative mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="font-great-vibes text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-[#cbad8c] mb-4"
          >
            {t.title}
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-playfair text-xl sm:text-2xl md:text-3xl text-neutral-600 max-w-3xl mx-auto"
          >
            {t.subtitle}
          </motion.p>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <MoroccanDivider className="mt-8" />
          </motion.div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-16 sm:py-20 lg:py-24 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center font-playfair text-3xl sm:text-4xl text-neutral-900 font-semibold mb-12 sm:mb-16"
            >
              {t.heritage.title}
            </motion.h2>

            <div className="relative space-y-12 sm:space-y-16 after:absolute after:inset-y-0 after:w-0.5 after:bg-[#cbad8c]/20 after:left-5 rtl:after:right-5 rtl:after:left-auto">
              {/* Timeline Item 1 */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="relative flex items-start gap-6 sm:gap-8"
              >
                <div className="flex-shrink-0 w-10 h-10 bg-gradient-to-r from-[#cbad8c] to-[#b89968] rounded-full flex items-center justify-center font-bold text-white shadow-md z-10">
                  1
                </div>
                <div className="flex-1 pt-1">
                  <p className="font-poppins font-bold text-[#cbad8c] text-sm mb-2">
                    {t.heritage.era1_year}
                  </p>
                  <h3 className="font-playfair text-xl sm:text-2xl font-semibold text-neutral-900 mb-3">
                    {t.heritage.era1_title}
                  </h3>
                  <p className="font-poppins text-neutral-600 leading-relaxed">
                    {t.heritage.era1_content}
                  </p>
                </div>
              </motion.div>

              {/* Timeline Item 2 */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="relative flex items-start gap-6 sm:gap-8"
              >
                <div className="flex-shrink-0 w-10 h-10 bg-gradient-to-r from-[#cbad8c] to-[#b89968] rounded-full flex items-center justify-center font-bold text-white shadow-md z-10">
                  2
                </div>
                <div className="flex-1 pt-1">
                  <p className="font-poppins font-bold text-[#cbad8c] text-sm mb-2">
                    {t.heritage.era2_year}
                  </p>
                  <h3 className="font-playfair text-xl sm:text-2xl font-semibold text-neutral-900 mb-3">
                    {t.heritage.era2_title}
                  </h3>
                  <p className="font-poppins text-neutral-600 leading-relaxed">
                    {t.heritage.era2_content}
                  </p>
                </div>
              </motion.div>

              {/* Timeline Item 3 */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="relative flex items-start gap-6 sm:gap-8"
              >
                <div className="flex-shrink-0 w-10 h-10 bg-gradient-to-r from-[#cbad8c] to-[#b89968] rounded-full flex items-center justify-center font-bold text-white shadow-md z-10">
                  3
                </div>
                <div className="flex-1 pt-1">
                  <p className="font-poppins font-bold text-[#cbad8c] text-sm mb-2">
                    {t.heritage.era3_year}
                  </p>
                  <h3 className="font-playfair text-xl sm:text-2xl font-semibold text-neutral-900 mb-3">
                    {t.heritage.era3_title}
                  </h3>
                  <p className="font-poppins text-neutral-600 leading-relaxed">
                    {t.heritage.era3_content}
                  </p>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Craftsmanship Section */}
      <section className="py-16 sm:py-20 lg:py-24 bg-gradient-to-b from-[#cbad8c]/5 to-white overflow-hidden">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 xl:gap-20 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative aspect-[4/5] lg:order-last"
            >
              <Image
                src={logo}
                alt="Artisan pastry chef crafting Moroccan sweets"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="rounded-3xl object-cover shadow-lg"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="space-y-6 lg:order-first"
            >
              <h2 className="font-playfair text-3xl sm:text-4xl font-semibold text-neutral-900">
                {t.craftsmanship.title}
              </h2>
              <MoroccanDivider />
              <p className="font-poppins text-neutral-600 leading-relaxed text-base sm:text-lg">
                {t.craftsmanship.content}
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Ingredients Section */}
      <section className="py-16 sm:py-20 lg:py-24 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto text-center"
          >
            <h2 className="font-playfair text-3xl sm:text-4xl font-semibold text-neutral-900 mb-6">
              {t.ingredients.title}
            </h2>
            <MoroccanDivider className="mb-8" />
            <p className="font-poppins text-neutral-600 leading-relaxed text-base sm:text-lg">
              {t.ingredients.content}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 sm:py-20 lg:py-24 bg-gradient-to-b from-[#cbad8c]/5 to-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 sm:mb-16">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="font-playfair text-3xl sm:text-4xl font-semibold text-neutral-900"
            >
              {t.values.title}
            </motion.h2>
            <MoroccanDivider className="mx-auto mt-6" />
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 max-w-6xl mx-auto">
            <ValueCard 
              icon={Gem} 
              title={t.values.quality} 
              description={t.values.qualityDesc} 
            />
            <ValueCard 
              icon={ScrollText} 
              title={t.values.tradition} 
              description={t.values.traditionDesc} 
            />
            <ValueCard 
              icon={Sparkles} 
              title={t.values.innovation} 
              description={t.values.innovationDesc} 
            />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 sm:py-20 lg:py-24 bg-gradient-to-r from-[#8b7355] to-[#6d5a42] text-white relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute left-0 top-0 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/5 blur-3xl" />
        <div className="absolute right-0 bottom-0 h-64 w-64 translate-x-1/2 translate-y-1/2 rounded-full bg-white/5 blur-3xl" />

        <div className="container relative mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-5 py-2.5 font-poppins text-sm font-semibold text-white shadow-sm backdrop-blur-sm mb-6">
              <MapPin className="h-4 w-4" />
              Casablanca
            </div>

            <h2 className="font-playfair text-3xl sm:text-4xl font-semibold mb-4">
              {t.cta.title}
            </h2>
            
            <p className="font-poppins text-base sm:text-lg max-w-2xl mx-auto mb-8 opacity-90">
              {t.cta.content}
            </p>

            <Link href="/products">
              <Button 
                size="lg" 
                className="rounded-full bg-white font-poppins font-semibold text-[#8b7355] hover:bg-white/90 shadow-lg h-12 sm:h-14 px-8 group"
              >
                {t.cta.button}
                <ArrowRight className="h-5 w-5 ml-2 transition-transform group-hover:translate-x-1 rtl:mr-2 rtl:ml-0 rtl:group-hover:-translate-x-1" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  )
}