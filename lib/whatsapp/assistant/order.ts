import "server-only";
import { BUSINESS_INFO } from "@/data/business";
import type { CatalogProduct } from "./catalog";
import { normalize, type Language } from "./language";

export type OrderStage =
  "PRODUCT_SELECTION" | "QUANTITY" | "CUSTOMER_NAME" | "PHONE" | "DATE" | "TIME" |
  "FULFILLMENT_METHOD" | "DELIVERY_ADDRESS" | "PICKUP_LOCATION" | "REVIEW" |
  "CONFIRMED" | "CANCELLED" | "HUMAN_HANDOFF";

export interface OrderDraft {
  active: boolean;
  stage?: OrderStage;
  productId?: string;
  quantity?: number;
  customerName?: string;
  phone?: string;
  requestedDate?: string;
  requestedDateLabel?: string;
  requestedTime?: string;
  requestedTimeLabel?: string;
  fulfillment?: "delivery" | "pickup";
  city?: string;
  address?: string;
  pickupLocationId?: string;
  confirmedOrderId?: string;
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

export function isHumanHandoffRequest(message: string): boolean {
  return /\b(humain|agent|conseiller|responsable|service client|quelqu.?un|chi wahed men staff|bghit nhder|nhder m3a|parler|contact staff|support)\b|مسؤول|إنسان|انسان|خدمة العملاء/.test(normalize(message));
}

export function isCancellation(message: string): boolean {
  return /\b(annuler|cancel|cancelled|la safi|ma bghitch|non|no)\b|خلاص لا|إلغاء|الغاء/.test(normalize(message));
}

export function isExplicitConfirmation(message: string): boolean {
  return /^(oui|yes|ok|okay|wakha|ah|confirm|confirme|confirmed|n3am|naam|نعم|ايه|أكد|اكد)(?:\s|[.!؟])*$/i.test(normalize(message));
}

function parseQuantity(message: string, product?: CatalogProduct): number | undefined {
  const value = normalize(message).replace(/,/g, ".");
  const words: Record<string, number> = { wahed: 1, wahda: 1, un: 1, une: 1, one: 1, واحد: 1, jouj: 2, juj: 2, deux: 2, two: 2, جوج: 2, ثلاثة: 3, trois: 3, three: 3 };
  const match = value.match(/\b\d+(?:\.\d+)?\b/);
  const quantity = match ? Number(match[0]) : Object.entries(words).find(([word]) => new RegExp(`\\b${word}\\b`).test(value))?.[1];
  if (!quantity || !Number.isFinite(quantity) || quantity <= 0 || quantity > 100 || !product) return undefined;
  const step = product.quantityStep ?? (product.unit === "kg" ? 0.5 : 1);
  if (product.unit === "piece" && !Number.isInteger(quantity)) return undefined;
  if (Math.abs(quantity / step - Math.round(quantity / step)) > 0.000001) return undefined;
  return quantity;
}

function validQuantity(quantity: number | null | undefined, product?: CatalogProduct): number | undefined {
  if (!quantity || !Number.isFinite(quantity) || quantity <= 0 || quantity > 100 || !product) return undefined;
  const step = product.quantityStep ?? (product.unit === "kg" ? 0.5 : 1);
  if (product.unit === "piece" && !Number.isInteger(quantity)) return undefined;
  if (Math.abs(quantity / step - Math.round(quantity / step)) > 0.000001) return undefined;
  return quantity;
}

function localDateParts(now = new Date()) {
  const local = new Date(now.toLocaleString("en-US", { timeZone: "Africa/Casablanca" }));
  return { year: local.getFullYear(), month: local.getMonth(), date: local.getDate(), day: local.getDay() };
}

function isoDate(year: number, monthZeroBased: number, date: number) {
  const value = new Date(Date.UTC(year, monthZeroBased, date));
  return value.toISOString().slice(0, 10);
}

function parseRequestedDate(message: string, now = new Date()): { iso: string; label: string } | { error: "past" | "ambiguous" } | undefined {
  const value = normalize(message);
  const current = localDateParts(now);
  if (/\b(ghda|demain|tomorrow|غدا)\b/.test(value)) {
    const date = new Date(Date.UTC(current.year, current.month, current.date + 1));
    return { iso: date.toISOString().slice(0, 10), label: "demain" };
  }
  const days = [
    ["dimanche", "sunday", "l7ed", "الاحد"], ["lundi", "monday", "tnin", "الاثنين"],
    ["mardi", "tuesday", "tlat", "الثلاثاء"], ["mercredi", "wednesday", "larb3", "الاربعاء"],
    ["jeudi", "thursday", "khmis", "الخميس"], ["vendredi", "friday", "jomo3a", "الجمعة"],
    ["samedi", "saturday", "sabt", "السبت"],
  ];
  const weekday = days.findIndex(words => words.some(word => value.includes(normalize(word))));
  if (weekday >= 0) {
    const offset = (weekday - current.day + 7) % 7 || 7;
    const date = new Date(Date.UTC(current.year, current.month, current.date + offset));
    return { iso: date.toISOString().slice(0, 10), label: days[weekday][0] };
  }
  const numeric = value.match(/\b(\d{1,2})[\/\-.](\d{1,2})(?:[\/\-.](\d{2,4}))?\b/);
  if (numeric) {
    const day = Number(numeric[1]);
    const month = Number(numeric[2]);
    const year = numeric[3] ? Number(numeric[3].length === 2 ? `20${numeric[3]}` : numeric[3]) : current.year;
    if (month < 1 || month > 12 || day < 1 || day > 31) return { error: "ambiguous" };
    const iso = isoDate(year, month - 1, day);
    if (iso < isoDate(current.year, current.month, current.date)) return { error: "past" };
    return { iso, label: `${String(day).padStart(2, "0")}/${String(month).padStart(2, "0")}/${year}` };
  }
  return undefined;
}

function parseRequestedTime(message: string): { time: string; label: string } | undefined {
  const value = normalize(message).replace(/,/g, ":");
  let hour: number | undefined;
  let minute = 0;
  const match = value.match(/\b(\d{1,2})(?:\s*h|:)(\d{2})?\b/) || value.match(/\b(\d{1,2})\s*(?:d l3chiya|dl3chiya|soir|pm)\b/);
  if (match) {
    hour = Number(match[1]);
    minute = match[2] ? Number(match[2]) : 0;
    if (/\b(d l3chiya|dl3chiya|soir|pm)\b/.test(value) && hour < 12) hour += 12;
  }
  if (hour === undefined || hour > 23 || minute > 59) return undefined;
  return { time: `${String(hour).padStart(2, "0")}:${String(minute).padStart(2, "0")}`, label: match?.[0] ?? `${hour}:${minute}` };
}

function parseFulfillment(message: string): "delivery" | "pickup" | undefined {
  const value = normalize(message);
  if (/\b(livraison|delivery|deliver|وصل|توصيل)\b/.test(value)) return "delivery";
  if (/\b(retrait|pickup|pick up|emporter|tjbed|njbed|محل|استلام)\b/.test(value)) return "pickup";
  return undefined;
}

function parsePickupLocationId(message: string): string | undefined {
  const value = normalize(message);
  const ordinals = ["1|01|premier|first|lowel|lwel|الاول", "2|02|deuxieme|second|tani|الثاني", "3|03|troisieme|third|talet|الثالث", "4|04|quatrieme|fourth|rabe3|الرابع"];
  const index = ordinals.findIndex(pattern => new RegExp(`\\b(?:${pattern})\\b`).test(value));
  if (index >= 0) return BUSINESS_INFO.locations[index]?.number;
  return BUSINESS_INFO.locations.find(location => normalize(`${location.name} ${location.area} ${location.address}`).split(" ").some(word => word.length > 3 && value.includes(word)))?.number;
}

export function updateOrderDraft(previous: OrderDraft, patch: OrderPatch, message: string, products: CatalogProduct[], options: { customerPhone?: string; now?: Date; locationText?: string } = {}): OrderDraft {
  if (patch.cancel || isCancellation(message)) return { active: false, stage: "CANCELLED" };
  if (isHumanHandoffRequest(message)) return { ...previous, active: true, stage: "HUMAN_HANDOFF" };
  const next = { ...previous, active: previous.active || patch.intent || hasOrderIntent(message) };
  if (!next.active) return next;
  const product = products.find(item => item.id === patch.productId && item.inStock);
  if (product) {
    if (next.productId !== product.id) delete next.quantity;
    next.productId = product.id;
  }
  const selected = products.find(item => item.id === next.productId);
  const explicitQuantity = patch.quantity !== null
    ? validQuantity(patch.quantity, selected)
    : !next.quantity ? parseQuantity(message, selected) : undefined;
  if (explicitQuantity !== undefined && selected) next.quantity = explicitQuantity;
  // These fields must be verbatim customer input, never a guessed profile/name/city.
  for (const key of ["customerName", "city", "address"] as const) {
    const value = patch[key]?.trim();
    if (value && value.length <= (key === "address" ? 250 : 100) && normalize(message).includes(normalize(value))) next[key] = value;
  }
  if (patch.fulfillment) {
    next.fulfillment = patch.fulfillment;
    if (patch.fulfillment === "pickup") { delete next.city; delete next.address; }
  }
  const fulfillment = patch.fulfillment ?? parseFulfillment(message);
  if (fulfillment) {
    next.fulfillment = fulfillment;
    if (fulfillment === "pickup") { delete next.city; delete next.address; }
  }
  if (!next.phone && options.customerPhone) next.phone = options.customerPhone;
  const phone = message.replace(/[^\d+]/g, " ").match(/(?:\+?212|0)?\s*\d(?:[\s-]*\d){8}/)?.[0]?.replace(/\D/g, "");
  if (phone) next.phone = phone.startsWith("0") ? `212${phone.slice(1)}` : phone;
  const parsedDate = parseRequestedDate(message, options.now);
  if (parsedDate && "error" in parsedDate) delete next.requestedDate;
  else if (parsedDate) { next.requestedDate = parsedDate.iso; next.requestedDateLabel = parsedDate.label; }
  const parsedTime = parseRequestedTime(message);
  if (parsedTime) { next.requestedTime = parsedTime.time; next.requestedTimeLabel = parsedTime.label; }
  if (next.fulfillment === "pickup") {
    const locationId = parsePickupLocationId(message);
    if (locationId) next.pickupLocationId = locationId;
  }
  if (next.fulfillment === "delivery" && !next.address && options.locationText) next.address = options.locationText;
  next.stage = orderStage(next);
  return next;
}

export function missingOrderField(draft: OrderDraft): string | null {
  if (!draft.productId) return "product";
  if (!draft.quantity) return "quantity";
  if (!draft.customerName) return "name";
  if (!draft.phone) return "phone";
  if (!draft.requestedDate) return "date";
  if (!draft.requestedTime) return "time";
  if (!draft.fulfillment) return "fulfillment";
  if (draft.fulfillment === "delivery" && !draft.city) return "city";
  if (draft.fulfillment === "delivery" && !draft.address) return "address";
  if (draft.fulfillment === "pickup" && !draft.pickupLocationId) return "pickupLocation";
  return null;
}

export function orderStage(draft: OrderDraft): OrderStage | undefined {
  const missing = missingOrderField(draft);
  if (!draft.active) return draft.stage;
  if (missing === "product") return "PRODUCT_SELECTION";
  if (missing === "quantity") return "QUANTITY";
  if (missing === "name") return "CUSTOMER_NAME";
  if (missing === "phone") return "PHONE";
  if (missing === "date") return "DATE";
  if (missing === "time") return "TIME";
  if (missing === "fulfillment") return "FULFILLMENT_METHOD";
  if (missing === "address" || missing === "city") return "DELIVERY_ADDRESS";
  if (missing === "pickupLocation") return "PICKUP_LOCATION";
  return "REVIEW";
}

const questions: Record<Language, Record<string, string>> = {
  fr: {
    product: "Quel produit souhaitez-vous commander ?", quantity: "Quelle quantité souhaitez-vous ?",
    name: "À quel nom préparer la demande ?", phone: "Quel téléphone utiliser pour la commande ? Je peux utiliser votre numéro WhatsApp si c’est le bon.",
    date: "Pour quelle date souhaitez-vous la commande ?", time: "Vers quelle heure souhaitez-vous la commande ? L’horaire reste à confirmer par l’équipe.",
    fulfillment: "Préférez-vous la livraison ou le retrait en boutique ?", city: "Dans quelle ville souhaitez-vous être livré ? La zone sera à confirmer.", address: "Quelle est votre adresse de livraison ?",
    pickupLocation: "Dans quelle boutique souhaitez-vous récupérer la commande ?\n" + BUSINESS_INFO.locations.map(location => `${location.number}. ${location.name} — ${location.area}`).join("\n"),
    ready: "Voici le résumé. Répondez par “oui” pour enregistrer la commande, ou “annuler”.",
  },
  darija: {
    product: "Achmen produit bghiti tcommandi?", quantity: "Ch7al men quantité bghiti?",
    name: "B achmen smiya nwejjed talab?", phone: "Achmen numéro téléphone n7etto f commande? Ila numéro WhatsApp howa li ghadi tsta3mel, safi.",
    date: "Lachmen nhar bghiti commande?", time: "M3a ch7al bghitiha? Lwa9t khaso confirmation men l'équipe.",
    fulfillment: "Bghiti livraison wla retrait men lma7al?", city: "F achmen mdina? Khas n2ekkdo wach livraison momkina.", address: "3tini l'adresse dyal livraison.",
    pickupLocation: "Mn achmen boutique bghiti tjbed commande?\n" + BUSINESS_INFO.locations.map(location => `${location.number}. ${location.name} — ${location.area}`).join("\n"),
    ready: "Hada résumé dyal commande. Jawb b “oui/wakha” bach nsajloha, wla “annuler”.",
  },
  ar: {
    product: "ما المنتج الذي تريد طلبه؟", quantity: "ما الكمية التي تريدها؟",
    name: "بأي اسم نجهز الطلب؟", phone: "ما رقم الهاتف للطلب؟ يمكننا استخدام رقم واتساب إذا كان صحيحاً.",
    date: "لأي تاريخ تريد الطلب؟", time: "في أي وقت تقريباً؟ الوقت يحتاج تأكيداً من الفريق.",
    fulfillment: "هل تفضل التوصيل أم الاستلام من المحل؟", city: "في أي مدينة؟ يجب التأكد من إمكانية التوصيل.", address: "ما عنوان التوصيل؟",
    pickupLocation: "من أي محل تريد استلام الطلب؟\n" + BUSINESS_INFO.locations.map(location => `${location.number}. ${location.name} — ${location.area}`).join("\n"),
    ready: "هذا ملخص الطلب. أجب بـ “نعم” لتسجيل الطلب أو “إلغاء”.",
  },
  en: {
    product: "Which product would you like to order?", quantity: "What quantity would you like?",
    name: "What name should we use for the request?", phone: "Which phone number should we use? I can use your WhatsApp number if it is correct.",
    date: "What date would you like the order for?", time: "What time would you like? The time still needs staff confirmation.",
    fulfillment: "Would you prefer delivery or shop pickup?", city: "Which city? Delivery coverage needs confirmation.", address: "What is your delivery address?",
    pickupLocation: "Which shop would you like to pick up from?\n" + BUSINESS_INFO.locations.map(location => `${location.number}. ${location.name} — ${location.area}`).join("\n"),
    ready: "Here is the summary. Reply “yes” to register the order, or “cancel”.",
  },
};

export function orderReply(draft: OrderDraft, language: Language, product?: CatalogProduct): string {
  const missing = missingOrderField(draft);
  if (missing) {
    const unit = product?.unit;
    return questions[language][missing] + (missing === "quantity" && unit ? ` (${unit}, ${product?.quantityStep ?? (unit === "kg" ? 0.5 : 1)})` : "");
  }
  const location = BUSINESS_INFO.locations.find(item => item.number === draft.pickupLocationId);
  return [questions[language].ready, renderOrderSummary(draft, language, product, location)].filter(Boolean).join("\n\n");
}

export function renderOrderSummary(draft: OrderDraft, language: Language, product?: CatalogProduct, location?: typeof BUSINESS_INFO.locations[number]): string {
  const name = product?.name[language === "darija" ? "fr" : language] || product?.name.fr || "";
  const lineTotal = product?.price !== null && product?.price !== undefined && draft.quantity ? product.price * draft.quantity : null;
  return [
    "Commande Les Jumeaux",
    `Produit: ${name}`,
    `Quantité: ${draft.quantity} ${product?.unit ?? ""}`,
    product?.price !== null && product?.price !== undefined ? `Prix: ${product.price} MAD/${product.unit}` : undefined,
    lineTotal !== null ? `Total produit: ${lineTotal.toFixed(0)} MAD` : undefined,
    `Date demandée: ${draft.requestedDate}`,
    `Heure demandée: ${draft.requestedTime} (à confirmer par l’équipe)`,
    `Mode: ${draft.fulfillment === "pickup" ? "Retrait" : "Livraison"}`,
    draft.fulfillment === "pickup" && location ? `Point: ${location.name} — ${location.area}\n${location.mapUrl}` : undefined,
    draft.fulfillment === "delivery" ? `Adresse: ${[draft.address, draft.city].filter(Boolean).join(", ")}` : undefined,
    `Nom: ${draft.customerName}`,
    `Téléphone: ${draft.phone}`,
  ].filter(Boolean).join("\n");
}

export function resolveNearestPickupText(): string {
  return "Je ne peux pas déterminer avec certitude la boutique la plus proche sans calcul géographique fiable. Voici les boutiques disponibles, choisissez celle qui vous convient:\n" +
    BUSINESS_INFO.locations.map(location => `${location.number}. ${location.name} — ${location.area}\n${location.mapUrl}`).join("\n");
}
