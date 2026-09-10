import "server-only";
import { BUSINESS_INFO } from "@/data/business";
import type { CatalogProduct } from "./catalog";
import { normalize, type Language } from "./language";

export interface OrderDraft {
  active: boolean;
  productId?: string;
  quantity?: number;
  customerName?: string;
  fulfillment?: "delivery" | "pickup";
  city?: string;
  address?: string;
}

export interface OrderPatch {
  intent: boolean;
  cancel: boolean;
  productId: string | null;
  quantity: number | null;
  customerName: string | null;
  fulfillment: "delivery" | "pickup" | null;
  city: string | null;
  address: string | null;
}

export function hasOrderIntent(message: string): boolean {
  return /\b(ncommandi|je (?:veux|voudrais|souhaite) (?:commander|acheter)|i (?:want|would like) to (?:order|buy))\b|بغيت نطلب|اريد.*طلب|بغيت نشري/.test(normalize(message));
}

export function updateOrderDraft(previous: OrderDraft, patch: OrderPatch, message: string, products: CatalogProduct[]): OrderDraft {
  if (patch.cancel) return { active: false };
  const next = { ...previous, active: previous.active || patch.intent || hasOrderIntent(message) };
  if (!next.active) return next;
  const product = products.find(item => item.id === patch.productId && item.inStock);
  if (product) {
    if (next.productId !== product.id) delete next.quantity;
    next.productId = product.id;
  }
  const selected = products.find(item => item.id === next.productId);
  if (patch.quantity !== null && selected) {
    const step = selected.quantityStep ?? (selected.unit === "kg" ? 0.5 : 1);
    const quantity = patch.quantity;
    if (Number.isFinite(quantity) && quantity > 0 && quantity <= 100 &&
      (selected.unit !== "piece" || Number.isInteger(quantity)) &&
      Math.abs(quantity / step - Math.round(quantity / step)) < 0.000001) next.quantity = quantity;
    else delete next.quantity;
  }
  // These fields must be verbatim customer input, never a guessed profile/name/city.
  for (const key of ["customerName", "city", "address"] as const) {
    const value = patch[key]?.trim();
    if (value && value.length <= (key === "address" ? 250 : 100) && normalize(message).includes(normalize(value))) next[key] = value;
  }
  if (patch.fulfillment) {
    next.fulfillment = patch.fulfillment;
    if (patch.fulfillment === "pickup") { delete next.city; delete next.address; }
  }
  return next;
}

export function missingOrderField(draft: OrderDraft): string | null {
  if (!draft.productId) return "product";
  if (!draft.quantity) return "quantity";
  if (!draft.customerName) return "name";
  if (!draft.fulfillment) return "fulfillment";
  if (draft.fulfillment === "delivery" && !draft.city) return "city";
  if (draft.fulfillment === "delivery" && !draft.address) return "address";
  return null;
}

const questions: Record<Language, Record<string, string>> = {
  fr: {
    product: "Quel produit souhaitez-vous commander ?", quantity: "Quelle quantité souhaitez-vous ?",
    name: "À quel nom préparer la demande ?", fulfillment: "Préférez-vous la livraison ou un retrait en boutique (à confirmer) ?",
    city: "Dans quelle ville souhaitez-vous être livré ? La zone sera à confirmer.", address: "Quelle est votre adresse de livraison ?",
    ready: "Votre brouillon est prêt, mais aucune commande n’a été passée ni confirmée. Pour finaliser, utilisez le panier du site ou contactez la boutique. La disponibilité, la livraison ou le retrait restent à confirmer.",
  },
  darija: {
    product: "Achmen produit bghiti tcommandi?", quantity: "Ch7al men quantité bghiti?",
    name: "B achmen smiya nwejjed talab?", fulfillment: "Bghiti livraison wla retrait men lma7al (khas confirmation)?",
    city: "F achmen mdina? Khas n2ekkdo wach livraison momkina.", address: "3tini l'adresse dyal livraison.",
    ready: "Lmoswada wajda, walakin mazal ma tsajlat w ma t2ekkdat ta commande. Bach tkmmel, sta3mel panier f site wla twasel m3a lma7al. Stock, livraison w retrait khas confirmation.",
  },
  ar: {
    product: "ما المنتج الذي تريد طلبه؟", quantity: "ما الكمية التي تريدها؟",
    name: "بأي اسم نجهز الطلب؟", fulfillment: "هل تفضل التوصيل أم الاستلام من المحل (بعد التأكيد)؟",
    city: "في أي مدينة؟ يجب التأكد من إمكانية التوصيل.", address: "ما عنوان التوصيل؟",
    ready: "مسودة طلبك جاهزة، لكن لم يتم إرسال أو تأكيد أي طلب. للإتمام، استخدم سلة الموقع أو تواصل مع المحل. التوفر والتوصيل أو الاستلام يحتاج إلى تأكيد.",
  },
  en: {
    product: "Which product would you like to order?", quantity: "What quantity would you like?",
    name: "What name should we use for the request?", fulfillment: "Would you prefer delivery or shop pickup (subject to confirmation)?",
    city: "Which city? Delivery coverage needs confirmation.", address: "What is your delivery address?",
    ready: "Your draft is ready, but no order has been placed or confirmed. To finish, use the website cart or contact the shop. Stock, delivery or pickup still need confirmation.",
  },
};

export function orderReply(draft: OrderDraft, language: Language, product?: CatalogProduct): string {
  const missing = missingOrderField(draft);
  if (missing) {
    const unit = product?.unit;
    return questions[language][missing] + (missing === "quantity" && unit ? ` (${unit}, ${product?.quantityStep ?? (unit === "kg" ? 0.5 : 1)})` : "");
  }
  const name = product?.name[language === "darija" ? "fr" : language] || product?.name.fr || "";
  return [questions[language].ready, `${name} × ${draft.quantity} ${product?.unit ?? ""}`,
    draft.customerName, draft.fulfillment, draft.city, draft.address,
    BUSINESS_INFO.ordering.catalogUrl].filter(Boolean).join("\n");
}
