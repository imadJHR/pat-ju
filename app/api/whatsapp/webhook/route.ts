import { parseWhatsAppWebhook, record } from "@/lib/whatsapp/payload";
import { handleIncomingWhatsAppMessage } from "@/lib/whatsapp/handler";
import { validWebhookSignature, verifyWebhookChallenge } from "@/lib/whatsapp/security";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 60;
const MAX_BODY_BYTES = 1024 * 1024;

export function GET(request: Request) {
  return verifyWebhookChallenge(new URL(request.url), process.env.WHATSAPP_VERIFY_TOKEN);
}

export async function POST(request: Request) {
  const appSecret = process.env.WHATSAPP_APP_SECRET;
  // TODO for deployment: set the Meta App Secret (not the verify/access token).
  // Unsigned local fixtures are allowed only outside production.
  if (!appSecret && process.env.NODE_ENV === "production") {
    console.error("[whatsapp] Webhook signing secret is not configured");
    return new Response("Webhook unavailable", { status: 503 });
  }
  const reader = request.body?.getReader();
  if (!reader) return new Response("Invalid payload", { status: 400 });
  const chunks: Uint8Array[] = [];
  let size = 0;
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > MAX_BODY_BYTES) {
        await reader.cancel();
        return new Response("Payload too large", { status: 413 });
      }
      chunks.push(value);
    }
  } catch {
    return new Response("Invalid payload", { status: 400 });
  }
  const body = Buffer.concat(chunks);
  if (appSecret && !validWebhookSignature(body, request.headers.get("x-hub-signature-256"), appSecret)) {
    return new Response("Forbidden", { status: 403 });
  }
  let payload: unknown;
  try { payload = JSON.parse(body.toString("utf8")); } catch {
    return new Response("Invalid JSON", { status: 400 });
  }
  if (record(payload).object !== "whatsapp_business_account" || !Array.isArray(record(payload).entry)) {
    return new Response("Invalid payload", { status: 400 });
  }
  const messages = parseWhatsAppWebhook(payload);
  if (process.env.NODE_ENV !== "production") console.info("[whatsapp] Webhook received", { messageCount: messages.length });
  // Await delivery: there is no durable queue. Acknowledging before sending would
  // lose replies on serverless shutdown. Failures return 503 so Meta can retry.
  const results = await Promise.allSettled(messages.map(message => handleIncomingWhatsAppMessage(message)));
  if (results.some(result => result.status === "rejected")) {
    console.error("[whatsapp] Incoming message processing failed");
    return new Response("Processing unavailable", { status: 503 });
  }
  return new Response("EVENT_RECEIVED", { status: 200 });
}
