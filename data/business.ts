// Public facts extracted from the existing contact/footer and checkout UI.
// Keep secrets out of this module: it is also shared by client components.
export const SHIPPING_CONFIG = { fee: 30, freeThreshold: 500, currency: "MAD" } as const;

export const BUSINESS_INFO = {
  name: "Pâtisserie Les Jumeaux",
  website: "https://www.lesjumeaux.ma",
  contact: {
    phone: "+212 607 062 207",
    phone2: "+212 522 581 023",
    email: "contact@lesjumeaux.ma",
    address: "Lot. Elfath 2 - N° 115 - Florida Sidi Maarouf, Casablanca, Maroc",
  },
  openingHours: {
    weekdays: "8:00 - 20:00",
    saturday: "9:00 - 21:00",
    sunday: "10:00 - 18:00",
  },
  delivery: {
    available: true,
    zones: null, // The checkout accepts a city, but no supported zones are specified.
    ...SHIPPING_CONFIG,
    timing: null,
  },
  paymentMethods: ["Paiement à la livraison (COD)"],
  pickupAvailable: null, // Collect a preference; do not promise pickup is confirmed.
  ordering: {
    catalogUrl: "https://www.lesjumeaux.ma/products",
    checkoutUrl: "https://www.lesjumeaux.ma/checkout",
    customCakeUrl: "https://www.lesjumeaux.ma/demande-gateau-personnalise",
    process: "Choisir les produits, ajouter au panier, se connecter avec un compte vérifié, renseigner la livraison, envoyer la commande. Confirmation finale par l’équipe sur WhatsApp.",
    whatsappDraftOnly: true,
  },
} as const;
