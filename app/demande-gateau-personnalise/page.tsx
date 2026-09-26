import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowDown,
  CalendarCheck,
  Check,
  Info,
  PartyPopper,
  Phone,
} from "@/components/brand-icons";

import { CustomCakeForm } from "@/components/custom-cake-form";
import { AuthGate } from "./auth-gate";
import { BUSINESS_INFO } from "@/data/business";
import customCakeImage from "@/public/a1.jpg";
import { siteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: "Gâteau personnalisé à Casablanca | Les Jumeaux" },
  description: "Faites une demande de gâteau personnalisé auprès de Pâtisserie Les Jumeaux à Casablanca. Indiquez le type souhaité, les détails du design et les informations de votre événement.",
  openGraph: {
    title: "Gâteau personnalisé à Casablanca | Les Jumeaux",
    description: "Transmettez votre demande de gâteau personnalisé à l’équipe Les Jumeaux à Casablanca avec les détails prévus dans le formulaire.",
    type: "website",
    url: siteUrl("/demande-gateau-personnalise"),
    images: [{ url: siteUrl("/a1.jpg"), alt: "Créations pâtissières Les Jumeaux" }],
  },
  alternates: {
    canonical: siteUrl("/demande-gateau-personnalise"),
  },
  twitter: {
    card: "summary_large_image",
    title: "Gâteau personnalisé à Casablanca | Les Jumeaux",
    description: "Transmettez votre demande de gâteau personnalisé à l’équipe Les Jumeaux à Casablanca.",
    images: [siteUrl("/a1.jpg")],
  },
};

const requestSteps = [
  ["01", "Choisissez", "Le style et le nombre d’invités"],
  ["02", "Personnalisez", "Les saveurs, couleurs et détails"],
  ["03", "Recevez", "La confirmation de notre atelier"],
] as const;

export default function CustomCakeRequestPage() {
  return (
    <AuthGate>
      <main className="custom-cake-page min-h-screen bg-[#fffaf2] text-[#34231a]">
        <section className="border-b border-[#b9812f]/30 px-5 py-8 sm:px-8 sm:py-12 lg:px-12 lg:py-16 xl:px-16">
          <div className="mx-auto grid min-w-0 w-full max-w-[1600px] overflow-hidden border border-[#b9812f]/45 bg-[#fffaf2] lg:grid-cols-[44%_56%]">
            <div className="relative min-h-[320px] overflow-hidden bg-[#f1eee9] sm:min-h-[440px] lg:min-h-[610px]">
              <Image
                src={customCakeImage}
                alt="Créations pâtissières personnalisées Les Jumeaux"
                fill
                priority
                className="object-cover object-center transition-transform duration-700 hover:scale-[1.025]"
                sizes="(max-width: 1024px) 100vw, 44vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#34231a]/25 via-transparent to-transparent" />
              <p className="absolute bottom-4 left-4 border border-[#b9812f]/50 bg-[#fffaf2]/95 px-3 py-2 font-poppins text-[9px] font-bold uppercase tracking-[0.16em] text-[#704717] sm:bottom-6 sm:left-6">
                Créations sur mesure
              </p>
            </div>

            <div className="flex min-w-0 flex-col justify-center overflow-hidden p-6 sm:p-10 lg:p-12 xl:p-16">
              <p className="font-poppins text-[10px] font-semibold uppercase tracking-[0.22em] text-[#95672c] sm:text-xs">
                Création sur mesure · Casablanca
              </p>
              <h1 className="mt-5 max-w-4xl break-words font-poppins text-[clamp(2.2rem,7vw,6.6rem)] font-extrabold uppercase leading-[0.88] tracking-[-0.06em] text-[#34231a]">
                Gâteau personnalisé
                <span className="block text-[#b47720]">à Casablanca</span>
              </h1>
              <p className="mt-6 max-w-2xl break-words font-poppins text-sm leading-7 text-[#6f5546] sm:text-base sm:leading-8">
                Décrivez le type de gâteau souhaité, le parfum, le design et les informations utiles sur votre événement. L’équipe Les Jumeaux étudie votre demande avant de confirmer les détails.
              </p>

              <a
                href="#request-form"
                className="mt-8 inline-flex min-h-12 w-fit items-center gap-4 border border-[#34231a] bg-[#34231a] px-5 py-3 font-poppins text-[11px] font-bold uppercase tracking-[0.12em] text-white transition-colors hover:border-[#b47720] hover:bg-[#b47720] sm:px-7"
              >
                Commencer ma demande
                <ArrowDown className="h-4 w-4" />
              </a>

              <div className="mt-9 grid border-t border-[#b9812f]/25 sm:grid-cols-3">
                {requestSteps.map(([number, title, description], index) => (
                  <div
                    key={number}
                    className={`py-4 sm:px-4 sm:py-5 ${
                      index > 0 ? "border-t border-[#b9812f]/25 sm:border-l sm:border-t-0" : ""
                    }`}
                  >
                    <span className="font-poppins text-[10px] font-bold tracking-[0.16em] text-[#b47720]">{number}</span>
                    <p className="mt-1.5 font-poppins text-xs font-bold uppercase tracking-[0.06em] text-[#34231a]">{title}</p>
                    <p className="mt-1 font-poppins text-[10px] leading-4 text-[#806b5e]">{description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="request-form" className="scroll-mt-24 px-5 py-14 sm:px-8 sm:py-20 lg:px-12 lg:py-24 xl:px-16">
          <div className="mx-auto w-full max-w-[1600px]">
            <div className="mb-9 max-w-4xl sm:mb-12">
              <p className="font-poppins text-[10px] font-semibold uppercase tracking-[0.2em] text-[#95672c]">Votre demande</p>
              <h2 className="mt-3 font-poppins text-[clamp(2.2rem,5vw,4.8rem)] font-extrabold uppercase leading-[0.92] tracking-[-0.055em] text-[#34231a]">
                Comment faire votre demande
              </h2>
              <p className="mt-4 max-w-2xl font-poppins text-sm leading-7 text-[#6f5546] sm:text-base">
                Choisissez l’une des options proposées, puis renseignez le nombre d’invités, le parfum souhaité, le message à inscrire si besoin, les détails du design et la date de l’événement. Vous pouvez joindre une image d’inspiration. Les coordonnées servent à transmettre votre demande à l’équipe.
              </p>
            </div>

            <div className="grid items-start gap-5 xl:grid-cols-[minmax(0,1fr)_360px]">
              <CustomCakeForm />

              <aside className="grid gap-4 sm:grid-cols-2 xl:sticky xl:top-24 xl:grid-cols-1">
                <article className="border border-[#b9812f]/45 bg-[#fffaf2] p-5 sm:p-6">
                  <div className="flex h-11 w-11 items-center justify-center border border-[#b9812f]/40 bg-[#ead4af]/30 text-[#a8742a]">
                    <CalendarCheck className="h-5 w-5" />
                  </div>
                  <h3 className="mt-5 font-poppins text-xl font-bold tracking-[-0.025em] text-[#34231a]">Confirmation atelier</h3>
                  <ul className="mt-4 space-y-3 font-poppins text-xs leading-6 text-[#735c4d] sm:text-sm">
                    <li className="flex gap-3"><Check className="mt-1 h-4 w-4 shrink-0 text-[#b47720]" /><span>La demande est transmise à l&apos;équipe Les Jumeaux pour étude.</span></li>
                    <li className="flex gap-3"><Check className="mt-1 h-4 w-4 shrink-0 text-[#b47720]" /><span>Les détails et le prix final sont confirmés après étude.</span></li>
                  </ul>
                </article>

                <article className="border border-[#34231a] bg-[#34231a] p-5 text-white sm:p-6">
                  <PartyPopper className="h-6 w-6 text-[#e4bd72]" />
                  <h3 className="mt-5 font-poppins text-xl font-bold tracking-[-0.025em]">Pour tous vos événements</h3>
                  <p className="mt-3 font-poppins text-xs leading-6 text-white/70 sm:text-sm">
                    Le formulaire propose des options de gâteau de mariage et pièce montée, design personnalisé ou gâteau glacé. Vous pouvez également renseigner un message et les détails de votre événement.
                  </p>
                  <div className="mt-5 border-t border-white/15 pt-4 font-poppins text-[10px] font-semibold uppercase tracking-[0.14em] text-[#e4bd72]">
                    Demande étudiée par l’équipe
                  </div>
                </article>

                <article className="border border-[#b9812f]/45 bg-[#fffaf2] p-5 sm:col-span-2 sm:p-6 xl:col-span-1">
                  <Info className="h-5 w-5 text-[#a8742a]" />
                  <h3 className="mt-4 font-poppins text-lg font-bold text-[#34231a]">Besoin d’aide ?</h3>
                  <p className="mt-2 font-poppins text-xs leading-6 text-[#735c4d] sm:text-sm">Notre équipe peut vous guider avant d’envoyer la demande.</p>
                  <a
                    href={`tel:${BUSINESS_INFO.contact.phone.replace(/\s/g, "")}`}
                    className="mt-5 inline-flex items-center gap-2 border-b border-[#8e6228] pb-1 font-poppins text-[11px] font-bold uppercase tracking-[0.08em] text-[#5c3d1d] transition-colors hover:text-[#b47720]"
                  >
                    <Phone className="h-4 w-4" />
                    {BUSINESS_INFO.contact.phone}
                  </a>
                </article>
              </aside>
            </div>
            <div className="mt-10 flex flex-wrap gap-x-6 gap-y-3 border-t border-[#b9812f]/30 pt-6 font-poppins text-xs font-semibold text-[#5c3d1d]">
              <Link href="/products" className="underline underline-offset-4 hover:text-[#b47720]">Voir le catalogue Les Jumeaux</Link>
              <Link href="/contact" className="underline underline-offset-4 hover:text-[#b47720]">Contacter l’équipe</Link>
            </div>
          </div>
        </section>

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Service",
              name: "Gâteau Personnalisé",
              description:
                "Formulaire de demande de gâteau personnalisé auprès de Pâtisserie Les Jumeaux à Casablanca.",
              provider: { "@id": `${siteUrl("/")}#organization` },
              serviceType: "Gâteau Personnalisé",
              areaServed: { "@type": "City", name: "Casablanca" },
            }),
          }}
        />
      </main>
    </AuthGate>
  );
}
