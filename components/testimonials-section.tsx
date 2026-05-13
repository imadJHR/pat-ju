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
    name: "Houssam mouktir",
    location: "Madrid, Espagne",
    rating: 5,
    text: "Les cornes de gazelle sont absolument divines ! Un équilibre parfait entre douceur et texture. Je recommanderai sans hésiter.",
  },
];

const slideVariants = {
  enter: (direction: number) => ({
    x: direction > 0 ? 100 : -100,
    opacity: 0,
    scale: 0.95,
  }),
  center: {
    x: 0,
    opacity: 1,
    scale: 1,
  },
  exit: (direction: number) => ({
    x: direction < 0 ? 100 : -100,
    opacity: 0,
    scale: 0.95,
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
    setCurrentIndex(
      (prev) => (prev - 1 + testimonials.length) % testimonials.length
    );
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
      className="relative overflow-hidden bg-gradient-to-b from-[#cbad8c]/5 via-white to-white py-20 sm:py-24 lg:py-32"
    >
      {/* Subtle decorative background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute left-0 top-1/4 h-96 w-96 -translate-x-1/3 rounded-full bg-[#cbad8c]/10 blur-3xl" />
        <div className="absolute bottom-1/4 right-0 h-96 w-96 translate-x-1/3 rounded-full bg-[#cbad8c]/10 blur-3xl" />
      </div>

      <div className="container relative mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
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
              Témoignages
            </span>
          </motion.div>

          {/* Title */}
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            viewport={{ once: true }}
            className="mb-4 font-playfair text-4xl font-semibold text-neutral-900 sm:text-5xl lg:text-6xl"
          >
            Ce Que Disent Nos Clients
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
            className="font-poppins text-base leading-relaxed text-neutral-600 sm:text-lg"
          >
            Témoignages d&apos;amateurs de pâtisseries du monde entier
          </motion.p>
        </motion.div>

        {/* Carousel Container */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mx-auto max-w-4xl"
        >
          {/* Card */}
          <div className="relative">
            <Card className="overflow-hidden rounded-[32px] border border-[#cbad8c]/20 bg-white shadow-2xl">
              <CardContent className="relative p-8 sm:p-12 lg:p-16">
                <AnimatePresence mode="wait" initial={false} custom={direction}>
                  <motion.div
                    key={currentIndex}
                    custom={direction}
                    variants={slideVariants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    transition={{
                      x: { type: "spring", stiffness: 300, damping: 30 },
                      opacity: { duration: 0.3 },
                      scale: { duration: 0.3 },
                    }}
                    className="flex flex-col items-center text-center"
                  >
                    {/* Quote Icon */}
                    <motion.div
                      initial={{ scale: 0, rotate: -180 }}
                      animate={{ scale: 1, rotate: 0 }}
                      transition={{ type: "spring", stiffness: 200 }}
                      className="mb-8 flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-[#cbad8c] to-[#b89968] shadow-lg shadow-[#cbad8c]/30"
                    >
                      <Quote className="h-8 w-8 text-white" />
                    </motion.div>

                    {/* Testimonial Text */}
                    <p className="max-w-3xl font-poppins text-lg leading-relaxed text-neutral-700 sm:text-xl lg:text-2xl lg:leading-relaxed">
                      &ldquo;{current.text}&rdquo;
                    </p>

                    {/* Stars */}
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.2 }}
                      className="mt-8 flex items-center justify-center gap-2"
                    >
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`h-6 w-6 ${
                            i < current.rating
                              ? "fill-[#cbad8c] text-[#cbad8c]"
                              : "fill-neutral-200 text-neutral-200"
                          }`}
                        />
                      ))}
                    </motion.div>

                    {/* Author Info */}
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.3 }}
                      className="mt-8"
                    >
                      <h4 className="font-playfair text-xl font-semibold text-neutral-900 sm:text-2xl">
                        {current.name}
                      </h4>
                      <p className="mt-2 font-poppins text-sm uppercase tracking-wider text-neutral-500">
                        {current.location}
                      </p>
                    </motion.div>
                  </motion.div>
                </AnimatePresence>

                {/* Decorative Corners */}
                <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-[#cbad8c]/5 blur-3xl" />
                <div className="pointer-events-none absolute -bottom-10 -left-10 h-32 w-32 rounded-full bg-[#cbad8c]/5 blur-3xl" />
              </CardContent>
            </Card>
          </div>

          {/* Controls */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            viewport={{ once: true }}
            className="mt-10 flex flex-col items-center justify-center gap-6 sm:flex-row"
          >
            {/* Prev Button */}
            <Button
              variant="outline"
              size="icon"
              onClick={prevTestimonial}
              onMouseEnter={() => setIsAutoPlaying(false)}
              className="h-12 w-12 rounded-full border-2 border-[#cbad8c]/30 bg-white text-[#cbad8c] transition-all duration-300 hover:scale-110 hover:border-[#cbad8c] hover:bg-[#cbad8c] hover:text-white"
              aria-label="Témoignage précédent"
            >
              <ChevronLeft className="h-5 w-5" />
            </Button>

            {/* Dots Indicators */}
            <div className="flex items-center gap-3">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => goToTestimonial(index)}
                  onMouseEnter={() => setIsAutoPlaying(false)}
                  className={`rounded-full transition-all duration-300 ${
                    index === currentIndex
                      ? "h-3 w-8 bg-[#cbad8c]"
                      : "h-3 w-3 bg-[#cbad8c]/30 hover:bg-[#cbad8c]/50"
                  }`}
                  aria-label={`Aller au témoignage ${index + 1}`}
                  aria-current={index === currentIndex ? "true" : "false"}
                />
              ))}
            </div>

            {/* Next Button */}
            <Button
              variant="outline"
              size="icon"
              onClick={nextTestimonial}
              onMouseEnter={() => setIsAutoPlaying(false)}
              className="h-12 w-12 rounded-full border-2 border-[#cbad8c]/30 bg-white text-[#cbad8c] transition-all duration-300 hover:scale-110 hover:border-[#cbad8c] hover:bg-[#cbad8c] hover:text-white"
              aria-label="Témoignage suivant"
            >
              <ChevronRight className="h-5 w-5" />
            </Button>
          </motion.div>

          {/* Autoplay Status */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            viewport={{ once: true }}
            className="mt-6 text-center"
          >
            <p className="font-poppins text-xs text-neutral-500 sm:text-sm">
              {isAutoPlaying ? (
                <span className="flex items-center justify-center gap-2">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#cbad8c] opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-[#cbad8c]" />
                  </span>
                  Défilement automatique activé
                </span>
              ) : (
                <span>Défilement automatique désactivé</span>
              )}
            </p>
          </motion.div>
        </motion.div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="mx-auto mt-20 grid max-w-4xl grid-cols-1 gap-6 sm:grid-cols-3"
        >
          {[
            { value: "5000+", label: "Clients Satisfaits" },
            { value: "4.9/5", label: "Note Moyenne" },
            { value: "100%", label: "Artisanal" },
          ].map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 + 0.5 }}
              viewport={{ once: true }}
              className="rounded-3xl border border-[#cbad8c]/20 bg-gradient-to-br from-white to-[#cbad8c]/5 p-8 text-center shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
            >
              <p className="font-playfair text-4xl font-bold text-[#cbad8c]">
                {stat.value}
              </p>
              <p className="mt-2 font-poppins text-sm uppercase tracking-wider text-neutral-600">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}