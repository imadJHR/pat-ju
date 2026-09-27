import Link from "next/link";

export function HomeSeoSections() {
  return (
    <div className="bg-[#fffaf2] text-[#34231a]">
      <section className="border-b border-[#b9812f]/30 px-5 py-12 sm:px-8 sm:py-16 lg:px-12 xl:px-16">
        <div className="mx-auto grid max-w-[1280px] gap-5 md:grid-cols-[.75fr_1.25fr] md:gap-12">
          <h2 className="font-poppins text-2xl font-extrabold uppercase leading-tight sm:text-3xl">Découvrez l’univers Les Jumeaux</h2>
          <div className="space-y-4 font-poppins text-sm leading-7 text-[#735c4d]">
            <p>Pâtisserie Les Jumeaux propose à Casablanca des pâtisseries, des gâteaux, des spécialités Beldi, des viennoiseries, des produits de boulangerie et des créations salées.</p>
            <p>Parcourez les catégories et consultez les fiches produits pour découvrir les informations disponibles.</p>
          </div>
        </div>
      </section>

      <section className="border-b border-[#b9812f]/30 bg-[#f8eee2] px-5 py-12 sm:px-8 sm:py-16 lg:px-12 xl:px-16">
        <div className="mx-auto grid max-w-[1280px] gap-5 md:grid-cols-[.75fr_1.25fr] md:gap-12">
          <h2 className="font-poppins text-2xl font-extrabold uppercase leading-tight sm:text-3xl">Nos créations à découvrir</h2>
          <div className="space-y-4 font-poppins text-sm leading-7 text-[#735c4d]">
            <p>Parcourez directement les familles de produits du catalogue.</p>
            <nav aria-label="Catégories de produits" className="flex flex-wrap gap-x-4 gap-y-2 font-poppins text-sm leading-6 text-[#34231a]">
              <Link href="/products/patisseries" className="underline decoration-[#b9812f]/50 underline-offset-4 hover:text-[#8e6228]">Pâtisseries et gâteaux</Link>
              <Link href="/products/beldi" className="underline decoration-[#b9812f]/50 underline-offset-4 hover:text-[#8e6228]">Pâtisseries beldi</Link>
              <Link href="/products/viennoiserie" className="underline decoration-[#b9812f]/50 underline-offset-4 hover:text-[#8e6228]">Viennoiseries</Link>
              <Link href="/products/boulangerie" className="underline decoration-[#b9812f]/50 underline-offset-4 hover:text-[#8e6228]">Pains et boulangerie</Link>
            </nav>
            <Link href="/products" className="inline-flex min-h-11 items-center border-b border-[#34231a] font-poppins text-xs font-bold uppercase tracking-[0.08em] text-[#34231a] hover:text-[#8e6228]">Parcourir le catalogue Les Jumeaux</Link>
          </div>
        </div>
      </section>

      <section className="border-b border-[#b9812f]/30 px-5 py-12 sm:px-8 sm:py-16 lg:px-12 xl:px-16">
        <div className="mx-auto grid max-w-[1280px] gap-5 md:grid-cols-[.75fr_1.25fr] md:gap-12">
          <h2 className="font-poppins text-2xl font-extrabold uppercase leading-tight sm:text-3xl">Un gâteau personnalisé pour votre événement</h2>
          <div className="space-y-4 font-poppins text-sm leading-7 text-[#735c4d]">
            <p>Décrivez votre projet, la date et le nombre d’invités dans le formulaire. Vous pouvez préciser le parfum et le décor souhaités, puis joindre une image d’inspiration.</p>
            <p>Après étude de la demande, l’équipe confirme les détails et le prix.</p>
            <Link href="/demande-gateau-personnalise" className="inline-flex min-h-11 items-center border-b border-[#34231a] font-poppins text-xs font-bold uppercase tracking-[0.08em] text-[#34231a] hover:text-[#8e6228]">Faire une demande de gâteau</Link>
          </div>
        </div>
      </section>

      <section className="px-5 py-12 sm:px-8 sm:py-16 lg:px-12 xl:px-16">
        <div className="mx-auto grid max-w-[1280px] gap-5 md:grid-cols-[.75fr_1.25fr] md:gap-12">
          <h2 className="font-poppins text-2xl font-extrabold uppercase leading-tight sm:text-3xl">Retrouvez Les Jumeaux à Casablanca</h2>
          <div className="space-y-4 font-poppins text-sm leading-7 text-[#735c4d]">
            <p>Les Jumeaux répertorie plusieurs points de présence à Casablanca, dont Florida et Aïn Sebaâ. Consultez la page Contact pour les informations publiées et les cartes correspondantes.</p>
            <p>Les coordonnées et les adresses disponibles sont réunies sur la page Contact.</p>
            <Link href="/contact" className="inline-flex min-h-11 items-center border-b border-[#34231a] font-poppins text-xs font-bold uppercase tracking-[0.08em] text-[#34231a] hover:text-[#8e6228]">Consulter les adresses et coordonnées</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
