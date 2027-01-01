"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Facebook, Instagram, Mail, MapPin, Phone } from "@/components/brand-icons";

import { BUSINESS_INFO } from "@/data/business";
import { CopyrightYear } from "@/components/copyright-year";

const links = [
  { label: "Produits", href: "/products" },
  { label: "Gâteau personnalisé", href: "/demande-gateau-personnalise" },
  { label: "À propos", href: "/about" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
  { label: "Rejoignez-nous", href: "/recrutement" },
];

export function Footer() {
  const contact = BUSINESS_INFO.contact;

  return (
    <footer className="border-t border-[#b9812f]/35 bg-[#fffaf2] text-[#34231a]">
      <div className="mx-auto w-full max-w-[1600px] px-5 py-14 sm:px-8 sm:py-20 lg:px-12 xl:px-16">
        <div className="grid gap-12 lg:grid-cols-[1.2fr_.65fr_1fr]">
          <div>
            <div className="relative h-24 w-60">
              <Image src="/logo.png" alt="Pâtisserie Les Jumeaux" fill className="object-contain object-left" sizes="240px" />
            </div>
            <p className="mt-5 max-w-md font-poppins text-sm leading-6 text-[#72594b]">
              Pâtisseries marocaines, gâteaux, viennoiseries et créations personnalisées à Casablanca.
            </p>
            <div className="mt-7 flex gap-2">
              <a href="https://web.facebook.com/profile.php?id=100063708753218" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="grid h-11 w-11 place-items-center border border-[#a8742a]/45 hover:bg-[#ead4af]"><Facebook className="h-4 w-4" /></a>
              <a href="https://www.instagram.com/patisserielesjumeaux/" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="grid h-11 w-11 place-items-center border border-[#a8742a]/45 hover:bg-[#ead4af]"><Instagram className="h-4 w-4" /></a>
            </div>
          </div>

          <nav aria-label="Pied de page">
            <h3 className="font-poppins text-[10px] font-bold uppercase tracking-[0.16em] text-[#9a6828]">Explorer</h3>
            <ul className="mt-5 divide-y divide-[#b9812f]/25 border-t border-[#b9812f]/25">
              {links.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="block py-3 font-poppins text-sm font-medium hover:text-[#a66b1f]">{link.label}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h3 className="font-poppins text-[10px] font-bold uppercase tracking-[0.16em] text-[#9a6828]">Nous trouver</h3>
            <div className="mt-5 space-y-4 font-poppins text-sm text-[#664d40]">
              <a href={`tel:${contact.phone.replace(/\s/g, "")}`} className="flex items-start gap-3 hover:text-[#a66b1f]"><Phone className="mt-0.5 h-4 w-4 shrink-0" />{contact.phone}</a>
              <a href={`mailto:${contact.email}`} className="flex items-start gap-3 break-all hover:text-[#a66b1f]"><Mail className="mt-0.5 h-4 w-4 shrink-0" />{contact.email}</a>
              <p className="flex items-start gap-3"><MapPin className="mt-0.5 h-4 w-4 shrink-0" />{contact.address}</p>
              <div className="border-t border-[#b9812f]/25 pt-4">
                <p className="font-poppins text-[10px] font-bold uppercase tracking-[0.16em] text-[#9a6828]">Localisations Google Maps</p>
                <ul className="mt-3 space-y-3">
                  {BUSINESS_INFO.locations.map((location) => (
                    <li key={location.mapUrl}>
                      <a
                        href={location.mapUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group grid grid-cols-[18px_1fr_auto] gap-2 text-xs leading-5 hover:text-[#a66b1f]"
                      >
                        <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#9a6828]" />
                        <span>
                          <span className="block font-semibold text-[#34231a] group-hover:text-[#a66b1f]">{location.name}</span>
                          <span className="block text-[#806b5e]">{location.area}</span>
                        </span>
                        <ArrowUpRight className="mt-1 h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-[#b9812f]/35 pt-5 font-poppins text-[10px] uppercase tracking-[0.12em] text-[#826653] sm:flex-row sm:items-center sm:justify-between">
          <p><CopyrightYear /> Pâtisserie Les Jumeaux</p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <p>Les Jumeaux · Casablanca</p>
            <p className="normal-case tracking-normal">
              Site développé par{" "}
              <a href="https://www.nemsimedia.ma/" className="underline decoration-[#b9812f]/45 underline-offset-2 hover:text-[#34231a]">
                Nemsi Media
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
