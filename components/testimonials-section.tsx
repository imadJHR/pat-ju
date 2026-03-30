"use client";

import { useState, useEffect, useCallback } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Star,
  ChevronLeft,
  ChevronRight,
  Quote,
  Sparkles,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const testimonials = [
  {
    name: "Imad Johar",
    location: "Casablanca, MAR",
    rating: 5,
    text: "Les pâtisseries marocaines les plus authentiques que j'ai goûtées hors du Maroc ! La chebakia me rappelle la recette de ma grand-mère.",
  },
  {
    name: "Souhaib Messioui",
    location: "Casablanca, MAR",
    rating: 5,
    text: "Qualité et goût exceptionnels. Ces pâtisseries me transportent dans les souks de Marrakech. Je recommande vivement !",
  },
  {
    name: "Maria Rodriguez",
    location: "Madrid, Espagne",
    rating: 5,
    text: "Les cornes de gazelle sont absolument divines ! Un équilibre parfait entre douceur et texture. Je recommanderai sans hésiter.",
  },
];

const slideVariants = {
  enter: (direction: number) => ({
    x: direction > 0 ? 80 : -80,
    opacity: 0,
    scale: 0.96,
  }),
  center: {
    x: 0,
    opacity: 1,
    scale: 1,
  },
  exit: (direction: number) => ({
    x: direction < 0 ? 80 : -80,
    opacity: 0,
    scale: 0.96,
  }),
};

export function TestimonialsSection() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  useEffect(() => {
    if (!isAutoPlaying) return;

    const interval = setInterval(() => {
      setDirection(1);
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 6000);

    return () => clearInterval(interval);
  }, [isAutoPlaying]);

  const nextTestimonial = useCallback(() => {
    setDirection(1);
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    setIsAutoPlaying(false);
  }, []);

  const prevTestimonial = useCallback(() => {
    setDirection(-1);
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
    setIsAutoPlaying(false);
  }, []);

  const goToTestimonial = useCallback(
    (index: number) => {
      setDirection(index > currentIndex ? 1 : -1);
      setCurrentIndex(index);
      setIsAutoPlaying(false);
    },
    [currentIndex]
  );

  const current = testimonials[currentIndex];

  return (
    <section
      id="testimonials"
      className="relative overflow-hidden bg-gradient-to-b from-[#fffaf3] via-white to-[#fff4e6] py-16 sm:py-20 lg:py-24"
    >
      {/* Background decoration */}
      <div className="absolute left-0 top-0 h-80 w-80 rounded-full bg-amber-200/20 blur-3xl" />
      <div className="absolute bottom-0 right-0 h-80 w-80 rounded-full bg-orange-200/20 blur-3xl" />
      <div className="absolute inset-0 opacity-[0.03] bg-[radial-gradient(#d4b05d_1px,transparent_1px)] [background-size:30px_30px]" />

      <div className="container relative mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="mx-auto mb-12 max-w-3xl text-center sm:mb-16"
        >
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-amber-200 bg-white/70 px-4 py-2 text-sm font-medium text-amber-700 shadow-sm backdrop-blur">
            <Sparkles className="h-4 w-4 fill-amber-400 text-amber-400" />
            Témoignages
          </div>

          <h2 className="font-great-vibes text-4xl text-amber-500 sm:text-5xl md:text-6xl">
            Ce Que Disent Nos Clients
          </h2>

          <p className="mx-auto mt-4 max-w-2xl font-playfair text-base leading-7 text-foreground/70 sm:text-lg md:text-xl">
            Témoignages d&apos;amateurs de pâtisseries du monde entier
          </p>

          <div className="mx-auto mt-6 flex items-center justify-center gap-3">
            <div className="h-px w-12 sm:w-16 bg-gradient-to-r from-transparent to-amber-400" />
            <div className="h-2.5 w-2.5 rotate-45 rounded-sm bg-amber-400" />
            <div className="h-px w-12 sm:w-16 bg-gradient-to-l from-transparent to-amber-400" />
          </div>
        </motion.div>

        {/* Carousel */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="mx-auto max-w-4xl"
        >
          <div className="relative overflow-hidden rounded-[28px]">
            <div className="absolute -inset-1 bg-gradient-to-r from-amber-200/20 via-amber-300/10 to-amber-200/20 blur-2xl" />

            <Card className="relative overflow-hidden rounded-[28px] border border-amber-100/70 bg-white/85 shadow-[0_15px_45px_rgba(212,176,93,0.15)] backdrop-blur-xl">
              <CardContent className="relative p-6 sm:p-8 md:p-12 lg:p-14">
                <AnimatePresence mode="wait" initial={false} custom={direction}>
                  <motion.div
                    key={currentIndex}
                    custom={direction}
                    variants={slideVariants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    transition={{
                      x: { type: "spring", stiffness: 280, damping: 28 },
                      opacity: { duration: 0.25 },
                      scale: { duration: 0.25 },
                    }}
                    className="flex flex-col items-center text-center"
                  >
                    {/* Quote */}
                    <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-amber-400 to-amber-500 shadow-lg sm:h-16 sm:w-16">
                      <Quote className="h-6 w-6 text-white sm:h-7 sm:w-7" />
                    </div>

                    {/* Text */}
                    <p className="max-w-3xl font-playfair text-lg leading-8 text-foreground/80 sm:text-xl md:text-2xl md:leading-10">
                      &ldquo;{current.text}&rdquo;
                    </p>

                    {/* Stars */}
                    <div className="mt-6 flex items-center justify-center gap-1">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`h-5 w-5 ${
                            i < current.rating
                              ? "fill-amber-400 text-amber-400"
                              : "text-amber-200"
                          }`}
                        />
                      ))}
                    </div>

                    {/* Name + location */}
                    <div className="mt-6">
                      <h4 className="font-playfair text-xl font-bold text-foreground">
                        {current.name}
                      </h4>
                      <p className="mt-1 text-sm uppercase tracking-[0.2em] text-muted-foreground">
                        {current.location}
                      </p>
                    </div>
                  </motion.div>
                </AnimatePresence>

                {/* Decorative corners */}
                <div className="pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full bg-gradient-to-br from-amber-100/50 to-transparent blur-xl" />
                <div className="pointer-events-none absolute -bottom-10 -left-10 h-28 w-28 rounded-full bg-gradient-to-tr from-amber-100/50 to-transparent blur-xl" />
              </CardContent>
            </Card>
          </div>

          {/* Controls */}
          <div className="mt-8 flex flex-col items-center justify-center gap-5 sm:flex-row sm:gap-6">
            <Button
              variant="outline"
              size="icon"
              onClick={prevTestimonial}
              onMouseEnter={() => setIsAutoPlaying(false)}
              className="group h-11 w-11 rounded-full border-amber-200 bg-white/80 text-amber-600 shadow-md backdrop-blur-sm transition-all duration-300 hover:scale-110 hover:bg-amber-500 hover:text-white hover:shadow-lg"
              aria-label="Témoignage précédent"
            >
              <ChevronLeft className="h-5 w-5 transition-transform group-hover:-translate-x-0.5" />
            </Button>

            <div className="flex items-center gap-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => goToTestimonial(index)}
                  onMouseEnter={() => setIsAutoPlaying(false)}
                  className={`relative rounded-full transition-all duration-300 ${
                    index === currentIndex
                      ? "h-3 w-8 bg-amber-500"
                      : "h-3 w-3 bg-amber-200 hover:bg-amber-300"
                  }`}
                  aria-label={`Aller au témoignage ${index + 1}`}
                  aria-current={index === currentIndex ? "true" : "false"}
                />
              ))}
            </div>

            <Button
              variant="outline"
              size="icon"
              onClick={nextTestimonial}
              onMouseEnter={() => setIsAutoPlaying(false)}
              className="group h-11 w-11 rounded-full border-amber-200 bg-white/80 text-amber-600 shadow-md backdrop-blur-sm transition-all duration-300 hover:scale-110 hover:bg-amber-500 hover:text-white hover:shadow-lg"
              aria-label="Témoignage suivant"
            >
              <ChevronRight className="h-5 w-5 transition-transform group-hover:translate-x-0.5" />
            </Button>
          </div>

          {/* autoplay status */}
          <div className="mt-5 text-center">
            <p className="text-xs text-muted-foreground">
              {isAutoPlaying ? (
                <span className="flex items-center justify-center gap-2">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-amber-400 opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-amber-500" />
                  </span>
                  Défilement automatique activé
                </span>
              ) : (
                <span>Défilement automatique désactivé après interaction</span>
              )}
            </p>
          </div>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="mx-auto mt-16 grid max-w-3xl grid-cols-1 gap-4 sm:grid-cols-3 sm:gap-6"
        >
          {[
            { value: "5000+", label: "Clients Satisfaits" },
            { value: "4.9/5", label: "Note Moyenne" },
            { value: "100%", label: "Artisanal" },
          ].map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-amber-100 bg-white/70 p-5 text-center shadow-sm backdrop-blur sm:p-6"
            >
              <p className="text-2xl font-bold text-amber-500 sm:text-3xl">
                {stat.value}
              </p>
              <p className="mt-1 text-sm text-muted-foreground">
                {stat.label}
              </p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}