"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, Variants } from "framer-motion";
import {
  ArrowRight,
  Award,
  CakeSlice,
  Crown,
  Sparkles,
  Star,
  ChefHat,
} from "lucide-react";
import { Button } from "@/components/ui/button";

import a1 from "../public/a1.jpg";
import a2 from "../public/a2.jpg";
// ⚠️ Replace these placeholders with your own images
import a3 from "../public/a1.jpg"; // TODO: use real image
import a4 from "../public/a2.jpg"; // TODO: use real image
import a5 from "../public/a1.jpg"; // TODO: use real image

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.1,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: [0.25, 0.4, 0.25, 1],
    },
  },
};

const imageVariants: Variants = {
  hidden: { opacity: 0, scale: 0.92, y: 20 },
  visible: (delay: number) => ({
    opacity: 1,
    scale: 1,
    y: 0,
    transition: {
      delay,
      duration: 0.9,
      ease: [0.25, 0.4, 0.25, 1],
    },
  }),
};

const galleryImages = [
  {
    src: a1,
    alt: "Gâteau marocain artisanal signature",
    className: "col-span-6 row-span-5 col-start-1 row-start-1",
  },
  {
    src: a2,
    alt: "Pâtisserie marocaine de luxe – coffret",
    className: "col-span-4 row-span-3 col-start-7 row-start-1",
  },
  {
    src: a3,
    alt: "Douceurs marocaines assorties",
    className: "col-span-4 row-span-2 col-start-7 row-start-4",
  },
  {
    src: a4,
    alt: "Cornes de gazelle et makrout",
    className: "col-span-3 row-span-4 col-start-1 row-start-6",
  },
  {
    src: a5,
    alt: "Plateau de mariage marocain",
    className: "col-span-3 row-span-4 col-start-4 row-start-6",
  },
];

const features = [
  {
    icon: Crown,
    title: "Finition luxe",
    text: "Une présentation élégante pour tous vos événements spéciaux",
  },
  {
    icon: ChefHat,
    title: "Savoir-faire artisanal",
    text: "Des recettes traditionnelles du patrimoine marocain",
  },
  {
    icon: Award,
    title: "Qualité premium",
    text: "Ingrédients nobles soigneusement sélectionnés",
  },
];

export function HeroSection() {
  return (
    <section
      id="home"
      aria-label="Pâtisserie marocaine artisanale premium"
      className="relative min-h-screen overflow-hidden bg-white"
    >
      {/* SEO hidden text */}
      <div className="sr-only">
        Pâtisserie marocaine de luxe, gâteaux marocains artisanaux, douceurs
        premium, desserts marocains pour mariage, événements et cadeaux.
      </div>

      {/* Ambient background glows */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute left-0 top-0 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#cbad8c]/5 blur-3xl" />
        <div className="absolute bottom-0 right-0 h-[600px] w-[600px] translate-x-1/3 translate-y-1/3 rounded-full bg-[#cbad8c]/5 blur-3xl" />
      </div>

      <div className="container relative mx-auto grid min-h-screen grid-cols-1 items-center gap-12 px-4 py-24 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8 lg:py-20">
        {/* ---------- LEFT CONTENT ---------- */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="mx-auto max-w-2xl text-center lg:mx-0 lg:text-left"
        >
          <motion.h1
            variants={itemVariants}
            className="mb-6 font-playfair text-5xl font-semibold leading-[1.1] tracking-tight text-neutral-900 sm:text-6xl lg:text-7xl"
          >
            Pâtisserie
            <span className="mt-2 block font-great-vibes text-6xl font-normal text-[#cbad8c] sm:text-7xl lg:text-8xl">
              marocaine
            </span>
            <span className="mt-1 block">d&apos;exception</span>
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="mx-auto mb-10 max-w-xl font-poppins text-base leading-relaxed text-neutral-600 sm:text-lg lg:mx-0"
          >
            Des créations artisanales élégantes, préparées avec passion pour vos
            mariages, réceptions et moments gourmands.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            variants={itemVariants}
            className="mb-8 flex flex-col gap-4 sm:flex-row sm:justify-center lg:justify-start"
          >
            <Button
              asChild
              size="lg"
              className="group h-14 rounded-full bg-[#cbad8c] px-8 font-poppins text-sm font-semibold uppercase tracking-wider text-white shadow-lg shadow-[#cbad8c]/20 transition-all duration-300 hover:bg-[#b89968] hover:shadow-xl hover:shadow-[#cbad8c]/30"
            >
              <Link href="/products">
                Voir la collection
                <ArrowRight className="ml-2 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </Button>

            <Button
              asChild
              variant="outline"
              size="lg"
              className="h-14 rounded-full border-2 border-[#cbad8c]/40 bg-transparent px-8 font-poppins text-sm font-semibold uppercase tracking-wider text-[#8b7355] transition-all duration-300 hover:border-[#cbad8c] hover:bg-[#cbad8c]/5"
            >
              <Link href="/about">Notre histoire</Link>
            </Button>
          </motion.div>

          {/* Rating */}
          <motion.div
            variants={itemVariants}
            className="mb-12 flex items-center justify-center gap-3 lg:justify-start"
          >
            <div className="flex items-center gap-0.5">
              {[...Array(5)].map((_, index) => (
                <Star
                  key={index}
                  className="h-4 w-4 fill-[#cbad8c] text-[#cbad8c]"
                />
              ))}
            </div>
            <p className="font-poppins text-sm font-medium text-neutral-700">
              Créations artisanales de qualité
            </p>
          </motion.div>

          {/* Features Grid */}
          <motion.div
            variants={itemVariants}
            className="grid gap-4 sm:grid-cols-3"
          >
            {features.map((feature) => {
              const Icon = feature.icon;
              return (
                <div
                  key={feature.title}
                  className="group rounded-2xl border border-[#cbad8c]/15 bg-white p-5 text-left shadow-sm transition-all duration-300 hover:border-[#cbad8c]/30 hover:shadow-md"
                >
                  <div className="mb-3 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#cbad8c]/10 text-[#8b7355] transition-colors duration-300 group-hover:bg-[#cbad8c]/20">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mb-2 font-playfair text-base font-semibold text-neutral-900">
                    {feature.title}
                  </h3>
                  <p className="font-poppins text-xs leading-relaxed text-neutral-600">
                    {feature.text}
                  </p>
                </div>
              );
            })}
          </motion.div>
        </motion.div>

        {/* ---------- RIGHT GALLERY (5 images) ---------- */}
        <motion.div
          initial="hidden"
          animate="visible"
          className="relative mx-auto w-full max-w-2xl lg:max-w-none"
        >
          <div className="relative rounded-[2rem] border border-[#cbad8c]/20 bg-gradient-to-br from-white to-[#cbad8c]/5 p-4 shadow-2xl shadow-neutral-900/5">
            <div className="grid h-[560px] grid-cols-10 grid-rows-9 gap-3 overflow-hidden rounded-[1.5rem] sm:h-[660px]">
              {galleryImages.map((image, index) => (
                <motion.div
                  key={image.alt}
                  variants={imageVariants}
                  custom={0.2 + index * 0.15}
                  className={`group relative overflow-hidden rounded-xl border border-[#cbad8c]/20 bg-neutral-50 shadow-md ${image.className}`}
                >
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    priority={index === 0}
                    placeholder="blur"
                    sizes="(max-width: 768px) 90vw, 45vw"
                    className="object-cover transition duration-700 ease-out group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-neutral-900/20 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                </motion.div>
              ))}
            </div>
          </div>

          {/* Floating premium badge */}
          <motion.div
            variants={imageVariants}
            custom={0.6}
            className="absolute -bottom-6 right-6 z-20 max-w-[280px] rounded-2xl border border-[#cbad8c]/20 bg-white p-6 shadow-xl shadow-neutral-900/10"
          >
            <div className="mb-3 flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-[#cbad8c] to-[#b89968] shadow-lg shadow-[#cbad8c]/30">
                <Crown className="h-5 w-5 text-white" />
              </div>
              <div>
                <p className="font-playfair text-base font-semibold text-neutral-900">
                  Service premium
                </p>
                <p className="font-poppins text-xs text-neutral-600">
                  Commandes sur mesure
                </p>
              </div>
            </div>
            <p className="font-poppins text-sm leading-relaxed text-neutral-600">
              Assortiments élégants pour cérémonies, réceptions et coffrets
              cadeaux.
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}