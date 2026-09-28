"use client";

import { motion, useReducedMotion } from "framer-motion";

import {
  BookIcon,
  LocationPinIcon,
  PriceTagIcon,
  WhatsAppMessageIcon,
} from "@/components/brand-icons";

const items = [
  { Icon: LocationPinIcon, title: "Nos points de présence", detail: "À Casablanca" },
  { Icon: BookIcon, title: "Catalogue", detail: "En français" },
  { Icon: PriceTagIcon, title: "Prix en MAD", detail: "Affichés en dirhams" },
  { Icon: WhatsAppMessageIcon, title: "Confirmation", detail: "Par WhatsApp" },
];

export function HomeInfoStrip() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      aria-label="Informations pratiques"
      className="border-y border-[#e7d6c2] bg-[#fff9f2] px-5 sm:px-8 lg:px-12 xl:px-16"
    >
      <motion.div
        className="mx-auto grid w-full max-w-[1440px] grid-cols-2 md:grid-cols-2 lg:grid-cols-4"
        initial={reduceMotion ? false : "hidden"}
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={{
          hidden: {},
          visible: { transition: { staggerChildren: reduceMotion ? 0 : 0.065 } },
        }}
      >
        {items.map(({ Icon, title, detail }, index) => (
          <motion.div
            key={title}
            className={`flex min-w-0 items-center gap-3 py-5 sm:gap-4 sm:py-6 lg:py-7 ${
              index % 2 === 0 ? "pr-3 sm:pr-6" : "border-l border-[#e7d6c2] pl-3 sm:pl-6 lg:border-l-0"
            } ${index > 1 ? "border-t border-[#e7d6c2] lg:border-t-0" : ""} ${
              index < 3 ? "lg:border-r" : ""
            } ${index === 1 ? "lg:border-l-0 lg:pl-6" : ""} ${index === 2 ? "lg:pl-6" : ""}`}
            variants={{
              hidden: { opacity: 0, y: 6 },
              visible: {
                opacity: 1,
                y: 0,
                transition: { duration: reduceMotion ? 0 : 0.52, ease: "easeOut" },
              },
            }}
          >
            <Icon size={25} className="shrink-0 text-[#b97824]" />
            <span className="min-w-0">
              <strong className="block font-poppins text-xs font-semibold leading-5 text-[#3a241c] sm:text-sm">
                {title}
              </strong>
              <span className="block font-poppins text-[11px] leading-5 text-[#725b50] sm:text-xs">
                {detail}
              </span>
            </span>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
