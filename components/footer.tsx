"use client";

import { MoroccanDivider } from "./moroccan-divider";
import { Facebook, Instagram, Phone, Mail, MapPin, Sparkles } from "lucide-react";

const quickLinks = [
  { label: "Accueil", href: "/home" },
  { label: "Produits", href: "/products" },
  { label: "À Propos", href: "/about" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
  { label: "Gâteau Personnalisé", href: "/demande-gateau-personnalise" },
];

export function Footer() {
  const contactInfo = {
    phone: "+212 607 062 207",
    phone2: "+212 522 581 023",
    email: "contact@lesjumeaux.ma",
    address:
      "Lot. Elfath 2 - N° 115 - Florida Sidi Maarouf, Casablanca, Morocco",
  };

  const copyrightText = `© ${new Date().getFullYear()} Pâtisserie Les Jumeaux. Tous droits réservés.`;

  return (
    <footer className="relative overflow-hidden bg-gradient-to-b from-[#342923] via-[#2b211c] to-[#1f1713] pt-16 pb-8 text-white sm:pt-20 lg:pt-24">
      {/* Decorative background */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-32 top-10 h-80 w-80 rounded-full bg-[#cbad8c]/15 blur-3xl" />
        <div className="absolute -right-32 bottom-10 h-96 w-96 rounded-full bg-[#cbad8c]/10 blur-3xl" />
        <div className="absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#d0a84b]/5 blur-3xl" />
      </div>

      {/* Subtle pattern */}
      <div className="pointer-events-none absolute inset-0 opacity-[0.04]">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,#ffffff_1px,transparent_1px)] [background-size:28px_28px]" />
      </div>

      <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main footer content */}
        <div className="grid grid-cols-1 gap-6 sm:gap-8 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="rounded-[2rem] border border-[#cbad8c]/20 bg-white/[0.06] p-6 shadow-[0_20px_70px_rgba(0,0,0,0.22)] backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-[#cbad8c]/35 hover:bg-white/[0.08] sm:p-7 lg:col-span-1">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#cbad8c]/25 bg-white/[0.08] px-4 py-2 backdrop-blur-md">
              <Sparkles className="h-4 w-4 fill-[#cbad8c] text-[#cbad8c]" />
              <span className="font-poppins text-[11px] font-semibold uppercase tracking-[0.2em] text-[#e6cfaa]">
                Depuis 2008
              </span>
            </div>

            <h3 className="font-playfair text-3xl font-semibold leading-tight text-[#f1d7aa] sm:text-4xl">
              Pâtisserie <br />
              Les Jumeaux
            </h3>

            <div className="my-5 flex items-center gap-3">
              <div className="h-px w-12 bg-gradient-to-r from-[#cbad8c] to-transparent" />
              <div className="h-1.5 w-1.5 rounded-full bg-[#cbad8c]" />
            </div>

            <p className="font-poppins text-sm leading-relaxed text-white/75 sm:text-base">
              Pâtisseries marocaines authentiques, préparées avec passion,
              élégance et savoir-faire artisanal.
            </p>

            <div className="moroccan-stars mt-6 h-14 opacity-20" />
          </div>

          {/* Quick links */}
          <div className="rounded-[2rem] border border-[#cbad8c]/15 bg-white/[0.04] p-6 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-[#cbad8c]/30 hover:bg-white/[0.065] sm:p-7">
            <h4 className="mb-5 font-playfair text-2xl font-semibold text-[#f1d7aa]">
              Liens Rapides
            </h4>

            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="group flex items-center gap-3 font-poppins text-sm text-white/75 transition-colors duration-300 hover:text-[#f1d7aa] sm:text-base"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-[#cbad8c]/50 transition-all duration-300 group-hover:w-4 group-hover:bg-[#cbad8c]" />
                    <span>{link.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="rounded-[2rem] border border-[#cbad8c]/15 bg-white/[0.04] p-6 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-[#cbad8c]/30 hover:bg-white/[0.065] sm:p-7">
            <h4 className="mb-5 font-playfair text-2xl font-semibold text-[#f1d7aa]">
              Contact
            </h4>

            <div className="space-y-4">
              <a
                href={`tel:${contactInfo.phone.replace(/\s/g, "")}`}
                className="group flex items-center gap-3"
              >
                <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full border border-[#cbad8c]/25 bg-[#cbad8c]/10 text-[#cbad8c] transition-all duration-300 group-hover:bg-[#cbad8c] group-hover:text-[#342923]">
                  <Phone className="h-4 w-4" />
                </span>
                <span className="font-poppins text-sm text-white/75 transition-colors duration-300 group-hover:text-[#f1d7aa] sm:text-base">
                  {contactInfo.phone}
                </span>
              </a>

              <a
                href={`tel:${contactInfo.phone2.replace(/\s/g, "")}`}
                className="group flex items-center gap-3"
              >
                <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full border border-[#cbad8c]/25 bg-[#cbad8c]/10 text-[#cbad8c] transition-all duration-300 group-hover:bg-[#cbad8c] group-hover:text-[#342923]">
                  <Phone className="h-4 w-4" />
                </span>
                <span className="font-poppins text-sm text-white/75 transition-colors duration-300 group-hover:text-[#f1d7aa] sm:text-base">
                  {contactInfo.phone2}
                </span>
              </a>

              <a
                href={`mailto:${contactInfo.email}`}
                className="group flex items-center gap-3"
              >
                <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full border border-[#cbad8c]/25 bg-[#cbad8c]/10 text-[#cbad8c] transition-all duration-300 group-hover:bg-[#cbad8c] group-hover:text-[#342923]">
                  <Mail className="h-4 w-4" />
                </span>
                <span className="break-all font-poppins text-sm text-white/75 transition-colors duration-300 group-hover:text-[#f1d7aa] sm:text-base">
                  {contactInfo.email}
                </span>
              </a>

              <div className="flex items-start gap-3">
                <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full border border-[#cbad8c]/25 bg-[#cbad8c]/10 text-[#cbad8c]">
                  <MapPin className="h-4 w-4" />
                </span>
                <span className="font-poppins text-sm leading-relaxed text-white/75 sm:text-base">
                  {contactInfo.address}
                </span>
              </div>
            </div>
          </div>

          {/* Social */}
          <div className="rounded-[2rem] border border-[#cbad8c]/15 bg-white/[0.04] p-6 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-[#cbad8c]/30 hover:bg-white/[0.065] sm:p-7">
            <h4 className="mb-5 font-playfair text-2xl font-semibold text-[#f1d7aa]">
              Suivez-Nous
            </h4>

            <p className="mb-6 font-poppins text-sm leading-relaxed text-white/70 sm:text-base">
              Découvrez nos nouveautés, créations artisanales et inspirations
              gourmandes.
            </p>

            <div className="flex flex-wrap gap-4">
              <a
                href="https://web.facebook.com/profile.php?id=100063708753218"
                aria-label="Facebook"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex h-12 w-12 items-center justify-center rounded-full border border-[#cbad8c]/25 bg-[#cbad8c]/10 text-[#f1d7aa] shadow-lg shadow-black/10 transition-all duration-300 hover:-translate-y-1 hover:scale-110 hover:border-[#cbad8c] hover:bg-[#cbad8c] hover:text-[#342923] hover:shadow-[#cbad8c]/25"
              >
                <Facebook className="h-5 w-5 transition-transform duration-300 group-hover:scale-110" />
              </a>

              <a
                href="https://www.instagram.com/patisserielesjumeaux/"
                aria-label="Instagram"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex h-12 w-12 items-center justify-center rounded-full border border-[#cbad8c]/25 bg-[#cbad8c]/10 text-[#f1d7aa] shadow-lg shadow-black/10 transition-all duration-300 hover:-translate-y-1 hover:scale-110 hover:border-[#cbad8c] hover:bg-[#cbad8c] hover:text-[#342923] hover:shadow-[#cbad8c]/25"
              >
                <Instagram className="h-5 w-5 transition-transform duration-300 group-hover:scale-110" />
              </a>
            </div>
          </div>
        </div>

        <div className="my-10 sm:my-12">
          <MoroccanDivider className="opacity-70" />
        </div>

        {/* Bottom footer */}
        <div className="flex flex-col items-center justify-between gap-4 rounded-[1.5rem] border border-[#cbad8c]/15 bg-white/[0.04] px-5 py-5 text-center backdrop-blur-xl md:flex-row md:text-left">
          <p className="font-poppins text-sm leading-relaxed text-white/60">
            {copyrightText}
          </p>

          <p className="font-poppins text-xs uppercase tracking-[0.18em] text-[#cbad8c]/80">
            Artisanat Marocain Authentique
          </p>
        </div>
      </div>
    </footer>
  );
}