"use client"

import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { MoroccanDivider } from "@/components/moroccan-divider"
import { Gem, ScrollText, Lightbulb, ArrowRight } from "@/components/brand-icons"
import { motion } from "framer-motion"

// --- Composant réutilisable ValueCard ---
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

export default function AboutPageClient() {
  // Contenu en français directement dans un objet
  const content = {
    title: "Notre Histoire",
    subtitle: "Trois Générations de Passion Pâtissière",
    heritage: {
      title: "Un Héritage Familial Précieux",
      era1_year: "2008",
      era1_title: "La Fondation par Mohammed",
      era1_content: "Dans les ruelles parfumées de la médina de Fès, notre grand-père Ahmed allume le premier four, posant la première pierre d'un héritage de saveurs.",
      era2_year: "1985",
      era2_title: "La Transmission du Savoir",
      era2_content: "Son fils, Mustafa, reprend le flambeau. Il modernise l'atelier tout en préservant scrupuleusement les recettes et techniques ancestrales qui font notre renommée.",
      era3_year: "Aujourd'hui",
      era3_title: "L'Innovation dans la Tradition",
      era3_content: "La troisième génération, nous continuons de faire vivre cet art. Nous marions l'authenticité des goûts d'antan avec une créativité contemporaine, pour vous offrir des émotions uniques.",
    },
    craftsmanship: {
      title: "Le Geste de l'Artisan",
      content: "Nos maîtres pâtissiers, formés dans le respect de la tradition, façonnent chaque création à la main. De la préparation de la pâte feuilletée aux délicats motifs de décoration, chaque geste témoigne d'un savoir-faire unique et d'une passion inébranlable.",
    },
    ingredients: {
      title: "Le Secret de nos Ingrédients",
      content: "Nous sélectionnons uniquement les trésors de notre terroir : miel pur de l'Atlas, amandes de Tafilalet baignées de soleil, et fleur d'oranger distillée traditionnellement.",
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
      title: "Goûtez à notre Histoire",
      content: "Chaque pâtisserie est un chapitre de notre livre de famille. Nous vous invitons à le découvrir.",
      button: "Découvrir nos Créations",
    },
    breadcrumb: { home: "Accueil", about: "À Propos" },
  }

  return (
    <div className="min-h-screen bg-white">
      {/* --- Section En-tête --- */}
      <header className="relative z-30 pt-24 sm:pt-28 pb-8">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 font-poppins text-sm text-neutral-600">
            <Link href="/" className="transition-colors hover:text-[#cbad8c]">
              {content.breadcrumb.home}
            </Link>
            <span>/</span>
            <span className="font-medium text-[#cbad8c]">{content.breadcrumb.about}</span>
          </nav>
        </div>
      </header>

      {/* --- Section Héro --- */}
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
            {content.title}
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-playfair text-xl sm:text-2xl md:text-3xl text-neutral-600 max-w-3xl mx-auto"
          >
            {content.subtitle}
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
      
      {/* --- Section Chronologie --- */}
      <section className="py-16 sm:py-20 lg:py-24 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center font-playfair text-3xl sm:text-4xl text-neutral-900 font-semibold mb-12 sm:mb-16"
            >
              {content.heritage.title}
            </motion.h2>

            <div className="relative space-y-12 sm:space-y-16 after:absolute after:inset-y-0 after:w-0.5 after:bg-[#cbad8c]/20 after:left-5">
              {/* Élément 1 */}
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
                    {content.heritage.era1_year}
                  </p>
                  <h3 className="font-playfair text-xl sm:text-2xl font-semibold text-neutral-900 mb-3">
                    {content.heritage.era1_title}
                  </h3>
                  <p className="font-poppins text-neutral-600 leading-relaxed">
                    {content.heritage.era1_content}
                  </p>
                </div>
              </motion.div>

              {/* Élément 2 */}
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
                    {content.heritage.era2_year}
                  </p>
                  <h3 className="font-playfair text-xl sm:text-2xl font-semibold text-neutral-900 mb-3">
                    {content.heritage.era2_title}
                  </h3>
                  <p className="font-poppins text-neutral-600 leading-relaxed">
                    {content.heritage.era2_content}
                  </p>
                </div>
              </motion.div>

              {/* Élément 3 */}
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
                    {content.heritage.era3_year}
                  </p>
                  <h3 className="font-playfair text-xl sm:text-2xl font-semibold text-neutral-900 mb-3">
                    {content.heritage.era3_title}
                  </h3>
                  <p className="font-poppins text-neutral-600 leading-relaxed">
                    {content.heritage.era3_content}
                  </p>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>
      
      {/* --- Section Savoir-Faire --- */}
      <section className="py-16 sm:py-20 lg:py-24 bg-gradient-to-b from-[#cbad8c]/5 to-white overflow-hidden">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 xl:gap-20 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative aspect-square lg:order-last"
            >
              <Image
                src="/images/moroccan-pastry-chef-hands.jpg"
                alt="Artisan pâtissier façonnant des douceurs marocaines"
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
                {content.craftsmanship.title}
              </h2>
              <MoroccanDivider />
              <p className="font-poppins text-neutral-600 leading-relaxed text-base sm:text-lg">
                {content.craftsmanship.content}
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* --- Section Ingrédients --- */}
      <section className="py-16 sm:py-20 lg:py-24 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-3xl mx-auto mb-12 sm:mb-16"
          >
            <h2 className="font-playfair text-3xl sm:text-4xl font-semibold text-neutral-900 mb-6">
              {content.ingredients.title}
            </h2>
            <MoroccanDivider className="mb-6" />
            <p className="font-poppins text-neutral-600 leading-relaxed text-base sm:text-lg">
              {content.ingredients.content}
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8 max-w-4xl mx-auto">
            {[
              { src: "/images/almonds.jpg", alt: "Amandes de Tafilalet", title: "Amandes de Tafilalet" },
              { src: "/images/honey.jpg", alt: "Miel de l'Atlas", title: "Miel de l'Atlas" },
              { src: "/images/orange-blossom.jpg", alt: "Eau de fleur d'oranger", title: "Fleur d'Oranger" }
            ].map((ingredient, index) => (
              <motion.div
                key={ingredient.title}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center group col-span-2 md:col-span-1 first:col-span-2 md:first:col-span-1"
              >
                <div className="relative aspect-square rounded-full overflow-hidden mb-4 shadow-md ring-4 ring-[#cbad8c]/10 group-hover:ring-[#cbad8c]/20 transition-all">
                  <Image 
                    src={ingredient.src} 
                    alt={ingredient.alt} 
                    fill 
                    sizes="(max-width: 768px) 50vw, 33vw" 
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <h3 className="font-poppins font-semibold text-neutral-900">
                  {ingredient.title}
                </h3>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      
      {/* --- Section Valeurs --- */}
      <section className="py-16 sm:py-20 lg:py-24 bg-gradient-to-b from-[#cbad8c]/5 to-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 sm:mb-16">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="font-playfair text-3xl sm:text-4xl font-semibold text-neutral-900"
            >
              {content.values.title}
            </motion.h2>
            <MoroccanDivider className="mx-auto mt-6" />
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 max-w-6xl mx-auto">
            <ValueCard 
              icon={Gem} 
              title={content.values.quality} 
              description={content.values.qualityDesc} 
            />
            <ValueCard 
              icon={ScrollText} 
              title={content.values.tradition} 
              description={content.values.traditionDesc} 
            />
            <ValueCard 
              icon={Lightbulb}
              title={content.values.innovation} 
              description={content.values.innovationDesc} 
            />
          </div>
        </div>
      </section>

      {/* --- Section Appel à l'Action (CTA) --- */}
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
            <h2 className="font-playfair text-3xl sm:text-4xl font-semibold mb-4">
              {content.cta.title}
            </h2>
            
            <p className="font-poppins text-base sm:text-lg max-w-2xl mx-auto mb-8 opacity-90">
              {content.cta.content}
            </p>

            <Link href="/products">
              <Button 
                size="lg" 
                className="rounded-full bg-white font-poppins font-semibold text-[#8b7355] hover:bg-white/90 shadow-lg h-12 sm:h-14 px-8 group"
              >
                {content.cta.button}
                <ArrowRight className="h-5 w-5 ml-2 transition-transform group-hover:translate-x-1" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
