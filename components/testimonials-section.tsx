"use client";

import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Imad Johar",
    location: "Casablanca",
    text: "Des pâtisseries authentiques, soignées et toujours délicieuses. La qualité se remarque dès la première bouchée.",
  },
  {
    name: "Souhaib Messioui",
    location: "Casablanca",
    text: "Un très beau choix pour les cadeaux et les moments en famille. Présentation impeccable et goût exceptionnel.",
  },
  {
    name: "Houssam Mouktir",
    location: "Madrid",
    text: "Les cornes de gazelle sont fines et parfaitement équilibrées. Une adresse que je recommande sans hésiter.",
  },
];

export function TestimonialsSection() {
  return (
    <section id="testimonials" className="bg-[#34231a] px-5 py-20 text-[#fffaf2] sm:px-8 sm:py-24 lg:px-12 lg:py-28 xl:px-16">
      <div className="mx-auto w-full max-w-[1500px]">
        <div className="grid gap-10 lg:grid-cols-[.75fr_1.25fr] lg:gap-20">
          <div>
            <h2 className="font-poppins text-[clamp(2.8rem,6vw,6rem)] font-extrabold uppercase leading-[0.88] tracking-[-0.06em]">
              Vos mots
              <span className="block text-[#d7a34b]">comptent</span>
            </h2>
            <p className="mt-6 max-w-sm font-poppins text-sm leading-6 text-[#e6d7c8]/75">
              Les avis de nos clients accompagnent le travail de notre équipe au quotidien.
            </p>
          </div>

          <div className="grid border-t border-[#d7a34b]/35 md:grid-cols-3">
            {testimonials.map((testimonial) => (
              <article key={testimonial.name} className="flex min-h-[310px] flex-col justify-between border-b border-[#d7a34b]/35 py-7 md:border-r md:px-7 md:last:border-r-0">
                <div>
                  <div className="flex gap-1 text-[#d7a34b]" aria-label="5 étoiles">
                    {Array.from({ length: 5 }).map((_, index) => (
                      <Star key={index} className="h-3.5 w-3.5 fill-current" />
                    ))}
                  </div>
                  <blockquote className="mt-8 font-poppins text-lg font-medium leading-7 tracking-[-0.02em] text-[#fffaf2]">
                    “{testimonial.text}”
                  </blockquote>
                </div>
                <footer className="mt-8">
                  <p className="font-poppins text-xs font-bold uppercase tracking-[0.1em]">{testimonial.name}</p>
                  <p className="mt-1 font-poppins text-[11px] text-[#d7a34b]">{testimonial.location}</p>
                </footer>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
