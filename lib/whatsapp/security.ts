import "server-only";
import { createHash, createHmac, timingSafeEqual } from "node:crypto";

export function verifyWebhookChallenge(url: URL, expectedToken: string | undefined): Response {
  const token = url.searchParams.get("hub.verify_token");
  const challenge = url.searchParams.get("hub.challenge");
  if (url.searchParams.get("hub.mode") !== "subscribe" || !expectedToken || !token || challenge === null ||
    !timingSafeEqual(createHash("sha256").update(token).digest(), createHash("sha256").update(expectedToken).digest())) {
    return new Response("Forbidden", { status: 403 });
  }
  return new Response(challenge, { headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" } });
}

export function validWebhookSignature(body: Uint8Array, signature: string | null, secret: string): boolean {
  if (!signature || !/^sha256=[a-f\d]{64}$/i.test(signature)) return false;
  const expected = createHmac("sha256", secret).update(body).digest();
  return timingSafeEqual(expected, Buffer.from(signature.slice(7), "hex"));
}
