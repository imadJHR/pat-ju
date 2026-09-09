import "server-only";
import type { IncomingWhatsAppMessage } from "./payload";
import { sendWhatsAppTextMessage } from "./send";

export const WHATSAPP_WELCOME_TEXT = "Salam 👋 Merci d’avoir contacté Les Jumeaux. Comment pouvons-nous vous aider ?";

// Best effort for one process only. TODO: replace with durable shared atomic
// claims/outbox before scaling; restarts and uncertain sends can duplicate replies.
const completed = new Map<string, number>();
const pending = new Map<string, Promise<void>>();
const RETENTION_MS = 7 * 24 * 60 * 60 * 1000;
const MAX_COMPLETED = 10000;

export async function handleIncomingWhatsAppMessage(message: IncomingWhatsAppMessage): Promise<void> {
  if (message.type !== "text" || !message.text || !/^\d{7,15}$/.test(message.from)) return;
  const phoneNumberId = process.env.WHATSAPP_PHONE_NUMBER_ID;
  if (!phoneNumberId) throw new Error("WhatsApp phone number is not configured");
  if (message.phoneNumberId !== phoneNumberId) return;
  if (process.env.WHATSAPP_BUSINESS_ACCOUNT_ID && message.businessAccountId !== process.env.WHATSAPP_BUSINESS_ACCOUNT_ID) return;
  if (message.from === message.displayPhoneNumber?.replace(/\D/g, "")) return;

  const now = Date.now();
  for (const [id, expires] of completed) if (expires <= now) completed.delete(id);
  const key = `${phoneNumberId}:${message.id}`;
  if (completed.has(key)) return;
  const existing = pending.get(key);
  if (existing) return existing;
  const work = (async () => {
    await sendWhatsAppTextMessage({ to: message.from, text: WHATSAPP_WELCOME_TEXT });
    completed.set(key, Date.now() + RETENTION_MS);
    if (completed.size > MAX_COMPLETED) completed.delete(completed.keys().next().value!);
    if (process.env.NODE_ENV !== "production") console.info("[whatsapp] Text reply accepted by Meta");
  })();
  pending.set(key, work);
  try { await work; } finally { pending.delete(key); }
}
