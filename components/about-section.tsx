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
      "Techniques ancestrales et ingrédients authentiques du Maroc.",
    color: "from-[#cbad8c] to-[#b89968]",
  },
  {
    icon: Gem,
    title: "Ingrédients Premium",
    description:
      "Amandes, miel et épices des meilleurs fournisseurs marocains.",
    color: "from-[#b89968] to-[#a08050]",
  },
  {
    icon: ChefHat,
    title: "Artisanat d'Art",
    description:
      "Maîtres pâtissiers formés aux méthodes traditionnelles.",
    color: "from-[#cbad8c] to-[#d4a574]",
  },
  {
    icon: Clock,
    title: "Années d'Expérience",
    description:
      "Décennies d'expertise dans l'art de la pâtisserie.",
    color: "from-[#b89968] to-[#cbad8c]",
  },
];

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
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
      ease: [0.25, 0.4, 0.25, 1],
    },
  },
};

export function AboutSection() {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-white py-20 sm:py-24 lg:py-32"
    >
      {/* Subtle decorative background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute left-0 top-0 h-[600px] w-[600px] -translate-x-1/3 -translate-y-1/3 rounded-full bg-[#cbad8c]/5 blur-3xl" />
        <div className="absolute bottom-0 right-0 h-[700px] w-[700px] translate-x-1/3 translate-y-1/3 rounded-full bg-[#cbad8c]/5 blur-3xl" />
      </div>

      <div className="container relative mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mx-auto mb-16 max-w-3xl text-center sm:mb-20"
        >
          {/* Badge */}
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            viewport={{ once: true }}
            className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-[#cbad8c]/30 bg-white/80 px-5 py-2.5 backdrop-blur-sm"
          >
            <Sparkles className="h-4 w-4 fill-[#cbad8c] text-[#cbad8c]" />
            <span className="font-poppins text-xs font-semibold uppercase tracking-[0.2em] text-[#8b7355]">
              Notre Cœur
            </span>
          </motion.div>

          {/* Main Title */}
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            viewport={{ once: true }}
            className="mb-4 font-playfair text-4xl font-semibold text-neutral-900 sm:text-5xl lg:text-6xl"
          >
            Notre Héritage
          </motion.h2>

          {/* Divider */}
          <motion.div
            initial={{ scaleX: 0, opacity: 0 }}
            whileInView={{ scaleX: 1, opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            viewport={{ once: true }}
            className="mx-auto mb-6 flex items-center justify-center gap-3"
          >
            <div className="h-px w-16 bg-gradient-to-r from-transparent to-[#cbad8c]/40" />
            <div className="h-1.5 w-1.5 rounded-full bg-[#cbad8c]" />
            <div className="h-px w-16 bg-gradient-to-l from-transparent to-[#cbad8c]/40" />
          </motion.div>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            viewport={{ once: true }}
            className="font-great-vibes text-2xl text-[#cbad8c] sm:text-3xl lg:text-4xl"
          >
            Générations de passion, traditions de saveurs
          </motion.p>
        </motion.div>

        {/* Main Story Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mx-auto mb-16 max-w-4xl sm:mb-20"
        >
          <div className="rounded-3xl border border-[#cbad8c]/20 bg-gradient-to-br from-white to-[#cbad8c]/5 p-8 shadow-lg sm:p-12">
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              viewport={{ once: true }}
              className="text-center font-poppins text-lg leading-relaxed text-neutral-700 sm:text-xl"
            >
              Depuis 1995, nous perpétuons l&apos;art authentique de la
              pâtisserie marocaine. Chaque création raconte l&apos;histoire de
              nos ancêtres, de leurs traditions et de leur amour pour la
              délicatesse des saveurs.
            </motion.p>

            {/* Decorative Line */}
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              transition={{ delay: 0.5, duration: 0.6 }}
              viewport={{ once: true }}
              className="mx-auto mt-8 h-px w-24 bg-gradient-to-r from-transparent via-[#cbad8c] to-transparent"
            />
          </div>
        </motion.div>

        {/* Features Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mb-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8"
        >
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.title}
                variants={itemVariants}
                className="group"
              >
                <div className="h-full rounded-3xl border border-[#cbad8c]/20 bg-white p-8 shadow-sm transition-all duration-500 hover:-translate-y-2 hover:shadow-xl hover:shadow-[#cbad8c]/10">
                  {/* Icon */}
                  <motion.div
                    initial={{ scale: 0, rotate: -180 }}
                    whileInView={{ scale: 1, rotate: 0 }}
                    transition={{
                      delay: index * 0.1 + 0.3,
                      type: "spring",
                      stiffness: 200,
                    }}
                    viewport={{ once: true }}
                    className={`mb-5 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${feature.color} shadow-lg shadow-[#cbad8c]/30 transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6`}
                  >
                    <Icon className="h-7 w-7 text-white" />
                  </motion.div>

                  {/* Content */}
                  <h3 className="mb-3 font-playfair text-xl font-semibold text-neutral-900">
                    {feature.title}
                  </h3>
                  <p className="font-poppins text-sm leading-relaxed text-neutral-600">
                    {feature.description}
                  </p>

                  {/* Hover Line */}
                  <motion.div
                    initial={{ scaleX: 0 }}
                    whileHover={{ scaleX: 1 }}
                    transition={{ duration: 0.3 }}
                    className="mt-5 h-1 w-12 rounded-full bg-gradient-to-r from-[#cbad8c] to-transparent"
                    style={{ transformOrigin: "left" }}
                  />
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Love Section */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-2xl text-center"
        >
          <div className="group rounded-3xl border border-[#cbad8c]/30 bg-gradient-to-br from-[#cbad8c]/10 to-[#cbad8c]/5 p-10 shadow-lg transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-[#cbad8c]/20 sm:p-12">
            <motion.div
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            >
              <Heart
                className="mx-auto mb-6 h-14 w-14 fill-[#cbad8c] text-[#cbad8c] transition-transform duration-500 group-hover:scale-110"
              />
            </motion.div>

            <h3 className="mb-4 font-playfair text-3xl font-semibold text-neutral-900 sm:text-4xl">
              Fait avec Amour
            </h3>

            <p className="font-poppins text-base leading-relaxed text-neutral-700 sm:text-lg">
              Chaque pâtisserie naît de nos mains, de nos traditions et de notre
              passion pour l&apos;excellence.
            </p>

            {/* Decorative dots */}
            <div className="mt-6 flex items-center justify-center gap-2">
              <div className="h-2 w-2 rounded-full bg-[#cbad8c]/40" />
              <div className="h-2 w-2 rounded-full bg-[#cbad8c]" />
              <div className="h-2 w-2 rounded-full bg-[#cbad8c]/40" />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}