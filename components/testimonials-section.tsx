"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react"
import { MoroccanDivider } from "./moroccan-divider"

// Témoignages uniquement en FR
const testimonials = [
  {
    name: "Imad Johar",
    location: "Casablanca, MAR",
    rating: 5,
    text: "Les pâtisseries marocaines les plus authentiques que j'ai goûtées hors du Maroc ! La chebakia me rappelle la recette de ma grand-mère.",
    avatar: "/placeholder.svg?height=60&width=60",
  },
  {
    name: "Souhaib Messioui",
    location: "Casablanca, MAR",
    rating: 5,
    text: "Qualité et goût exceptionnels. Ces pâtisseries me transportent dans les souks de Marrakech. Je recommande vivement !",
    avatar: "/placeholder.svg?height=60&width=60",
  },
  {
    name: "Maria Rodriguez",
    location: "Madrid, Espagne",
    rating: 5,
    text: "Les cornes de gazelle sont absolument divines ! Un équilibre parfait entre douceur et texture. Je recommanderai sans hésiter.",
    avatar: "/placeholder.svg?height=60&width=60",
  },
]

export function TestimonialsSection() {
  const [currentIndex, setCurrentIndex] = useState(0)

  // Défilement automatique
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length)
    }, 5000)
    return () => clearInterval(interval)
  }, [])

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length)
  }

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  return (
    <section className="py-20 moroccan-section-warm text-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="font-great-vibes text-4xl md:text-5xl text-white mb-4">
            Ce Que Disent Nos Clients
          </h2>
          <p className="font-playfair text-lg md:text-xl text-white/90 max-w-2xl mx-auto">
            Témoignages d&apos;amateurs de pâtisseries du monde entier
          </p>
        </div>

        <MoroccanDivider symbol="❋" className="mb-16" />

        {/* Carousel */}
        <div className="relative max-w-4xl mx-auto">
          <div className="overflow-hidden">
            <div
              className="flex transition-transform duration-500 ease-in-out"
              style={{ transform: `translateX(-${currentIndex * 100}%)` }}
            >
              {testimonials.map((testimonial, index) => (
                <div key={index} className="w-full flex-shrink-0 px-4">
                  <Card className="bg-white/10 backdrop-blur-sm border-white/20 text-white">
                    <CardContent className="p-8 md:p-12 text-center">
                      <Quote className="h-12 w-12 text-white/50 mx-auto mb-6" />

                      <p className="font-playfair text-lg md:text-xl leading-relaxed mb-8 italic">
                        &ldquo;{testimonial.text}&rdquo;
                      </p>

                      <div className="flex justify-center mb-4">
                        {[...Array(testimonial.rating)].map((_, i) => (
                          <Star key={i} className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                        ))}
                      </div>

                      <div className="flex items-center justify-center gap-4">
                        <div className="text-left">
                          <h4 className="font-semibold text-white">{testimonial.name}</h4>
                          <p className="text-white/70 text-sm">{testimonial.location}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div className="flex justify-center gap-4 mt-8">
            <Button
              variant="outline"
              size="sm"
              onClick={prevTestimonial}
              className="bg-white/10 border-white/30 text-white hover:bg-white/20"
            >
              <ChevronLeft className="h-4 w-4 mr-1" />
              Précédent
            </Button>

            <Button
              variant="outline"
              size="sm"
              onClick={nextTestimonial}
              className="bg-white/10 border-white/30 text-white hover:bg-white/20"
            >
              Suivant
              <ChevronRight className="h-4 w-4 ml-1" />
            </Button>
          </div>

          {/* Dots */}
          <div className="flex justify-center gap-2 mt-6">
            {testimonials.map((_, index) => (
              <button
                key={index}
                className={`w-3 h-3 rounded-full transition-colors ${
                  index === currentIndex ? "bg-white" : "bg-white/30"
                }`}
                onClick={() => setCurrentIndex(index)}
              />
            ))}
          </div>

        </div>
      </div>
    </section>
  )
}