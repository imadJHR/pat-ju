import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight, ChefHat, Croissant, ShoppingBag } from "@/components/brand-icons";
import RecruitmentForm from "./recruitment-form";
import { RECRUITMENT_EMAIL } from "@/lib/recruitment-options";
import { AuthGate } from "@/app/demande-gateau-personnalise/auth-gate";
import { SITE_URL, siteUrl } from "@/lib/site";

const url = siteUrl("/recrutement");
const title = "Recrutement pâtisserie Casablanca | Les Jumeaux";
const description = "Candidatez spontanément auprès de Pâtisserie Les Jumeaux à Casablanca pour les domaines proposés : pâtisserie, boulangerie ou vente. Aucune offre ouverte n’est annoncée sur cette page.";
export const metadata: Metadata = {
  title: { absolute: title }, description,
  alternates: { canonical: url },
  openGraph: { title, description, url, type: "website", locale: "fr_MA", siteName: "Pâtisserie Les Jumeaux", images: [{ url: "/recrutement/opengraph-image", width: 1200, height: 630, alt: "Rejoignez Les Jumeaux — Recrutement à Casablanca" }] },
  twitter: { card: "summary_large_image", title, description, images: ["/recrutement/opengraph-image"] },
};

const faqs = [
  ["Comment postuler chez Les Jumeaux ?", "Complétez le formulaire avec vos coordonnées, le domaine qui vous intéresse et votre disponibilité, puis joignez votre CV au format PDF. Vous pouvez aussi envoyer votre candidature à recrutement@lesjumeaux.ma."],
  ["Puis-je envoyer une candidature sans expérience ?", "Oui. Choisissez « Débutant / première expérience » et présentez votre formation, vos compétences ou votre motivation. Votre candidature sera étudiée selon les besoins de l’équipe."],
  ["Ces domaines correspondent-ils à des postes ouverts ?", "Cette page recueille les candidatures spontanées. Les domaines présentés vous permettent d’indiquer votre intérêt ; ils ne constituent pas une liste d’offres d’emploi ouvertes."],
  ["Quel format utiliser pour mon CV ?", "Joignez un seul fichier PDF de 3 Mo maximum. Vérifiez que vos coordonnées sont à jour et que le document est lisible avant l’envoi."],
  ["Que se passe-t-il après l’envoi ?", "Une confirmation s’affiche lorsque votre candidature a été transmise par email à notre équipe. Si votre profil correspond à un besoin, nous vous contacterons. Aucun délai de réponse n’est garanti."],
];

export default function RecruitmentPage() {
  const structuredData = {
    "@context": "https://schema.org", "@graph": [
      { "@type": "WebPage", "@id": `${url}#page`, url, name: title, description, inLanguage: "fr-MA", about: { "@type": "Organization", name: "Pâtisserie Les Jumeaux", url: SITE_URL } },
      { "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Accueil", item: SITE_URL }, { "@type": "ListItem", position: 2, name: "Recrutement", item: url }] },
    ],
  };
  return (
    <AuthGate variant="recruitment">
    <div className="overflow-hidden bg-[#fffaf2] font-poppins text-[#34231a]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />
      <nav aria-label="Fil d’Ariane" className="border-b border-[#b9812f]/30 px-5 py-4 text-[10px] font-semibold uppercase tracking-[0.14em] sm:px-8 lg:px-16"><div className="mx-auto flex max-w-[1472px] gap-3"><Link href="/" className="text-[#806b5e] hover:text-[#34231a]">Accueil</Link><span aria-hidden="true">/</span><span aria-current="page">Recrutement</span></div></nav>
      <section className="border-b border-[#b9812f]/30 px-5 py-10 sm:px-8 sm:py-16 lg:px-16">
        <div className="mx-auto grid max-w-[1472px] border border-[#b9812f]/40 lg:grid-cols-[1.3fr_1fr]">
          <div className="flex flex-col justify-between p-6 sm:p-10 lg:p-12">
            <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#94621c]">Recrutement · Casablanca</p>
            <h1 className="my-10 text-[clamp(2.65rem,5.5vw,6rem)] font-extrabold uppercase leading-[0.96] tracking-[-0.065em]">Rejoindre{" "}<span className="text-[#b9812f]">Les Jumeaux</span>{" "}à Casablanca</h1>
            <p className="max-w-lg text-sm leading-7 text-[#735c4d]">La page recueille des candidatures spontanées pour les domaines de la pâtisserie, de la boulangerie et de la vente. Elle ne présente pas d’offres d’emploi actuellement ouvertes.</p>
            <a href="#candidature" className="mt-8 inline-flex min-h-12 items-center justify-between gap-8 self-start bg-[#34231a] px-6 py-4 text-[11px] font-bold uppercase tracking-[0.12em] text-white transition-colors hover:bg-[#8c5c1c]">Déposer mon CV <ArrowDown size={16} /></a>
          </div>
          <div className="relative min-h-[320px] border-t border-[#b9812f]/30 sm:min-h-[420px] lg:border-l lg:border-t-0">
            <Image src="/a1.jpg" alt="Pâtisseries et millefeuilles Les Jumeaux" fill priority sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#24170f]/95 to-transparent px-6 pb-8 pt-24 text-[#fffaf2] sm:px-10"><p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#efd49b]">Pâtisserie Les Jumeaux · Casablanca</p><p className="mt-3 text-2xl font-semibold tracking-[-0.04em]">Le goût du travail bien fait.</p></div>
          </div>
        </div>
      </section>
      <section className="px-5 py-14 sm:px-8 lg:px-16">
        <div className="mx-auto max-w-[1472px]">
          <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#94621c]">Quel est votre savoir-faire ?</p>
          <h2 className="mt-3 text-3xl font-extrabold uppercase tracking-[-0.04em] sm:text-4xl">À chacun son métier.</h2>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-[#735c4d]">Pâtisserie, boulangerie, vente : indiquez le domaine dans lequel vous souhaitez travailler. Nous accueillons ici vos candidatures spontanées, selon les besoins de l’équipe.</p>
          <div className="mt-8 grid gap-4 md:grid-cols-3">{[
            { icon: ChefHat, title: "Pâtisserie", text: "Le goût des belles créations, la précision du geste et le soin des finitions." },
            { icon: Croissant, title: "Boulangerie", text: "Un intérêt pour les pâtes, la viennoiserie et les différentes étapes de fabrication." },
            { icon: ShoppingBag, title: "Vente & accueil", text: "L’écoute, le conseil et l’envie d’offrir une expérience attentionnée à chaque client." },
          ].map(({ icon: Icon, title: heading, text }, index) => <article key={heading} className="flex flex-col border border-[#b9812f]/40 p-6 sm:p-8"><div className="flex items-start justify-between"><span className="grid h-11 w-11 place-items-center border border-[#b9812f]/40 text-[#94621c]"><Icon size={20} /></span><span className="text-[10px] font-bold text-[#94621c]">0{index + 1}</span></div><h3 className="mt-8 text-xl font-bold tracking-[-0.03em]">{heading}</h3><p className="mt-3 text-sm leading-7 text-[#735c4d]">{text}</p></article>)}</div>
        </div>
      </section>
      <section id="candidature" className="scroll-mt-24 border-y border-[#b9812f]/30 px-5 py-14 sm:px-8 lg:px-16">
        <div className="mx-auto grid max-w-[1472px] border border-[#b9812f]/40 lg:grid-cols-[.8fr_1.5fr]">
          <aside className="bg-[#34231a] p-6 text-[#fffaf2] sm:p-10 lg:p-12">
            <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#efd49b]">Candidature spontanée</p>
            <h2 className="mt-6 text-4xl font-extrabold uppercase leading-none tracking-[-0.05em] sm:text-5xl">Faisons<br />connaissance.</h2>
            <p className="mt-6 text-sm leading-7 text-[#e1cbb9]">Présentez-vous en quelques mots et partagez votre CV. Votre candidature sera transmise directement à notre équipe recrutement.</p>
            <ol className="mt-10 divide-y divide-[#efd49b]/25 border-y border-[#efd49b]/25">{["Complétez votre profil", "Joignez votre CV en PDF", "Envoyez votre candidature"].map((step, index) => <li key={step} className="flex items-center gap-4 py-5 text-sm"><span className="text-[10px] text-[#efd49b]">0{index + 1}</span>{step}</li>)}</ol>
            <p className="mt-10 text-xs leading-6 text-[#e1cbb9]">Vous préférez nous écrire directement ?</p>
            <a href={`mailto:${RECRUITMENT_EMAIL}`} className="mt-3 flex items-center gap-3 text-sm text-[#efd49b] underline underline-offset-4"><span className="min-w-0 break-all">{RECRUITMENT_EMAIL}</span><ArrowUpRight size={16} className="shrink-0" /></a>
          </aside>
          <div className="min-w-0 bg-white"><RecruitmentForm /></div>
        </div>
      </section>
      <section className="px-5 py-14 sm:px-8 sm:py-20 lg:px-16"><div className="mx-auto grid max-w-[1472px] gap-10 lg:grid-cols-[.8fr_1.5fr]"><div><p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#94621c]">Avant de postuler</p><h2 className="mt-4 text-3xl font-extrabold uppercase leading-tight tracking-[-0.04em]">Vos questions,<br />nos réponses.</h2><Link href="/contact" className="mt-6 inline-flex items-center gap-3 border-b border-[#b9812f] pb-2 text-xs font-bold uppercase tracking-wider">Nos boutiques <ArrowUpRight size={14} /></Link></div><div className="divide-y divide-[#b9812f]/30 border-y border-[#b9812f]/30">{faqs.map(([question, answer]) => <details key={question} className="group py-5"><summary className="cursor-pointer text-sm font-semibold leading-6 marker:text-[#94621c]">{question}</summary><p className="mt-4 max-w-2xl text-sm leading-7 text-[#735c4d]">{answer}</p></details>)}</div></div></section>
    </div>
    </AuthGate>
  );
}
