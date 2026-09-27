// Public facts extracted from the existing contact/footer and checkout UI.
// Keep secrets out of this module: it is also shared by client components.
import { SITE_URL } from "@/lib/site";

export const SHIPPING_CONFIG = { fee: 30, freeThreshold: 500, currency: "MAD" } as const;

const locations = [
  {
    number: "01",
    name: "Pâtisserie Les Jumeaux — Florida",
    area: "Florida · Casablanca",
    address: "Lot. Elfath 2 - N° 115 - Florida Sidi Maarouf, Casablanca, Maroc",
    postalAddress: {
      streetAddress: "Lot. Elfath 2 - N° 115 - Florida Sidi Maarouf",
      addressLocality: "Casablanca",
      addressCountry: "MA",
    },
    phone: "+212 522 581 023",
    openingHours: [
      { label: "Lundi - dimanche", days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"], opens: "06:00", closes: "21:30" },
    ],
    mapUrl: "https://maps.app.goo.gl/BjBgJdZ1BNc6FM1V7",
    staticMapUrl: "https://static-maps.yandex.ru/1.x/?ll=-7.6503913,33.538198&z=14&l=map&size=600,300&pt=-7.6503913,33.538198,pm2rdm",
  },
  {
    number: "02",
    name: "Boulangerie Pâtisserie Les Jumeaux",
    area: "Casablanca",
    address: "P3007, Casablanca · Plus Code G9H2+979",
    postalAddress: {
      streetAddress: "P3007",
      addressLocality: "Casablanca",
      addressCountry: "MA",
    },
    plusCode: "G9H2+979",
    phone: "+212 600 370 500",
    openingHours: [
      { label: "Lundi - dimanche", days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"], opens: "06:30", closes: "21:30" },
    ],
    mapUrl: "https://maps.app.goo.gl/BDEUUKjzfTjRXV3j9",
    staticMapUrl: "https://static-maps.yandex.ru/1.x/?ll=-7.6492765,33.5284211&z=14&l=map&size=600,300&pt=-7.6492765,33.5284211,pm2rdm",
  },
  {
    number: "03",
    name: "Pâtisserie Les Jumeaux — Aïn Sebaâ",
    area: "Ibno Badis · Aïn Sebaâ",
    address: "Ibno Badis, Aïn Sebaâ, JF76+728, Casablanca 20250",
    postalAddress: {
      addressLocality: "Casablanca",
      postalCode: "20250",
      addressCountry: "MA",
    },
    plusCode: "JF76+728",
    phone: "+212 522 352 157",
    openingHours: [
      { label: "Lundi - dimanche", days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"], opens: "06:00", closes: "22:00" },
    ],
    mapUrl: "https://maps.app.goo.gl/UcyLTACgq87Qssu18",
    staticMapUrl: "https://static-maps.yandex.ru/1.x/?ll=-7.539925,33.6131528&z=14&l=map&size=600,300&pt=-7.539925,33.6131528,pm2rdm",
  },
  {
    number: "04",
    name: "Les Jumeaux — Boulangerie & Pâtisserie",
    area: "Casablanca",
    address: "63 Av. Khaled Ibnou Al Oualid, Casablanca 20250, Maroc",
    postalAddress: {
      streetAddress: "63 Av. Khaled Ibnou Al Oualid",
      addressLocality: "Casablanca",
      postalCode: "20250",
      addressCountry: "MA",
    },
    phone: "+212 522 359 990",
    openingHours: [
      { label: "Lundi - samedi", days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"], opens: "06:00", closes: "22:00" },
      { label: "Dimanche", days: ["Sunday"], opens: "07:00", closes: "22:00" },
    ],
    mapUrl: "https://maps.app.goo.gl/Dv9FfkAxo4EF3UjY7",
    staticMapUrl: "https://static-maps.yandex.ru/1.x/?ll=-7.536432,33.6027549&z=14&l=map&size=600,300&pt=-7.536432,33.6027549,pm2rdm",
  },
] as const;

export const BUSINESS_INFO = {
  name: "Pâtisserie Les Jumeaux",
  website: SITE_URL,
  contact: {
    phone: "+212 607 062 207",
    phone2: locations[0].phone,
    whatsapp: "0666890902",
    email: "contact@lesjumeaux.ma",
    address: locations[0].address,
  },
  locations,
  delivery: {
    available: true,
    zones: null, // The checkout accepts a city, but no supported zones are specified.
    ...SHIPPING_CONFIG,
    timing: null,
  },
  paymentMethods: ["Paiement à la livraison (COD)"],
  pickupAvailable: null, // Collect a preference; do not promise pickup is confirmed.
  ordering: {
    catalogUrl: `${SITE_URL}/products`,
    checkoutUrl: `${SITE_URL}/checkout`,
    customCakeUrl: `${SITE_URL}/demande-gateau-personnalise`,
    recruitmentUrl: `${SITE_URL}/recrutement`,
    process: "Choisir les produits, ajouter au panier, se connecter avec un compte vérifié, renseigner la livraison, envoyer la commande. Confirmation finale par l’équipe sur WhatsApp.",
    whatsappDraftOnly: true,
  },
} as const;
