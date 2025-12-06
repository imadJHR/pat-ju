import type { Metadata } from "next"
import { CustomCakeForm } from "@/components/custom-cake-form"

export const metadata: Metadata = {
  title: "Demande de Gâteau Personnalisé | Pâtisseries Les Jumeaux",
  description:
    "Faites une demande de gâteau personnalisé pour vos mariages, anniversaires, baptêmes et événements spéciaux chez Pâtisseries Les Jumeaux.",
  openGraph: {
    title: "Demande de Gâteau Personnalisé | Pâtisseries Les Jumeaux",
    description:
      "Créez le gâteau de vos rêves avec Pâtisseries Les Jumeaux : choix de saveurs, design, taille et message personnalisé.",
    type: "website",
    url: "https://ton-domaine.com/demande-gateau-personnalise",
  },
  alternates: {
    canonical: "/demande-gateau-personnalise",
  },
}

export default function CustomCakeRequestPage() {
  return (
    <section className="py-16 moroccan-section-light">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-10">
          <h1 className="font-great-vibes text-4xl md:text-5xl text-[#d0a84b] mb-4">
            Demande de Gâteau Personnalisé
          </h1>
          <p className="font-playfair text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
            Racontez-nous votre occasion spéciale et nous créerons un gâteau unique, inspiré de la
            tradition marocaine et adapté à vos envies.
          </p>
        </div>

        {/* Form + Info */}
        <div className="grid gap-10 lg:grid-cols-[3fr,2fr] items-start">
          <CustomCakeForm />

          <aside className="space-y-6">
            <div className="moroccan-card bg-[#f4ead7]/80 backdrop-blur-sm p-6 rounded-2xl border border-[#e4d6bd]">
              <h2 className="font-playfair text-xl font-semibold mb-3 text-foreground">
                Informations utiles
              </h2>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>• Merci d’envoyer votre demande au moins <b>72h à l’avance</b>.</li>
                <li>• Pour les grands événements (mariage, fiançailles, etc.), idéalement <b>1 à 2 semaines à l’avance</b>.</li>
                <li>• Les prix définitifs sont confirmés après validation du design.</li>
              </ul>
            </div>

            <div className="moroccan-card bg-background/80 backdrop-blur-sm p-6 rounded-2xl border border-[#e4d6bd]">
              <h3 className="font-playfair text-lg font-semibold mb-3">Types d’événements</h3>
              <p className="text-sm text-muted-foreground mb-3">
                Nous réalisons des gâteaux personnalisés pour :
              </p>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>• Anniversaires</li>
                <li>• Mariages & Fiançailles</li>
                <li>• Baptêmes</li>
                <li>• Événements d’entreprise</li>
                <li>• Autres fêtes familiales</li>
              </ul>
            </div>
          </aside>
        </div>
      </div>
    </section>
  )
}
