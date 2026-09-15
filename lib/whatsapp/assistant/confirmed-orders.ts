import "server-only";
import nodemailer from "nodemailer";
import { createHash } from "node:crypto";
import { BUSINESS_INFO, SHIPPING_CONFIG } from "@/data/business";
import type { CatalogProduct } from "./catalog";
import type { OrderDraft } from "./order";

export const CONFIRMED_ORDER_TTL_SECONDS = 365 * 24 * 60 * 60;

export interface ConfirmedWhatsAppOrder {
  id: string;
  createdAt: string;
  source: "whatsapp";
  status: "recorded";
  customer: { name: string; phone: string };
  item: {
    productId: string;
    name: string;
    quantity: number;
    unit: "kg" | "piece";
    unitPrice: number | null;
    productUrl?: string;
  };
  requestedDate: string;
  requestedTime: string;
  fulfillment:
    | { method: "delivery"; city: string; address: string; deliveryFee: number | null; deliveryNote: string }
    | { method: "pickup"; locationId: string; locationName: string; area: string; mapUrl: string };
  pricing: { itemTotal: number | null; deliveryFee: number | null; currency: "MAD" };
}

export function createOrderReference(seed: string, now = new Date()): string {
  const date = now.toISOString().slice(0, 10).replace(/-/g, "");
  const suffix = createHash("sha256").update(seed).digest("hex").slice(0, 6).toUpperCase();
  return `LJ-${date}-${suffix}`;
}

export function buildConfirmedOrder(order: OrderDraft, product: CatalogProduct, id: string, now = new Date()): ConfirmedWhatsAppOrder {
  if (!order.productId || !order.quantity || !order.customerName || !order.phone || !order.requestedDate || !order.requestedTime || !order.fulfillment) {
    throw new Error("Cannot confirm incomplete WhatsApp order");
  }
  const itemTotal = product.price === null ? null : product.price * order.quantity;
  const base = {
    id,
    createdAt: now.toISOString(),
    source: "whatsapp" as const,
    status: "recorded" as const,
    customer: { name: order.customerName, phone: order.phone },
    item: {
      productId: product.id,
      name: product.name.fr || product.name.en || product.name.ar,
      quantity: order.quantity,
      unit: product.unit,
      unitPrice: product.price,
      productUrl: product.url,
    },
    requestedDate: order.requestedDate,
    requestedTime: order.requestedTime,
    pricing: { itemTotal, deliveryFee: null as number | null, currency: "MAD" as const },
  };
  if (order.fulfillment === "pickup") {
    const location = BUSINESS_INFO.locations.find(item => item.number === order.pickupLocationId);
    if (!location) throw new Error("Cannot confirm WhatsApp pickup order without trusted location");
    return {
      ...base,
      fulfillment: { method: "pickup", locationId: location.number, locationName: location.name, area: location.area, mapUrl: location.mapUrl },
    };
  }
  if (!order.city || !order.address) throw new Error("Cannot confirm WhatsApp delivery order without address");
  const deliveryFee = SHIPPING_CONFIG.fee;
  return {
    ...base,
    fulfillment: { method: "delivery", city: order.city, address: order.address, deliveryFee, deliveryNote: "Zone et horaire à confirmer par l’équipe Les Jumeaux." },
    pricing: { ...base.pricing, deliveryFee },
  };
}

export function confirmedOrderText(order: ConfirmedWhatsAppOrder): string {
  const fulfillment = order.fulfillment.method === "pickup"
    ? `Retrait: ${order.fulfillment.locationName} — ${order.fulfillment.area}\n${order.fulfillment.mapUrl}`
    : `Livraison: ${order.fulfillment.address}, ${order.fulfillment.city}\nFrais livraison: ${order.fulfillment.deliveryFee} MAD (zone à confirmer)`;
  return [
    "Commande enregistrée.",
    `Référence: ${order.id}`,
    `Produit: ${order.item.name}`,
    `Quantité: ${order.item.quantity} ${order.item.unit}`,
    order.item.unitPrice !== null ? `Prix: ${order.item.unitPrice} MAD/${order.item.unit}` : undefined,
    order.pricing.itemTotal !== null ? `Total produit: ${order.pricing.itemTotal.toFixed(0)} MAD` : undefined,
    `Date demandée: ${order.requestedDate}`,
    `Heure demandée: ${order.requestedTime} (à confirmer)`,
    fulfillment,
    "Notre équipe prendra le relais pour confirmer les détails.",
  ].filter(Boolean).join("\n");
}

export async function notifyStaffAboutWhatsAppOrder(order: ConfirmedWhatsAppOrder): Promise<void> {
  await notifyStaffMessage(`Commande WhatsApp ${order.id} - Les Jumeaux`, confirmedOrderText(order));
}

export async function notifyStaffMessage(subject: string, text: string): Promise<void> {
  const smtpHost = process.env.SMTP_HOST;
  const smtpPort = Number(process.env.SMTP_PORT || 465);
  const smtpUser = process.env.SMTP_USER;
  const smtpPass = process.env.SMTP_PASS;
  const mailFrom = process.env.MAIL_FROM || smtpUser;
  const mailTo = process.env.MAIL_TO || smtpUser;
  if (!smtpHost || !smtpUser || !smtpPass || !mailTo) return;
  const transporter = nodemailer.createTransport({ host: smtpHost, port: smtpPort, secure: smtpPort === 465, auth: { user: smtpUser, pass: smtpPass } });
  await transporter.sendMail({
    from: mailFrom,
    to: mailTo,
    subject,
    text,
  });
}
