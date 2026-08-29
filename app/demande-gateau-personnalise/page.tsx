import type { Metadata } from "next";
import { CustomCakeForm } from "@/components/custom-cake-form";
import { MoroccanDivider } from "@/components/moroccan-divider";
import { CalendarCheck, Info, PartyPopper, Sparkles, Phone } from "lucide-react";
import { AuthGate } from "./auth-gate";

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
      <main className="relative min-h-screen overflow-hidden bg-[#fbf7f1]">
        {/* Background premium effects */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute -top-32 left-[-120px] h-96 w-96 rounded-full bg-[#cbad8c]/20 blur-3xl" />
          <div className="absolute right-[-140px] top-52 h-[28rem] w-[28rem] rounded-full bg-[#b89968]/15 blur-3xl" />
          <div className="absolute bottom-[-180px] left-1/3 h-[30rem] w-[30rem] rounded-full bg-[#cbad8c]/10 blur-3xl" />
          <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(203,173,140,0.12),transparent_35%,rgba(184,153,104,0.08))]" />
        </div>

        {/* SECTION HEADER / HERO */}
        <section className="relative overflow-hidden px-4 pt-20 pb-12 sm:pt-24 sm:pb-16 md:pt-28 lg:pt-32 lg:pb-20">
          <div className="container relative mx-auto">
            <div className="mx-auto max-w-5xl text-center">
              <div
                className="
                  mb-6 inline-flex items-center gap-2.5 rounded-full border border-[#cbad8c]/25
                  bg-white/75 px-4 py-2 shadow-sm backdrop-blur-xl
                  sm:px-5 sm:py-2.5
                "
              >
                <Sparkles className="h-4 w-4 fill-[#cbad8c] text-[#cbad8c]" />
                <span className="font-poppins text-xs font-semibold uppercase tracking-[0.22em] text-[#8b7355] sm:text-sm">
                  Création Unique
                </span>
              </div>

              <h1 className="font-playfair text-4xl font-semibold leading-tight text-neutral-950 sm:text-5xl md:text-6xl lg:text-7xl">
                Gâteau Personnalisé
              </h1>

              <p className="mt-3 font-great-vibes text-3xl text-[#cbad8c] sm:text-4xl md:text-5xl lg:text-6xl">
                Pour vos moments précieux
              </p>

              <div className="mx-auto mt-7 max-w-xl sm:mt-8">
                <MoroccanDivider />
              </div>

              <p className="mx-auto mt-7 max-w-3xl font-poppins text-base leading-8 text-neutral-600 sm:text-lg md:text-xl">
                Racontez-nous votre occasion spéciale et nous créerons un gâteau
                unique, inspiré de la tradition marocaine et adapté à vos envies
                les plus gourmandes.
              </p>
            </div>
          </div>
        </section>

        {/* FORM & INFO SECTION */}
        <section className="relative px-4 pb-16 sm:px-6 sm:pb-20 lg:px-8 lg:pb-28">
          <div className="container mx-auto">
            <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_380px] lg:gap-10 xl:grid-cols-[minmax(0,1fr)_420px] xl:gap-12">
              {/* Form Wrapper */}
              <div
                className="
                  order-2 relative overflow-hidden rounded-[2rem] border border-[#cbad8c]/20
                  bg-white/85 p-4 shadow-xl backdrop-blur-xl
                  sm:p-6 md:p-8 lg:order-1 lg:p-10
                "
              >
                <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#cbad8c]/60 to-transparent" />
                <div className="absolute -right-24 -top-24 h-56 w-56 rounded-full bg-[#cbad8c]/10 blur-3xl" />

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
