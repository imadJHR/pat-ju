import "server-only";
import { record } from "./payload";

// Centralized version; review Meta's version lifecycle when upgrading.
export const WHATSAPP_GRAPH_API_VERSION = "v25.0";

export class WhatsAppDeliveryError extends Error {
  constructor(public readonly uncertain: boolean) { super("WhatsApp delivery failed"); }
}

function assertSendConfig(to: string) {
  const token = process.env.WHATSAPP_ACCESS_TOKEN;
  const phoneNumberId = process.env.WHATSAPP_PHONE_NUMBER_ID;
  if (!token || !phoneNumberId || !/^\d+$/.test(phoneNumberId)) {
    throw new Error("WhatsApp send configuration is missing or invalid");
  }
  if (!/^\d{7,15}$/.test(to)) {
    throw new Error("Invalid WhatsApp recipient");
  }
  return { token, phoneNumberId };
}

async function sendWhatsAppPayload({ to, payload }: { to: string; payload: object }): Promise<string> {
  const { token, phoneNumberId } = assertSendConfig(to);
  let response: Response;
  try {
    response = await fetch(`https://graph.facebook.com/${WHATSAPP_GRAPH_API_VERSION}/${phoneNumberId}/messages`, {
      method: "POST",
      headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
      body: JSON.stringify({ messaging_product: "whatsapp", to, ...payload }),
      cache: "no-store",
      signal: AbortSignal.timeout(8000),
    });
  } catch {
    console.error("[whatsapp] Meta request failed or timed out");
    throw new WhatsAppDeliveryError(true);
  }
  const responsePayload = record(await response.json().catch(() => null));
  if (!response.ok) {
    const error = record(responsePayload.error);
    console.error("[whatsapp] Meta rejected message", {
      status: response.status,
      code: typeof error.code === "number" ? error.code : undefined,
      subcode: typeof error.error_subcode === "number" ? error.error_subcode : undefined,
    });
    throw new WhatsAppDeliveryError(response.status >= 500);
  }
  const id = Array.isArray(responsePayload.messages) ? record(responsePayload.messages[0]).id : undefined;
  if (typeof id !== "string" || !id) throw new WhatsAppDeliveryError(true);
  return id;
}

export async function sendWhatsAppTextMessage({ to, text }: { to: string; text: string }): Promise<string> {
  if (!text.trim() || text.length > 4096) {
    throw new Error("Invalid WhatsApp text message");
  }
  return sendWhatsAppPayload({ to, payload: { type: "text", text: { body: text } } });
}

export async function sendWhatsAppImageMessage({ to, imageUrl, caption }: { to: string; imageUrl: string; caption?: string }): Promise<string> {
  const url = new URL(imageUrl);
  if (!/^https:$/.test(url.protocol) || imageUrl.length > 2048 || (caption && caption.length > 1024)) {
    throw new Error("Invalid WhatsApp image message");
  }
  return sendWhatsAppPayload({ to, payload: { type: "image", image: { link: imageUrl, ...(caption?.trim() ? { caption } : {}) } } });
}

export async function sendWhatsAppButtonsMessage({ to, body, buttons }: { to: string; body: string; buttons: { id: string; title: string }[] }): Promise<string> {
  if (!body.trim() || body.length > 1024 || buttons.length < 1 || buttons.length > 3 || buttons.some(button => !button.id || button.id.length > 256 || !button.title || button.title.length > 20)) {
    throw new Error("Invalid WhatsApp buttons message");
  }
  return sendWhatsAppPayload({ to, payload: { type: "interactive", interactive: {
    type: "button", body: { text: body }, action: { buttons: buttons.map(button => ({ type: "reply", reply: button })) },
  } } });
}
