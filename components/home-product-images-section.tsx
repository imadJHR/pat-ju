import Image from "next/image";

import macaronsImage from "@/public/home-coffret-macarons.jpeg";
import assortmentImage from "@/public/home-assortiment-patisseries.jpeg";

const featuredImages = [
  { src: macaronsImage, alt: "Coffret de macarons Les Jumeaux", label: "Coffret de macarons" },
  { src: assortmentImage, alt: "Assortiment de pâtisseries Les Jumeaux", label: "Assortiment de pâtisseries" },
];

export function HomeProductImagesSection() {
  return (
    <section aria-labelledby="home-product-images-title" className="border-b border-[#b9812f]/25 bg-[#fffaf2] px-5 py-14 sm:px-8 sm:py-20 lg:px-12">
      <div className="mx-auto max-w-[1280px]">
        <h2 id="home-product-images-title" className="lj-display-heading mb-8 font-poppins text-2xl font-bold uppercase text-[#34231a] sm:mb-10 sm:text-3xl">
          Des créations à partager
        </h2>
        <div className="grid gap-5 sm:grid-cols-2 sm:gap-7">
          {featuredImages.map((image) => (
            <figure key={image.label} className="overflow-hidden bg-[#f5ecdf]">
              <div className="relative aspect-[1.05]">
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  className="object-contain mix-blend-multiply"
                  sizes="(max-width: 640px) 100vw, 50vw"
                />
              </div>
              <figcaption className="border-t border-[#b9812f]/25 px-4 py-3 font-poppins text-xs font-semibold uppercase tracking-[0.12em] text-[#654b3c] sm:px-5">
                {image.label}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
