"use client";

import { GiftBoxIcon, OrderConciergeIcon, PresentedPastryIcon } from "@/components/icons";

const highlights = [
  {
    icon: PresentedPastryIcon,
    title: "Présentation soignée",
    text: "Des créations pensées pour être vues, offertes et partagées avec élégance.",
  },
  {
    icon: GiftBoxIcon,
    title: "Moments à offrir",
    text: "Coffrets, pâtisseries et gâteaux pour accompagner les attentions du quotidien.",
  },
  {
    icon: OrderConciergeIcon,
    title: "Commande accompagnée",
    text: "Une confirmation finale est prévue avec l'équipe, notamment via WhatsApp.",
  },
];

export function TestimonialsSection() {
  return (
    <section id="testimonials" className="bg-[#34231a] px-5 py-20 text-[#fffaf2] sm:px-8 sm:py-24 lg:px-12 lg:py-28 xl:px-16">
      <div className="mx-auto w-full max-w-[1500px]">
        <div className="grid gap-10 lg:grid-cols-[.75fr_1.25fr] lg:gap-20">
          <div>
            <h2 className="font-poppins text-[clamp(2.8rem,6vw,6rem)] font-extrabold uppercase leading-[0.88] tracking-[-0.06em]">
              L&apos;esprit
              <span className="block text-[#d7a34b]">Les Jumeaux</span>
            </h2>
            <p className="mt-6 max-w-sm font-poppins text-sm leading-6 text-[#e6d7c8]/75">
              Une expérience pensée autour du produit, de l&apos;accueil et des moments à célébrer.
            </p>
          </div>

          <div className="grid border-t border-[#d7a34b]/35 md:grid-cols-3">
            {highlights.map((item, index) => {
              const Icon = item.icon;
              return (
                <article key={item.title} className="flex min-h-[310px] flex-col justify-between border-b border-[#d7a34b]/35 py-7 md:border-r md:px-7 md:last:border-r-0">
                  <div>
                    <div className="flex items-center justify-between gap-4 text-[#d7a34b]">
                      <Icon size={64} className="h-16 w-16 text-[#d7a34b]" />
                      <span className="font-poppins text-[10px] font-bold">0{index + 1}</span>
                    </div>
                    <h3 className="mt-8 font-poppins text-2xl font-extrabold uppercase leading-tight tracking-[-0.03em] text-[#fffaf2]">
                      {item.title}
                    </h3>
                  </div>
                  <p className="mt-8 font-poppins text-sm leading-7 text-[#e6d7c8]/75">{item.text}</p>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
