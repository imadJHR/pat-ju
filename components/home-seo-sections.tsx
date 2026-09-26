import Link from "next/link";
import { BUSINESS_INFO } from "@/data/business";

const primaryLocation = BUSINESS_INFO.locations[0];

export function HomeSeoSections() {
  return (
    <div className="bg-[#fffaf2] text-[#34231a]">
      <section className="border-b border-[#b9812f]/30 px-5 py-12 sm:px-8 sm:py-16 lg:px-12 xl:px-16">
        <div className="mx-auto grid max-w-[1280px] gap-5 md:grid-cols-[.75fr_1.25fr] md:gap-12">
          <h2 className="font-poppins text-2xl font-extrabold uppercase leading-tight sm:text-3xl">Découvrez l’univers Les Jumeaux</h2>
          <div className="space-y-4 font-poppins text-sm leading-7 text-[#735c4d]">
            <p>Pâtisserie Les Jumeaux propose un catalogue organisé autour de plusieurs catégories : pâtisseries, pâtisseries Beldi, viennoiseries, boulangerie et créations salées. Ces catégories permettent de parcourir l’offre telle qu’elle est présentée, sans supposer une composition ou une recette qui ne serait pas confirmée.</p>
            <p>Les gâteaux et autres références sont présentés dans le catalogue avec les informations actuellement disponibles pour chaque produit. Lorsque vous cherchez un type précis, utilisez la recherche et les filtres de catégorie pour consulter les fiches correspondantes. Les noms de catégories servent à vous orienter ; les caractéristiques particulières sont à lire sur les fiches correspondantes.</p>
          </div>
        </div>
      </section>

      <section className="border-b border-[#b9812f]/30 bg-[#f8eee2] px-5 py-12 sm:px-8 sm:py-16 lg:px-12 xl:px-16">
        <div className="mx-auto grid max-w-[1280px] gap-5 md:grid-cols-[.75fr_1.25fr] md:gap-12">
          <h2 className="font-poppins text-2xl font-extrabold uppercase leading-tight sm:text-3xl">Nos créations à découvrir</h2>
          <div className="space-y-4 font-poppins text-sm leading-7 text-[#735c4d]">
            <p>Le catalogue rassemble des familles de produits différentes, de la pâtisserie aux références de boulangerie. Consultez les fiches pour connaître les informations affichées et choisir ce qui correspond à votre recherche. Les descriptions et ingrédients restent propres à chaque fiche. Le catalogue permet aussi de filtrer les références selon leur catégorie et d’explorer les produits disponibles sur le site.</p>
            <Link href="/products" className="inline-flex min-h-11 items-center border-b border-[#34231a] font-poppins text-xs font-bold uppercase tracking-[0.08em] text-[#34231a] hover:text-[#8e6228]">Parcourir le catalogue Les Jumeaux</Link>
          </div>
        </div>
      </section>

      <section className="border-b border-[#b9812f]/30 px-5 py-12 sm:px-8 sm:py-16 lg:px-12 xl:px-16">
        <div className="mx-auto grid max-w-[1280px] gap-5 md:grid-cols-[.75fr_1.25fr] md:gap-12">
          <h2 className="font-poppins text-2xl font-extrabold uppercase leading-tight sm:text-3xl">Un gâteau personnalisé pour votre événement</h2>
          <div className="space-y-4 font-poppins text-sm leading-7 text-[#735c4d]">
            <p>Le formulaire de demande permet de choisir un type de gâteau, d’indiquer le nombre d’invités, le parfum souhaité, un message éventuel et les détails du design. Il recueille aussi la date de l’événement et vos coordonnées afin que l’équipe puisse étudier la demande. Une image d’inspiration peut être jointe en option pour préciser le style recherché.</p>
            <p>La demande est transmise pour examen ; les détails et le prix sont confirmés après étude. Le formulaire propose notamment les options mariage et pièce montée, design personnalisé et gâteau glacé. Les possibilités finales sont à confirmer avec l’équipe.</p>
            <Link href="/demande-gateau-personnalise" className="inline-flex min-h-11 items-center border-b border-[#34231a] font-poppins text-xs font-bold uppercase tracking-[0.08em] text-[#34231a] hover:text-[#8e6228]">Faire une demande de gâteau</Link>
          </div>
        </div>
      </section>

      <section className="px-5 py-12 sm:px-8 sm:py-16 lg:px-12 xl:px-16">
        <div className="mx-auto grid max-w-[1280px] gap-5 md:grid-cols-[.75fr_1.25fr] md:gap-12">
          <h2 className="font-poppins text-2xl font-extrabold uppercase leading-tight sm:text-3xl">Retrouvez Les Jumeaux à Casablanca</h2>
          <div className="space-y-4 font-poppins text-sm leading-7 text-[#735c4d]">
            <p>Les informations pratiques du site répertorient des points Les Jumeaux à Casablanca. L’adresse indiquée pour Florida est {primaryLocation.address}. Les autres fiches de localisation sont consultables telles qu’elles sont publiées ; lorsqu’une adresse est indiquée de façon générale, nous ne la précisons pas davantage. La page Contact présente les numéros disponibles, les liens de carte et les indications reprises pour chaque point.</p>
            <p>La page Contact regroupe les coordonnées disponibles et les liens cartographiques associés aux lieux répertoriés. Vérifiez l’adresse correspondant à votre destination avant de vous déplacer.</p>
            <Link href="/contact" className="inline-flex min-h-11 items-center border-b border-[#34231a] font-poppins text-xs font-bold uppercase tracking-[0.08em] text-[#34231a] hover:text-[#8e6228]">Consulter les adresses et coordonnées</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
