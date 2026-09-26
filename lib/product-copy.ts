export function isKnownGenericProductDescription(description: string): boolean {
  const normalized = description
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim()
    .toLowerCase();

  return normalized.startsWith("patisserie delicate en forme de fleur");
}

export function getPublicProductDescription(description: string): string {
  return isKnownGenericProductDescription(description) ? "" : description.trim();
}

export function getProductMetaDescription(product: {
  id: string;
  name: string;
  category: string;
  price: number;
  unit?: "kg" | "piece";
}): string {
  const format = product.unit ? ` Prix : ${product.price} MAD/${product.unit === "kg" ? "kg" : "pièce"}.` : ` Prix : ${product.price} MAD.`;
  const endings = [
    " Consultez la fiche et ajoutez ce produit au panier.",
    " Retrouvez son prix et les informations du catalogue sur sa fiche.",
    " Consultez les informations disponibles et commandez en ligne.",
    " Découvrez sa fiche produit et poursuivez votre commande en ligne.",
  ];
  const variant = Number.parseInt(product.id, 10);
  return `${product.name} - ${product.category}.${format}${endings[Number.isFinite(variant) ? variant % endings.length : 0]}`;
}
