// Public facts extracted from the existing contact/footer and checkout UI.
// Keep secrets out of this module: it is also shared by client components.
export const SHIPPING_CONFIG = { fee: 30, freeThreshold: 500, currency: "MAD" } as const;

export const BUSINESS_INFO = {
  name: "Pâtisserie Les Jumeaux",
  website: "https://www.lesjumeaux.ma",
  contact: {
    phone: "+212 607 062 207",
    phone2: "+212 522 581 023",
    whatsapp: "0666890902",
    email: "contact@lesjumeaux.ma",
    address: "Lot. Elfath 2 - N° 115 - Florida Sidi Maarouf, Casablanca, Maroc",
  },
  locations: [
    {
      number: "01",
      name: "Pâtisserie Les Jumeaux — Florida",
      area: "Florida · Casablanca",
      address: "Lot. Elfath 2 - N° 115 - Florida Sidi Maarouf, Casablanca, Maroc",
      mapUrl: "https://maps.app.goo.gl/BjBgJdZ1BNc6FM1V7",
      staticMapUrl: "https://static-maps.yandex.ru/1.x/?ll=-7.6503913,33.538198&z=14&l=map&size=600,300&pt=-7.6503913,33.538198,pm2rdm",
    },
    {
      number: "02",
      name: "Boulangerie Pâtisserie Les Jumeaux",
      area: "Casablanca",
      address: "Casablanca, Maroc",
      mapUrl: "https://maps.app.goo.gl/BDEUUKjzfTjRXV3j9",
      staticMapUrl: "https://static-maps.yandex.ru/1.x/?ll=-7.6492765,33.5284211&z=14&l=map&size=600,300&pt=-7.6492765,33.5284211,pm2rdm",
    },
    {
      number: "03",
      name: "Pâtisserie Les Jumeaux — Aïn Sebaâ",
      area: "Ibno Badis · Aïn Sebaâ",
      address: "Ibno Badis, Aïn Sebaâ, Casablanca, Maroc",
      mapUrl: "https://maps.app.goo.gl/UcyLTACgq87Qssu18",
      staticMapUrl: "https://static-maps.yandex.ru/1.x/?ll=-7.539925,33.6131528&z=14&l=map&size=600,300&pt=-7.539925,33.6131528,pm2rdm",
    },
    {
      number: "04",
      name: "Les Jumeaux — Boulangerie & Pâtisserie",
      area: "Casablanca",
      address: "Casablanca, Maroc",
      mapUrl: "https://maps.app.goo.gl/Dv9FfkAxo4EF3UjY7",
      staticMapUrl: "https://static-maps.yandex.ru/1.x/?ll=-7.536432,33.6027549&z=14&l=map&size=600,300&pt=-7.536432,33.6027549,pm2rdm",
    },
  ],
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
    recruitmentUrl: "https://www.lesjumeaux.ma/recrutement",
    process: "Choisir les produits, ajouter au panier, se connecter avec un compte vérifié, renseigner la livraison, envoyer la commande. Confirmation finale par l’équipe sur WhatsApp.",
    whatsappDraftOnly: true,
  },
} as const;
