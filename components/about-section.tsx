"use client";

import { Card, CardContent } from "@/components/ui/card";
import { motion, type Variants } from "framer-motion";
import {
  Clock,
  Sparkles,
  ChefHat,
  Gem,
  Wheat,
  Heart,
} from "lucide-react";

const features = [
  {
    icon: Wheat,
    title: "Méthodes Traditionnelles",
    description:
      "Nous utilisons uniquement des techniques traditionnelles et des ingrédients authentiques importés directement du Maroc.",
    color: "from-amber-400 to-amber-500",
  },
  {
    icon: Gem,
    title: "Ingrédients Premium",
    description:
      "Chaque pâtisserie est faite avec les meilleures amandes, miel et épices provenant de fournisseurs marocains de confiance.",
    color: "from-amber-500 to-amber-600",
  },
  {
    icon: ChefHat,
    title: "Artisanat d'Art",
    description:
      "Nos maîtres pâtissiers ont été formés aux méthodes traditionnelles de la confiserie marocaine.",
    color: "from-amber-400 to-amber-500",
  },
  {
    icon: Clock,
    title: "Années d'Expérience",
    description:
      "Des décennies d'expertise dans la création de l'équilibre parfait des saveurs et des textures.",
    color: "from-amber-500 to-amber-600",
  },
];

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.16, 1, 0.3, 1],
    },
  },
};

export function AboutSection() {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-gradient-to-b from-[#fffaf3] via-white to-[#fff4e6] py-16 sm:py-20 lg:py-24"
    >
      <div className="absolute left-0 top-0 h-96 w-96 rounded-full bg-amber-200/20 blur-3xl" />
      <div className="absolute right-0 bottom-0 h-96 w-96 rounded-full bg-orange-200/20 blur-3xl" />
      <div className="absolute inset-0 opacity-[0.03] bg-[radial-gradient(#d4b05d_1px,transparent_1px)] [background-size:32px_32px]" />

      <div className="container relative mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mx-auto mb-12 max-w-3xl text-center sm:mb-16"
        >
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-amber-200 bg-white/70 px-4 py-2 text-sm font-medium text-amber-700 shadow-sm backdrop-blur">
            <Sparkles className="h-4 w-4 fill-amber-400 text-amber-400" />
            Notre Histoire
          </div>

          <h2 className="font-great-vibes text-4xl text-amber-500 sm:text-5xl md:text-6xl">
            Notre Héritage
          </h2>

          <p className="mx-auto mt-4 max-w-2xl font-playfair text-base leading-7 text-foreground/70 sm:text-lg md:text-xl">
            Un Voyage à Travers la Tradition Culinaire Marocaine
          </p>

          <div className="mx-auto mt-6 flex items-center justify-center gap-3">
            <div className="h-px w-12 sm:w-16 bg-gradient-to-r from-transparent to-amber-400" />
            <div className="h-2 w-2 rotate-45 rounded-sm bg-amber-400" />
            <div className="h-px w-12 sm:w-16 bg-gradient-to-l from-transparent to-amber-400" />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mx-auto mb-16 max-w-4xl"
        >
          <Card className="relative overflow-hidden rounded-[28px] border-0 bg-gradient-to-br from-white via-[#fefdfb] to-[#fff9f3] shadow-[0_12px_40px_rgba(212,176,93,0.15)] backdrop-blur-sm">
            <div className="absolute -right-12 -top-12 h-32 w-32 rounded-full bg-gradient-to-br from-amber-100/50 to-transparent blur-xl" />
            <div className="absolute -bottom-12 -left-12 h-32 w-32 rounded-full bg-gradient-to-tr from-amber-100/50 to-transparent blur-xl" />

            <CardContent className="relative p-6 sm:p-8 md:p-12">
              <div className="relative">
                <div className="absolute -left-2 -top-2 text-6xl font-serif leading-none text-amber-200/50 sm:-left-4 sm:-top-4 sm:text-8xl">
                  "
                </div>

                <p className="font-playfair text-center text-lg leading-relaxed text-foreground/80 sm:px-8 md:text-xl">
                  Depuis des générations, Pâtisseries Les Jumeaux perpétue
                  l&apos;art de la confection des pâtisseries marocaines
                  authentiques, en suivant des recettes ancestrales transmises à
                  travers les siècles. Chaque création raffinée reflète le riche
                  patrimoine culinaire du Maroc et raconte une histoire de
                  tradition et de passion.
                </p>

                <div className="mx-auto mt-6 h-px w-24 bg-gradient-to-r from-transparent via-amber-400 to-transparent" />
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
        >
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              variants={itemVariants}
              transition={{ delay: index * 0.1 }}
              className="h-full"
            >
              <Card className="group relative h-full overflow-hidden rounded-[24px] border-0 bg-gradient-to-b from-white via-[#fefdfb] to-[#fff9f3] shadow-[0_8px_30px_rgba(212,176,93,0.12)] transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_20px_50px_rgba(212,176,93,0.20)]">
                <div className="pointer-events-none absolute -inset-1 bg-gradient-to-r from-amber-200/0 via-amber-300/10 to-amber-200/0 opacity-0 blur-xl transition-opacity duration-500 group-hover:opacity-100" />

                <CardContent className="relative flex h-full flex-col items-center p-6 sm:p-7">
                  <div
                    className={`mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br ${feature.color} shadow-lg transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3 sm:h-20 sm:w-20`}
                  >
                    <feature.icon className="h-7 w-7 text-white sm:h-9 sm:w-9" />
                  </div>

                  <h3 className="mb-3 text-center font-playfair text-lg font-bold text-foreground sm:text-xl">
                    {feature.title}
                  </h3>

                  <p className="text-center text-sm leading-relaxed text-muted-foreground sm:text-base">
                    {feature.description}
                  </p>

                  <div className="mt-5 h-px w-12 rounded-full bg-gradient-to-r from-transparent via-amber-300 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                </CardContent>

                <div className="absolute -right-6 -top-6 h-16 w-16 rounded-full bg-gradient-to-br from-amber-100/30 to-transparent blur-lg opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
              </Card>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="mx-auto mt-16 max-w-2xl text-center"
        >
          <div className="rounded-[28px] border border-amber-100 bg-gradient-to-r from-amber-50/80 via-white to-amber-50/80 p-6 shadow-sm backdrop-blur sm:p-8">
            <Heart className="mx-auto mb-4 h-10 w-10 text-amber-500" />
            <h3 className="mb-3 font-playfair text-xl font-bold text-foreground sm:text-2xl">
              Fait avec Amour & Tradition
            </h3>
            <p className="text-sm text-muted-foreground sm:text-base">
              Chaque pâtisserie est préparée quotidiennement dans notre atelier
              avec les mêmes méthodes transmises de génération en génération.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}