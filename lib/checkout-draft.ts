import { BUSINESS_INFO, SHIPPING_CONFIG } from "@/data/business";
import type { CartItem } from "@/hooks/use-cart";

export const orderChat = "https://wa.me/212603160046";

export function localSlot(now: Date) {
  const parts = new Intl.DateTimeFormat("sv-SE", {
    timeZone: "Africa/Casablanca", year: "numeric", month: "2-digit", day: "2-digit",
    hour: "2-digit", minute: "2-digit", hourCycle: "h23",
  });
  return parts.format(now).replace(" ", "T");
}

type DraftItem = Pick<CartItem, "quantity" | "unit" | "price"> & {
  name: string | { fr?: string; ar?: string; en?: string };
};



export function customerDetails(data: FormData, now: Date) {
  const value = (key: string) => String(data.get(key) ?? "").trim().replace(/\s+/g, " ");
  const first = value("firstName");
  const last = value("lastName");
  if (![first, last].every(part => /\p{L}/u.test(part) && part.length <= 60))
    throw new Error("Indiquez votre prénom et votre nom.");
  const phone = value("phone").replace(/[ .()-]/g, "").replace(/^00/, "+");
  if (!/^(?:(?:0|\+212)[5-7]\d{8}|\+(?!212)[1-9]\d{7,14})$/.test(phone))
    throw new Error("Vérifiez le téléphone. Utilisez un numéro marocain ou ajoutez l’indicatif international.");
  const mode = value("mode");
  const shop = BUSINESS_INFO.locations.find(location => location.number === mode);
  if (!shop && mode !== "delivery") throw new Error("Choisissez un point de retrait.");
  const address = value("address");
  const city = value("city");
  if (!shop && (address.length < 5 || city.length < 2))
    throw new Error("Complétez l’adresse et la ville de livraison.");
  const slot = value("slot");
  validateSlot(slot, now);
  const [day, time] = slot.split("T");
  const notes = value("notes");
  const lines = [
    "Client • " + first + " " + last,
    "Téléphone • " + phone,
    !shop && "Adresse • " + address + ", " + city,
    notes && "Notes • " + notes,
  ].filter(Boolean).join("\n");
  const fulfillment = shop ? "Retrait • " + shop.address : "Livraison à domicile";
  return { mode, slot, lines, fulfillment, timeLabel: day.split("-").reverse().join("/") + " à " + time };
}

function validateSlot(slot: string, now: Date) {
  const stamp = Date.parse(slot + ":00Z");
  if (!Number.isFinite(stamp) || new Date(stamp).toISOString().slice(0, 16) !== slot || slot <= localSlot(now))
    throw new Error("Choisissez un créneau futur, à l’heure du Maroc.");
}

export function messageDraft(message: string) {
  const link = orderChat + "?text=" + encodeURIComponent(message);
  return { message, link: link.length <= 1900 ? link : null };
}

export function draftOrder(items: DraftItem[],
  mode: string, slot: string, reference: string, now: Date, customerLines: string) {
  const shop = BUSINESS_INFO.locations.find(location => location.number === mode);
  if (!shop && mode !== "delivery") throw new Error("Choisissez un point de retrait.");
  if (!items.length) throw new Error("Votre panier est vide.");
  validateSlot(slot, now);
  const previous = /^ORD-\d{13}$/.test(reference);
  if (!previous && !/^LJ-\d{8}-[A-F0-9]{6}$/.test(reference)) throw new Error("Référence invalide.");
  let sum = 0;
  const lines = items.map(({ name, price, quantity, unit }) => {
    if (!Number.isFinite(price) || price < 0 || !Number.isFinite(quantity) || quantity <= 0 ||
      (unit !== "kg" && unit !== "piece") || (unit === "piece" && !Number.isInteger(quantity)))
      throw new Error("Vérifiez les quantités du panier.");
    const raw = typeof name === "string" ? name : name?.fr || name?.ar || name?.en;
    const label = typeof raw === "string" ? raw.replace(/\s+/g, " ").trim() : "";
    if (!label) throw new Error("Vérifiez les articles du panier.");
    sum += price * quantity;
    return "• " + label + " × " + quantity + (unit === "kg" ? " kg" : " pièce(s)") + " — " + (price * quantity).toFixed(2) + " MAD";
  });
  const subtotal = Number(sum.toFixed(2));
  if (!Number.isFinite(subtotal)) throw new Error("Montant invalide.");
  const fee = shop || subtotal >= SHIPPING_CONFIG.freeThreshold ? 0 : SHIPPING_CONFIG.fee;
  const [day, time] = slot.split("T");
  const message = [
    previous ? "Bonjour, merci de vérifier si ma demande a déjà été reçue avant de la traiter." : "Bonjour Les Jumeaux, je souhaite commander.",
    "Réf. " + reference, customerLines, ...lines,
    shop ? "Retrait • " + shop.address : "Livraison • " + fee + " MAD",
    "Créneau souhaité • " + day.split("-").reverse().join("/") + " à " + time,
    "Total estimé • " + (subtotal + fee).toFixed(2) + " MAD",
    "Pouvez-vous confirmer la disponibilité, le créneau et le montant ?",
  ].join("\n");
  return messageDraft(message);
}
