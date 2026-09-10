import type { Metadata } from "next";
import Image from "next/image";
import { CustomCakeForm } from "@/components/custom-cake-form";
import { ArrowDown, ArrowUpRight, CalendarCheck, Info, PartyPopper, Sparkles, Phone } from "lucide-react";
import { AuthGate } from "./auth-gate";

import customCakeImage from "@/public/a1.jpg";
import heroCake from "@/public/pat (1).jpg";

export const metadata: Metadata = {
  title: "Demande de Gâteau Personnalisé | Pâtisseries Les Jumeaux",
  description:
    "Faites une demande de gâteau personnalisé pour vos mariages, anniversaires, baptêmes et événements spéciaux chez Pâtisseries Les Jumeaux.",
  openGraph: {
    title: "Demande de Gâteau Personnalisé | Pâtisseries Les Jumeaux",
    description:
      "Créez le gâteau de vos rêves avec Pâtisseries Les Jumeaux : choix de saveurs, design, taille et message personnalisé.",
    type: "website",
    url: "https://www.lesjumeaux.ma/demande-gateau-personnalise",
  },
  alternates: {
    canonical: "/demande-gateau-personnalise",
  },
};

export default function CustomCakeRequestPage() {
  return (
    <AuthGate>
      <main className="custom-cake-page relative min-h-screen overflow-hidden bg-[#fffaf2]">
        {/* Background premium effects */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          <div className="absolute -left-[28vw] top-[12%] h-[52vw] min-h-[520px] w-[70vw] rounded-[50%] border border-[#c7943c]/20" />
          <div className="absolute -right-[24vw] top-[4%] h-[70vw] min-h-[620px] w-[68vw] rounded-[50%] border border-[#c7943c]/20" />
          <div className="absolute left-[48%] top-[17%] h-2 w-2 rotate-45 border border-[#a8742a]/60" />
          <div className="absolute bottom-[22%] left-[8%] h-3 w-3 rotate-45 border border-[#a8742a]/45" />
          <div className="absolute right-[8%] top-[28%] h-56 w-56 rounded-full bg-[#e5c78f]/20 blur-3xl" />
          <div className="absolute bottom-[-12%] left-[27%] h-80 w-80 rounded-full bg-[#ead4af]/30 blur-3xl" />
        </div>

        {/* SECTION HEADER / HERO */}
        <section className="relative overflow-hidden px-5 pb-14 pt-10 sm:px-8 sm:pb-20 sm:pt-14 lg:px-12 lg:pb-24 lg:pt-16 xl:px-16">
          <div className="relative mx-auto grid w-full max-w-[1600px] items-center gap-12 lg:grid-cols-[minmax(0,1.05fr)_minmax(360px,.95fr)] lg:gap-10 xl:gap-20">
            <div className="relative z-10">
              <div className="mb-6 inline-flex items-center gap-2.5 border border-[#b9812f]/35 bg-[#fffaf2]/85 px-4 py-2 backdrop-blur-xl sm:px-5">
                <Sparkles className="h-4 w-4 fill-[#bc812c] text-[#bc812c]" />
                <span className="font-poppins text-[10px] font-bold uppercase tracking-[0.22em] text-[#82551f] sm:text-xs">
                  Création sur mesure
                </span>
              </div>

              <h1 className="max-w-[850px] font-poppins text-[clamp(3.3rem,9vw,8.5rem)] font-extrabold uppercase leading-[0.82] tracking-[-0.075em] text-[#34231a]">
                Votre gâteau
                <span className="block text-[#bc812c]">à votre image</span>
              </h1>

              <div className="mt-8 flex max-w-[420px] items-center gap-3">
                <span className="h-px flex-1 bg-gradient-to-r from-transparent via-[#bc812c] to-[#bc812c]" />
                <span className="text-sm text-[#bc812c]">✦</span>
                <span className="h-px flex-1 bg-gradient-to-l from-transparent via-[#bc812c] to-[#bc812c]" />
              </div>

              <p className="mt-7 max-w-xl font-poppins text-sm leading-7 text-[#654b3c] sm:text-base sm:leading-8">
                Imaginez une pièce unique pour vos moments précieux. Notre atelier vous accompagne du parfum aux finitions pour créer un gâteau qui vous ressemble.
              </p>

              <div className="mt-9 flex flex-col items-start gap-5 sm:flex-row sm:items-center sm:gap-8">
                <a
                  href="#request-form"
                  className="group inline-flex min-h-12 items-center gap-5 border-b-2 border-[#34231a] pb-2 font-poppins text-xs font-bold uppercase tracking-[0.14em] text-[#34231a] transition-colors hover:border-[#bc812c] hover:text-[#bc812c]"
                >
                  Commencer ma demande
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
                </a>
                <span className="font-poppins text-[10px] font-semibold uppercase tracking-[0.14em] text-[#9a6828]">
                  72h minimum · Casablanca
                </span>
              </div>

              <div className="mt-12 grid max-w-xl grid-cols-3 border-t border-[#b9812f]/25 pt-5">
                {[
                  ["01", "Choisir", "votre style"],
                  ["02", "Raconter", "votre idée"],
                  ["03", "Recevoir", "notre devis"],
                ].map(([number, title, subtitle]) => (
                  <div key={number} className="pr-3 sm:pr-5">
                    <span className="font-poppins text-[10px] font-bold tracking-[0.16em] text-[#bc812c]">{number}</span>
                    <p className="mt-2 font-poppins text-xs font-bold uppercase tracking-[0.08em] text-[#34231a]">{title}</p>
                    <p className="mt-1 font-poppins text-[10px] text-[#826653]">{subtitle}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative mx-auto flex w-full max-w-[520px] items-center justify-center lg:max-w-none">
              <div className="relative aspect-[4/5] w-full max-w-[440px] overflow-hidden rounded-[48%_48%_12%_12%/38%_38%_12%_12%] border border-[#a8742a]/40 bg-white shadow-[0_28px_80px_rgba(76,44,24,.16)]">
                <Image
                  src={customCakeImage}
                  alt="Créations pâtissières personnalisées Les Jumeaux"
                  fill
                  priority
                  className="object-cover object-center"
                  sizes="(max-width: 1024px) 84vw, 38vw"
                />
              </div>

              <div className="absolute -left-2 top-[4%] h-28 w-28 -rotate-6 overflow-hidden rounded-full border border-[#a8742a]/35 bg-[#f2dfc3] shadow-[0_18px_50px_rgba(86,50,21,.14)] sm:-left-8 sm:h-36 sm:w-36">
                <Image src={heroCake} alt="Gâteau chocolat" fill className="object-cover object-[50%_68%] scale-[1.12]" sizes="144px" />
              </div>

              <div className="absolute -bottom-4 -right-1 max-w-48 border border-[#a8742a]/40 bg-[#fffaf2] px-4 py-3 sm:-right-5 sm:px-5">
                <p className="font-poppins text-[9px] font-semibold uppercase tracking-[0.16em] text-[#8a622e]">Fait maison</p>
                <p className="mt-1 font-poppins text-sm font-semibold text-[#34231a]">Une création, une histoire</p>
              </div>

              <div className="absolute bottom-[9%] left-[6%] grid h-11 w-11 place-items-center rounded-full border border-[#a8742a]/40 bg-[#fffaf2]/90 text-[#bc812c] shadow-sm backdrop-blur sm:left-[2%]">
                <ArrowDown className="h-4 w-4" />
              </div>
            </div>
          </div>
        </section>

        {/* FORM & INFO SECTION */}
        <section id="request-form" className="relative scroll-mt-8 px-5 pb-16 sm:px-8 sm:pb-20 lg:px-12 lg:pb-28 xl:px-16">
          <div className="mx-auto w-full max-w-[1600px]">
            <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_380px] lg:gap-10 xl:grid-cols-[minmax(0,1fr)_420px] xl:gap-12">
              {/* Form Wrapper */}
              <div
                className="
                  order-2 relative overflow-hidden rounded-[1.5rem] border border-[#b9812f]/25
                  bg-[#fffdf8]/90 p-4 shadow-[0_24px_70px_rgba(76,44,24,.1)] backdrop-blur-xl
                  sm:p-6 md:p-8 lg:order-1 lg:p-10
                "
              >
                <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#bc812c]/70 to-transparent" />
                <div className="absolute -right-24 -top-24 h-56 w-56 rounded-full bg-[#ead4af]/25 blur-3xl" />

                <div className="relative">
                  <CustomCakeForm />
                </div>
              </div>

              {/* Sidebar Info */}
              <aside className="order-1 space-y-5 lg:order-2 lg:sticky lg:top-24 lg:self-start sm:space-y-6">
                {/* Info Card 1 - Délais */}
                <div
                  className="
                    group relative overflow-hidden rounded-[2rem] border border-[#cbad8c]/20
                    bg-white/85 p-5 shadow-sm backdrop-blur-xl transition-all duration-300
                    hover:-translate-y-1 hover:border-[#cbad8c]/40 hover:bg-white hover:shadow-xl
                    sm:p-7
                  "
                >
                  <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#cbad8c]/50 to-transparent" />

                  <div
                    className="
                      mb-5 flex h-14 w-14 items-center justify-center rounded-2xl
                      border border-[#cbad8c]/20 bg-gradient-to-br from-white to-[#f7efe4]
                      text-[#cbad8c] shadow-sm transition-transform duration-300
                      group-hover:scale-110
                    "
                  >
                    <CalendarCheck className="h-7 w-7" />
                  </div>

                  <h2 className="mb-4 font-playfair text-xl font-semibold text-neutral-950 sm:text-2xl">
                    Délais de réservation
                  </h2>

                  <ul className="space-y-4 font-poppins text-sm leading-7 text-neutral-600 sm:text-base">
                    <li className="flex gap-3">
                      <span className="mt-1 flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-[#cbad8c]/10 text-[#cbad8c]">
                        •
                      </span>
                      <span>
                        Pour les petits gâteaux, merci d&apos;envoyer votre
                        demande au moins{" "}
                        <strong className="font-semibold text-[#8b7355]">
                          72h à l&apos;avance
                        </strong>
                        .
                      </span>
                    </li>

                    <li className="flex gap-3">
                      <span className="mt-1 flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-[#cbad8c]/10 text-[#cbad8c]">
                        •
                      </span>
                      <span>
                        Pour les grands événements (mariage, fiançailles),
                        prévoyez{" "}
                        <strong className="font-semibold text-[#8b7355]">
                          1 à 2 semaines
                        </strong>
                        .
                      </span>
                    </li>
                  </ul>
                </div>

                {/* Info Card 2 - Types d'événements */}
                <div
                  className="
                    group relative overflow-hidden rounded-[2rem] border border-[#cbad8c]/30
                    bg-gradient-to-br from-[#cbad8c] to-[#b89968] p-5 text-white
                    shadow-xl transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl sm:p-7
                  "
                >
                  <div className="absolute -right-16 -top-16 h-40 w-40 rounded-full bg-white/15 blur-2xl" />
                  <div className="absolute -bottom-20 left-[-40px] h-48 w-48 rounded-full bg-black/10 blur-3xl" />

                  <div className="relative">
                    <div
                      className="
                        mb-5 flex h-14 w-14 items-center justify-center rounded-2xl
                        border border-white/20 bg-white/20 text-white shadow-sm backdrop-blur-sm
                        transition-transform duration-300 group-hover:scale-110
                      "
                    >
                      <PartyPopper className="h-7 w-7" />
                    </div>

                    <h3 className="mb-4 font-playfair text-xl font-semibold sm:text-2xl">
                      Types d&apos;événements
                    </h3>

                    <p className="mb-5 font-poppins text-sm leading-7 text-white/90 sm:text-base">
                      Nous réalisons des pièces montées et des gâteaux thématiques
                      pour :
                    </p>

                    <ul className="grid gap-3 font-poppins text-sm font-medium sm:text-base">
                      {[
                        "Anniversaires",
                        "Mariages & Fiançailles",
                        "Baptêmes (Sbâa)",
                        "Événements d'entreprise",
                      ].map((event) => (
                        <li
                          key={event}
                          className="
                            flex items-center gap-3 rounded-2xl border border-white/10
                            bg-white/10 px-4 py-3 backdrop-blur-sm transition-all
                            hover:bg-white/20
                          "
                        >
                          <div className="h-2 w-2 flex-shrink-0 rounded-full bg-white" />
                          {event}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Help Card */}
                <div
                  className="
                    relative overflow-hidden rounded-[2rem] border border-dashed border-[#cbad8c]/40
                    bg-white/65 p-5 text-center shadow-sm backdrop-blur-xl transition-all duration-300
                    hover:border-[#cbad8c]/60 hover:bg-white/85 hover:shadow-lg sm:p-7
                  "
                >
                  <div className="absolute -top-20 left-1/2 h-40 w-40 -translate-x-1/2 rounded-full bg-[#cbad8c]/15 blur-3xl" />

                  <div className="relative">
                    <div className="mb-4 flex items-center justify-center">
                      <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#cbad8c]/20 bg-[#cbad8c]/10">
                        <Info className="h-5 w-5 text-[#cbad8c]" />
                      </div>
                    </div>

                    <p className="font-poppins text-sm leading-7 text-neutral-600 sm:text-base">
                      Besoin d&apos;une aide immédiate ?
                    </p>

                    <p className="mt-1 font-poppins text-sm text-neutral-600">
                      Appelez-nous directement au
                    </p>

                    <a
                      href="tel:+212****0902"
                      className="
                        mt-4 inline-flex items-center justify-center gap-2 rounded-full
                        bg-gradient-to-r from-[#cbad8c] to-[#b89968] px-6 py-3
                        font-poppins text-sm font-semibold text-white shadow-lg
                        transition-all duration-300 hover:scale-105 hover:shadow-xl sm:text-base
                      "
                    >
                      <Phone className="h-4 w-4" />
                      +212 666 890 902
                    </a>
                  </div>
                </div>
              </aside>
            </div>
          </div>
        </section>

        {/* JSON-LD Structured Data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Service",
              name: "Gâteau Personnalisé",
              description:
                "Service de création de gâteaux personnalisés pour mariages, anniversaires, baptêmes et événements spéciaux.",
              provider: {
                "@type": "Bakery",
                name: "Pâtisseries Les Jumeaux",
                telephone: "+212****0902",
                url: "https://www.lesjumeaux.ma",
              },
              serviceType: "Gâteau Personnalisé",
              areaServed: {
                "@type": "Country",
                name: "Morocco",
              },
            }),
          }}
        />
      </main>
    </AuthGate>
  );
}
