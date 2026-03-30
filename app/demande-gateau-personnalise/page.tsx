import type { Metadata } from "next";
import { CustomCakeForm } from "@/components/custom-cake-form";
import { MoroccanDivider } from "@/components/moroccan-divider";
import { CalendarCheck, Info, PartyPopper } from "lucide-react";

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
    <main className="min-h-screen bg-gradient-to-b from-[#fffaf3] via-white to-[#fff4e6]">
      {/* SECTION HEADER / HERO */}
      <section className="relative overflow-hidden pt-24 pb-12 sm:pt-32 sm:pb-16">
        {/* Decorative elements */}
        <div className="absolute left-0 top-0 h-64 w-64 rounded-full bg-amber-200/20 blur-3xl" />
        <div className="absolute right-0 bottom-0 h-80 w-80 rounded-full bg-orange-200/20 blur-3xl" />

        <div className="container relative mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-4xl text-center">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-amber-200 bg-white/70 px-4 py-2 text-sm font-medium text-amber-700 shadow-sm backdrop-blur">
              
              Création Unique
            </div>
            
            <h1 className="font-great-vibes text-5xl text-amber-500 sm:text-6xl md:text-7xl">
              Gâteau Personnalisé
            </h1>
            
            <p className="mt-6 font-playfair text-lg leading-relaxed text-foreground/70 md:text-xl">
              Racontez-nous votre occasion spéciale et nous créerons un gâteau unique, 
              inspiré de la tradition marocaine et adapté à vos envies les plus gourmandes.
            </p>
            
            <div className="mx-auto mt-8 flex justify-center">
              <MoroccanDivider />
            </div>
          </div>
        </div>
      </section>

      {/* FORM & INFO SECTION */}
      <section className="pb-20 sm:pb-28">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-[1fr,380px] items-start">
            
            {/* Form Wrapper */}
            <div className="rounded-[32px] border border-amber-100 bg-white/80 p-6 shadow-xl backdrop-blur-sm sm:p-10">
              <CustomCakeForm />
            </div>

            {/* Sidebar Info */}
            <aside className="space-y-8">
              {/* Info Card 1 */}
              <div className="group rounded-3xl border border-amber-100 bg-white/90 p-8 shadow-sm transition-all hover:shadow-md">
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-50 text-amber-600">
                  <CalendarCheck className="h-6 w-6" />
                </div>
                <h2 className="font-playfair text-xl font-bold mb-4 text-foreground">
                  Délais de réservation
                </h2>
                <ul className="space-y-4 text-sm text-muted-foreground leading-relaxed">
                  <li className="flex gap-3">
                    <span className="text-amber-500 font-bold">•</span>
                    <span>Pour les petits gâteaux, merci d’envoyer votre demande au moins <strong className="text-amber-700 font-semibold">72h à l’avance</strong>.</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-amber-500 font-bold">•</span>
                    <span>Pour les grands événements (mariage, fiançailles), prévoyez <strong className="text-amber-700 font-semibold">1 à 2 semaines</strong>.</span>
                  </li>
                </ul>
              </div>

              {/* Info Card 2 */}
              <div className="group rounded-3xl border border-amber-100 bg-amber-500 p-8 text-white shadow-lg transition-all hover:shadow-xl">
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-white/20 text-white">
                  <PartyPopper className="h-6 w-6" />
                </div>
                <h3 className="font-playfair text-xl font-bold mb-4">Types d’événements</h3>
                <p className="text-white/80 text-sm mb-4 leading-relaxed">
                  Nous réalisons des pièces montées et des gâteaux thématiques pour :
                </p>
                <ul className="grid grid-cols-1 gap-2 text-sm font-medium">
                  <li className="flex items-center gap-2">
                    <div className="h-1 w-1 rounded-full bg-white" /> Anniversaires
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="h-1 w-1 rounded-full bg-white" /> Mariages & Fiançailles
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="h-1 w-1 rounded-full bg-white" /> Baptêmes (Sbâa)
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="h-1 w-1 rounded-full bg-white" /> Événements d’entreprise
                  </li>
                </ul>
              </div>

              {/* Help Card */}
              <div className="rounded-3xl border border-dashed border-amber-300 p-6 text-center">
                <Info className="mx-auto mb-3 h-6 w-6 text-amber-500" />
                <p className="text-xs text-muted-foreground">
                  Besoin d&apos;une aide immédiate ? <br />
                  Appelez-nous directement au <br />
                  <span className="font-bold text-amber-700">+212 666890902</span>
                </p>
              </div>
            </aside>

          </div>
        </div>
      </section>
    </main>
  );
}