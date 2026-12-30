"use client";

import type React from "react";
import { useState } from "react";
import Link from "next/link";
import {
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  MessageSquarePlus,
  Phone,
  Send,
  Loader2,
  ArrowUpRight,
} from "@/components/brand-icons";
import { BUSINESS_INFO } from "@/data/business";

const STORE_LOCATIONS = BUSINESS_INFO.locations;
const FLORIDA_LOCATION = STORE_LOCATIONS[0];

const InfoItem = ({
  icon: Icon,
  number,
  title,
  children,
}: {
  icon: React.ElementType;
  number: string;
  title: string;
  children: React.ReactNode;
}) => (
  <article className="flex min-h-[240px] flex-col border border-[#b9812f]/45 bg-[#fffaf2] p-5 transition-colors hover:bg-white sm:p-6">
    <div className="flex items-start justify-between gap-4">
      <span className="flex h-11 w-11 items-center justify-center border border-[#b9812f]/40 bg-[#ead4af]/30 text-[#a8742a]">
        <Icon className="h-4 w-4" />
      </span>
      <span className="font-poppins text-[10px] font-bold uppercase tracking-[0.16em] text-[#95672c]">{number}</span>
    </div>
    <div className="mt-auto pt-10">
      <h2 className="font-poppins text-xl font-extrabold uppercase tracking-[-0.025em] text-[#34231a]">{title}</h2>
      <div className="mt-3 break-words font-poppins text-sm leading-[1.7] text-[#735c4d]">{children}</div>
    </div>
  </article>
);

const FormStatusMessage = ({ onReset }: { onReset: () => void }) => (
  <div className="flex min-h-[540px] flex-col items-center justify-center p-6 text-center sm:min-h-[620px] sm:p-10" aria-live="polite">
    <div className="flex h-16 w-16 items-center justify-center border border-[#b9812f]/45 bg-[#ead4af]/25 text-[#b47720]">
      <CheckCircle2 className="h-7 w-7" />
    </div>
    <p className="mt-8 font-poppins text-[10px] font-bold uppercase tracking-[0.18em] text-[#95672c]">Message reçu</p>
    <h2 className="mt-3 font-poppins text-3xl font-extrabold uppercase tracking-[-0.04em] text-[#34231a] sm:text-4xl">Message envoyé</h2>
    <p className="mt-4 max-w-md font-poppins text-sm leading-[1.8] text-[#735c4d]">Merci de nous avoir contactés. Nous reviendrons vers vous très prochainement.</p>
    <button type="button" onClick={onReset} className="mt-8 inline-flex min-h-12 items-center gap-3 border border-[#34231a] bg-[#34231a] px-6 font-poppins text-[10px] font-bold uppercase tracking-[0.1em] text-white transition-colors hover:border-[#b47720] hover:bg-[#b47720]">
      <MessageSquarePlus className="h-4 w-4" />
      Envoyer un autre message
    </button>
  </div>
);

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });
  const [submissionStatus, setSubmissionStatus] = useState<"idle" | "submitting" | "success">("idle");

  const resetForm = () => {
    setFormData({ name: "", email: "", phone: "", subject: "", message: "" });
    setSubmissionStatus("idle");
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    setSubmissionStatus("submitting");
    setTimeout(() => setSubmissionStatus("success"), 1500);
  };

  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { id, value } = event.target;
    setFormData((current) => ({ ...current, [id]: value }));
  };

  const inputClassName =
    "min-h-12 w-full border border-[#b9812f]/40 bg-[#fffaf2] px-4 font-poppins text-sm text-[#34231a] outline-none transition-colors placeholder:text-[#806b5e]/65 focus:border-[#34231a] disabled:cursor-not-allowed disabled:opacity-60";
  const labelClassName =
    "font-poppins text-[10px] font-bold uppercase tracking-[0.1em] text-[#704717]";

  return (
    <main className="min-h-screen overflow-hidden bg-[#fffaf2] text-[#34231a]">
      <div className="border-b border-[#b9812f]/30 px-5 py-4 sm:px-8 lg:px-12 xl:px-16">
        <nav className="mx-auto flex w-full max-w-[1600px] items-center gap-2 font-poppins text-[10px] font-semibold uppercase tracking-[0.14em] text-[#806b5e]" aria-label="Fil d’Ariane">
          <Link href="/" className="transition-colors hover:text-[#b47720]">Accueil</Link>
          <span className="text-[#b9812f]">/</span>
          <span className="text-[#34231a]">Contact</span>
        </nav>
      </div>

      <section className="border-b border-[#b9812f]/30 px-5 py-10 sm:px-8 sm:py-14 lg:px-12 lg:py-16 xl:px-16">
        <div className="mx-auto grid w-full max-w-[1600px] overflow-hidden border border-[#b9812f]/45 bg-[#fffaf2] lg:grid-cols-[64%_36%]">
          <div className="flex min-h-[400px] flex-col justify-between p-6 sm:min-h-[480px] sm:p-10 lg:p-14">
            <p className="font-poppins text-[10px] font-bold uppercase tracking-[0.2em] text-[#95672c]">Pâtisserie Les Jumeaux · Casablanca</p>
            <h1 className="lj-display-heading py-14 font-poppins text-[clamp(2.8rem,6vw,6rem)] font-extrabold uppercase text-[#34231a] sm:py-20">
              Contacter{" "}<span className="block text-[#b9812f]">Pâtisserie Les Jumeaux</span>{" "}<span className="block">à Casablanca</span>
            </h1>
            <div>
              <p className="max-w-3xl font-poppins text-sm leading-[1.8] text-[#735c4d] sm:text-base">Pour joindre Pâtisserie Les Jumeaux à Casablanca, consultez les numéros, l’adresse Florida et les autres points répertoriés ci-dessous. Les adresses indiquées de manière générale restent telles quelles dans les informations du site.</p>
              <div className="mt-6 flex flex-wrap gap-x-6 gap-y-3 font-poppins text-xs font-semibold text-[#5c3d1d]">
                <Link href="/products" className="underline underline-offset-4 hover:text-[#b47720]">Consulter le catalogue</Link>
                <Link href="/demande-gateau-personnalise" className="underline underline-offset-4 hover:text-[#b47720]">Demander un gâteau personnalisé</Link>
              </div>
            </div>
          </div>

          <div className="flex min-w-0 flex-col justify-between border-t border-[#b9812f]/35 bg-[#34231a] p-6 text-white sm:p-10 lg:border-l lg:border-t-0 lg:p-12">
            <div className="flex h-12 w-12 items-center justify-center border border-[#d7a34b]/40 text-[#efd49b]"><Mail className="h-5 w-5" /></div>
            <div className="py-16 lg:py-0">
              <p className="font-poppins text-[10px] font-bold uppercase tracking-[0.18em] text-[#efd49b]">Votre message compte</p>
              <p className="mt-5 font-poppins text-2xl font-bold leading-tight tracking-[-0.03em] sm:text-3xl">Chaque demande mérite une réponse attentionnée.</p>
            </div>
            <a href={`tel:${BUSINESS_INFO.contact.phone.replace(/\s/g, "")}`} className="group flex items-center justify-between border-t border-[#d7a34b]/30 pt-5 font-poppins text-xs font-bold uppercase tracking-[0.1em] text-white transition-colors hover:text-[#efd49b]">
              Appeler la boutique
              <Phone className="h-4 w-4 transition-transform group-hover:rotate-12" />
            </a>
          </div>
        </div>
      </section>

      <section className="border-b border-[#b9812f]/30 px-5 py-14 sm:px-8 sm:py-16 lg:px-12 lg:py-20 xl:px-16">
        <div className="mx-auto w-full max-w-[1600px]">
          <div className="mb-6 border-b border-[#b9812f]/30 pb-4">
            <p className="font-poppins text-[10px] font-bold uppercase tracking-[0.18em] text-[#95672c]">Nous trouver</p>
            <h2 className="mt-2 font-poppins text-3xl font-extrabold uppercase tracking-[-0.04em] text-[#34231a] sm:text-5xl">Informations pratiques</h2>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <InfoItem icon={MapPin} number="01" title="Adresse"><p>{BUSINESS_INFO.contact.address}</p></InfoItem>
            <InfoItem icon={Phone} number="02" title="Téléphone"><a href={`tel:${BUSINESS_INFO.contact.phone2.replace(/\s/g, "")}`} className="transition-colors hover:text-[#b47720]">{BUSINESS_INFO.contact.phone2}</a></InfoItem>
            <InfoItem icon={Phone} number="03" title="Téléphone"><a href={`tel:${BUSINESS_INFO.contact.phone.replace(/\s/g, "")}`} className="transition-colors hover:text-[#b47720]">{BUSINESS_INFO.contact.phone}</a></InfoItem>
            <InfoItem icon={Mail} number="04" title="Email"><a href={`mailto:${BUSINESS_INFO.contact.email}`} className="transition-colors hover:text-[#b47720]">{BUSINESS_INFO.contact.email}</a></InfoItem>
          </div>
        </div>
      </section>

      <section className="border-b border-[#b9812f]/30 px-5 py-14 sm:px-8 sm:py-16 lg:px-12 lg:py-20 xl:px-16">
        <div className="mx-auto w-full max-w-[1600px]">
          <div className="mb-6 flex flex-col justify-between gap-3 border-b border-[#b9812f]/30 pb-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-poppins text-[10px] font-bold uppercase tracking-[0.18em] text-[#95672c]">Nous retrouver</p>
              <h2 className="mt-2 font-poppins text-3xl font-extrabold uppercase tracking-[-0.04em] text-[#34231a] sm:text-5xl">Nos adresses</h2>
            </div>
            <p className="max-w-sm font-poppins text-xs leading-relaxed text-[#735c4d] sm:text-right">Choisissez votre boutique et ouvrez l&apos;itinéraire directement dans Google Maps.</p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {STORE_LOCATIONS.map((location) => (
              <article key={location.number} className="flex min-h-[430px] flex-col border border-[#b9812f]/45 bg-[#fffaf2] p-4 transition-colors hover:bg-white sm:p-5">
                <div
                  className="relative aspect-[16/9] w-full overflow-hidden border border-[#b9812f]/30 bg-[#f1eee9] bg-cover bg-center"
                  style={{ backgroundImage: `url("${location.staticMapUrl}")` }}
                  role="img"
                  aria-label={`Carte de ${location.name}`}
                >
                  <div className="absolute inset-0 bg-gradient-to-t from-[#34231a]/20 via-transparent to-transparent" />
                  <span className="absolute bottom-2 left-2 border border-white/70 bg-[#fffaf2]/95 px-2 py-1 font-poppins text-[8px] font-bold uppercase tracking-[0.12em] text-[#704717]">Carte · {location.area}</span>
                </div>
                <div className="mt-5 flex items-start justify-between gap-4">
                  <span className="flex h-11 w-11 items-center justify-center border border-[#b9812f]/40 bg-[#ead4af]/30 text-[#a8742a]"><MapPin className="h-4 w-4" /></span>
                  <span className="font-poppins text-[10px] font-bold uppercase tracking-[0.16em] text-[#95672c]">{location.number}</span>
                </div>
                <div className="mt-auto pt-10">
                  <p className="font-poppins text-[9px] font-bold uppercase tracking-[0.16em] text-[#95672c]">{location.area}</p>
                  <h3 className="mt-2 font-poppins text-lg font-extrabold leading-tight tracking-[-0.025em] text-[#34231a]">{location.name}</h3>
                  <p className="mt-2 font-poppins text-xs leading-5 text-[#735c4d]">{location.address}</p>
                  <a href={`tel:${location.phone.replace(/\s/g, "")}`} aria-label={`Appeler ${location.name} au ${location.phone}`} className="mt-2 inline-flex font-poppins text-xs leading-5 text-[#735c4d] underline underline-offset-2">{location.phone}</a>
                  <div className="mt-4 border-t border-[#b9812f]/20 pt-3">
                    <h4 className="font-poppins text-[9px] font-bold uppercase tracking-[0.14em] text-[#95672c]">Horaires</h4>
                    <ul className="mt-1 space-y-0.5">
                      {location.openingHours.map(({ label, opens, closes }) => (
                        <li key={label} className="flex flex-wrap justify-between gap-x-2 font-poppins text-xs leading-5 text-[#735c4d]">
                          <span>{label}</span>
                          <span className="font-semibold text-[#34231a]">{opens} - {closes}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <a href={location.mapUrl} target="_blank" rel="noopener noreferrer" aria-label={`Voir ${location.name} sur Google Maps`} className="group mt-5 inline-flex items-center gap-2 border-b border-[#8e6228] pb-1 font-poppins text-[10px] font-bold uppercase tracking-[0.1em] text-[#5c3d1d] transition-colors hover:text-[#b47720]">
                    Voir sur Google Maps
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 py-14 sm:px-8 sm:py-16 lg:px-12 lg:py-24 xl:px-16">
        <div className="mx-auto grid w-full max-w-[1600px] items-start gap-6 lg:grid-cols-[minmax(0,3fr)_minmax(320px,2fr)] lg:gap-8">
          <section className="overflow-hidden border border-[#b9812f]/45 bg-white">
            <div className="border-b border-[#b9812f]/30 bg-[#fffaf2] p-6 sm:p-8 lg:p-10">
              <p className="font-poppins text-[10px] font-bold uppercase tracking-[0.18em] text-[#95672c]">Écrivez-nous</p>
              <h2 className="mt-3 font-poppins text-3xl font-extrabold uppercase tracking-[-0.04em] text-[#34231a] sm:text-5xl">Laissez-nous un message</h2>
              <p className="mt-4 max-w-2xl font-poppins text-sm leading-[1.8] text-[#735c4d]">Remplissez le formulaire ci-dessous, notre équipe vous répondra rapidement.</p>
            </div>

            {submissionStatus === "success" ? (
              <FormStatusMessage onReset={resetForm} />
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6 p-6 sm:p-8 lg:p-10">
                <div className="grid gap-6 sm:grid-cols-2">
                  <label htmlFor="name" className="space-y-2"><span className={labelClassName}>Nom complet</span><input id="name" required disabled={submissionStatus === "submitting"} value={formData.name} onChange={handleInputChange} placeholder="ex : Fatima Zahra" className={inputClassName} /></label>
                  <label htmlFor="email" className="space-y-2"><span className={labelClassName}>Adresse email</span><input id="email" type="email" required disabled={submissionStatus === "submitting"} value={formData.email} onChange={handleInputChange} placeholder="ex : f.zahra@example.com" className={inputClassName} /></label>
                </div>
                <div className="grid gap-6 sm:grid-cols-2">
                  <label htmlFor="phone" className="space-y-2"><span className={labelClassName}>Téléphone <span className="font-medium normal-case tracking-normal text-[#806b5e]">(optionnel)</span></span><input id="phone" type="tel" disabled={submissionStatus === "submitting"} value={formData.phone} onChange={handleInputChange} placeholder="ex : +212 600 123456" className={inputClassName} /></label>
                  <label htmlFor="subject" className="space-y-2"><span className={labelClassName}>Sujet</span><input id="subject" required disabled={submissionStatus === "submitting"} value={formData.subject} onChange={handleInputChange} placeholder="Question sur une commande" className={inputClassName} /></label>
                </div>
                <label htmlFor="message" className="block space-y-2"><span className={labelClassName}>Message</span><textarea id="message" required rows={7} disabled={submissionStatus === "submitting"} value={formData.message} onChange={handleInputChange} placeholder="Dites-nous comment nous pouvons vous aider..." className={`${inputClassName} min-h-[190px] resize-y py-4`} /></label>
                <button type="submit" disabled={submissionStatus === "submitting"} className="group inline-flex min-h-13 w-full items-center justify-center gap-3 bg-[#34231a] px-6 py-3 font-poppins text-[11px] font-bold uppercase tracking-[0.1em] text-white transition-colors hover:bg-[#b47720] disabled:cursor-not-allowed disabled:opacity-65">
                  {submissionStatus === "submitting" ? <><Loader2 className="h-4 w-4 animate-pulse" />Envoi en cours...</> : <><Send className="h-4 w-4 transition-transform group-hover:translate-x-1" />Envoyer le message</>}
                </button>
              </form>
            )}
          </section>

          <aside className="space-y-6">
            <div className="overflow-hidden border border-[#b9812f]/45 bg-[#f1eee9]">
              <a
                href={STORE_LOCATIONS[0].mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="relative block aspect-[4/3] w-full min-h-[320px] bg-cover bg-center"
                style={{ backgroundImage: `url("${STORE_LOCATIONS[0].staticMapUrl}")` }}
                aria-label="Ouvrir la carte de notre boutique Florida sur Google Maps"
              >
                <div className="absolute inset-0 bg-gradient-to-t from-[#34231a]/25 via-transparent to-transparent" />
                <span className="absolute bottom-4 left-4 border border-white/70 bg-[#fffaf2]/95 px-3 py-2 font-poppins text-[9px] font-bold uppercase tracking-[0.12em] text-[#704717]">Florida · ouvrir sur Google Maps</span>
              </a>
            </div>

            <section className="border border-[#b9812f]/45 bg-[#fffaf2]">
              <div className="flex items-center justify-between border-b border-[#b9812f]/30 p-5 sm:p-6">
                <div><p className="font-poppins text-[9px] font-bold uppercase tracking-[0.18em] text-[#95672c]">Florida · horaires Google Maps</p><h2 className="mt-2 font-poppins text-2xl font-extrabold uppercase tracking-[-0.035em] text-[#34231a]">Heures d&apos;ouverture</h2></div>
                <span className="flex h-10 w-10 shrink-0 items-center justify-center border border-[#b9812f]/40 text-[#a8742a]"><Clock className="h-4 w-4" /></span>
              </div>
              <div className="px-5 sm:px-6">
                {FLORIDA_LOCATION.openingHours.map(({ label, opens, closes }) => (
                  <div key={label} className="flex flex-col justify-between gap-1 border-b border-[#b9812f]/20 py-4 font-poppins last:border-b-0 min-[420px]:flex-row min-[420px]:items-center min-[420px]:gap-4">
                    <span className="text-xs text-[#735c4d] sm:text-sm">{label}</span>
                    <span className="text-xs font-bold text-[#34231a] sm:text-sm">{opens} - {closes}</span>
                  </div>
                ))}
                <p className="border-t border-[#b9812f]/20 py-4 font-poppins text-xs leading-5 text-[#735c4d]">Horaires de la boutique Florida selon les informations de sa fiche Google Maps.</p>
              </div>
            </section>

            <section className="border border-[#d7a34b]/35 bg-[#34231a] p-6 text-white sm:p-8">
              <div className="flex h-11 w-11 items-center justify-center border border-[#d7a34b]/40 text-[#efd49b]"><Phone className="h-4 w-4" /></div>
              <p className="mt-8 font-poppins text-[9px] font-bold uppercase tracking-[0.18em] text-[#efd49b]">Besoin d&apos;une réponse rapide ?</p>
              <h2 className="mt-3 font-poppins text-2xl font-extrabold uppercase leading-tight tracking-[-0.035em]">Appelez-nous directement</h2>
              <p className="mt-4 font-poppins text-xs leading-[1.8] text-[#e5d6c6]">Pour toute commande urgente ou demande spéciale, notre équipe vous répond par téléphone.</p>
              <a href={`tel:${BUSINESS_INFO.contact.phone.replace(/\s/g, "")}`} className="mt-7 inline-flex min-h-11 items-center border border-[#d7a34b]/40 px-4 font-poppins text-[10px] font-bold uppercase tracking-[0.1em] transition-colors hover:bg-[#d7a34b] hover:text-[#34231a]">{BUSINESS_INFO.contact.phone}</a>
            </section>
          </aside>
        </div>
      </section>
    </main>
  );
}
