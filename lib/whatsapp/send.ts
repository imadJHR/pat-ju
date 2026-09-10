import "server-only";
import { record } from "./payload";

// Centralized version; review Meta's version lifecycle when upgrading.
export const WHATSAPP_GRAPH_API_VERSION = "v25.0";

export class WhatsAppDeliveryError extends Error {
  constructor(public readonly uncertain: boolean) { super("WhatsApp delivery failed"); }
}

export async function sendWhatsAppTextMessage({ to, text }: { to: string; text: string }): Promise<string> {
  const token = process.env.WHATSAPP_ACCESS_TOKEN;
  const phoneNumberId = process.env.WHATSAPP_PHONE_NUMBER_ID;
  if (!token || !phoneNumberId || !/^\d+$/.test(phoneNumberId)) {
    throw new Error("WhatsApp send configuration is missing or invalid");
  }
  if (!/^\d{7,15}$/.test(to) || !text.trim() || text.length > 4096) {
    throw new Error("Invalid WhatsApp text message");
  }
  let response: Response;
  try {
    response = await fetch(`https://graph.facebook.com/${WHATSAPP_GRAPH_API_VERSION}/${phoneNumberId}/messages`, {
      method: "POST",
      headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
      body: JSON.stringify({ messaging_product: "whatsapp", to, type: "text", text: { body: text } }),
      cache: "no-store",
      signal: AbortSignal.timeout(8000),
    });
  } catch {
    console.error("[whatsapp] Meta request failed or timed out");
    throw new WhatsAppDeliveryError(true);
  }
  const payload = record(await response.json().catch(() => null));
  if (!response.ok) {
    const error = record(payload.error);
    console.error("[whatsapp] Meta rejected message", {
      status: response.status,
      code: typeof error.code === "number" ? error.code : undefined,
      subcode: typeof error.error_subcode === "number" ? error.error_subcode : undefined,
    });
    throw new WhatsAppDeliveryError(response.status >= 500);
  }
  const id = Array.isArray(payload.messages) ? record(payload.messages[0]).id : undefined;
  if (typeof id !== "string" || !id) throw new WhatsAppDeliveryError(true);
  return id;
}
