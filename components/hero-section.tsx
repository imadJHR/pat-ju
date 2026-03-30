"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, Variants } from "framer-motion";
import { ArrowRight, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import a1 from "../public/a1.jpg";
import a2 from "../public/a2.jpg";

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.18,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: "easeOut",
    },
  },
};

const imageVariants: Variants = {
  hidden: { opacity: 0, scale: 0.92, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    scale: 1,
    y: 0,
    transition: {
      delay: i * 0.15,
      duration: 0.7,
      ease: "easeOut",
    },
  }),
};

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-gradient-to-br from-[#fffaf3] via-white to-[#fff3df]"
    >
      {/* Decorative blurred shapes */}
      <div className="absolute -top-20 -left-20 h-72 w-72 rounded-full bg-amber-200/30 blur-3xl" />
      <div className="absolute bottom-0 right-0 h-80 w-80 rounded-full bg-orange-200/30 blur-3xl" />

      <div className="container relative mx-auto grid min-h-screen grid-cols-1 items-center gap-14 px-4 py-20 sm:px-6 lg:grid-cols-2 lg:px-8 lg:py-0">
        
        {/* Left Content */}
        <motion.div
          className="flex flex-col justify-center text-center lg:text-left"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.div
            variants={itemVariants}
            className="mb-5 inline-flex w-fit items-center gap-2 self-center rounded-full border border-amber-200 bg-white/70 px-4 py-2 text-sm font-medium text-amber-700 shadow-sm backdrop-blur lg:self-start"
          >
           
            Saveurs authentiques du Maroc
          </motion.div>

          <motion.h1
            variants={itemVariants}
            className="font-great-vibes text-5xl leading-tight text-amber-500 sm:text-6xl md:text-7xl xl:text-8xl"
          >
            L&apos;Art de la Pâtisserie Marocaine
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="mt-6 max-w-xl font-playfair text-lg leading-8 text-foreground/75 sm:text-xl mx-auto lg:mx-0"
          >
            Découvrez des douceurs marocaines raffinées, préparées avec passion
            et inspirées de recettes traditionnelles transmises de génération en
            génération.
          </motion.p>

          <motion.div
            variants={itemVariants}
            className="mt-8 flex flex-col gap-4 sm:flex-row sm:justify-center lg:justify-start"
          >
            <Link href="/products">
              <Button
                size="lg"
                className="group bg-amber-500 px-8 py-6 text-base font-semibold text-white shadow-lg transition-all duration-300 hover:scale-105 hover:bg-amber-600 hover:shadow-xl"
              >
                Découvrir Nos Produits
                <ArrowRight className="ml-2 h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
              </Button>
            </Link>

            <Link href="/about">
              <Button
                variant="outline"
                size="lg"
                className="border-amber-300 bg-white/70 px-8 py-6 text-base font-semibold text-amber-600 backdrop-blur transition-all duration-300 hover:bg-amber-50 hover:text-amber-700"
              >
                Notre Histoire
              </Button>
            </Link>
          </motion.div>

         
        </motion.div>

        {/* Right Visual */}
        <div className="relative flex h-[420px] w-full items-center justify-center sm:h-[520px] lg:h-[640px]">
          
          {/* Main image */}
          <motion.div
            custom={1}
            variants={imageVariants}
            initial="hidden"
            animate="visible"
            className="relative h-[75%] w-[78%] overflow-hidden rounded-[28px] border border-white/50 bg-white/40 shadow-[0_20px_60px_rgba(0,0,0,0.12)] backdrop-blur"
          >
            <Image
              src={a2}
              alt="Pâtisseries marocaines raffinées"
              fill
              className="object-cover"
              priority
              placeholder="blur"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black/10 via-transparent to-transparent" />
          </motion.div>

          {/* Floating image */}
          <motion.div
            custom={2}
            variants={imageVariants}
            initial="hidden"
            animate="visible"
            className="absolute left-0 top-8 h-[170px] w-[220px] overflow-hidden rounded-2xl border border-white/60 bg-white shadow-2xl sm:h-[220px] sm:w-[280px] lg:left-4 lg:top-10"
          >
            <Image
              src={a1}
              alt="Desserts marocains"
              fill
              className="object-cover"
              placeholder="blur"
            />
          </motion.div>

          
        </div>
      </div>
    </section>
  );
}