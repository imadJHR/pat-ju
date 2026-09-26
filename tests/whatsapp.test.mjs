import assert from "node:assert/strict";
import { test, after } from "node:test";
import { createHmac } from "node:crypto";
import { load } from "./load-ts.mjs";
const route = load("app/api/whatsapp/webhook/route.ts");
const { parseWhatsAppWebhook } = load("lib/whatsapp/payload.ts");
const { sendWhatsAppTextMessage, sendWhatsAppImageMessage } = load("lib/whatsapp/send.ts");
const originalEnv = { ...process.env };
const originalFetch = globalThis.fetch;
after(() => { process.env = originalEnv; globalThis.fetch = originalFetch; });
process.env.NODE_ENV = "test";
process.env.WHATSAPP_VERIFY_TOKEN = "test-verify-token";
process.env.WHATSAPP_APP_SECRET = "test-app-secret";
process.env.WHATSAPP_ACCESS_TOKEN = "test-access-token";
process.env.WHATSAPP_PHONE_NUMBER_ID = "123456";
process.env.WHATSAPP_BUSINESS_ACCOUNT_ID = "654321";
delete process.env.OPENROUTER_API_KEY;
delete process.env.OPENROUTER_MODEL;
delete process.env.UPSTASH_REDIS_REST_URL;
delete process.env.UPSTASH_REDIS_REST_TOKEN;

function fixture(id = "wamid.test") {
  return { object: "whatsapp_business_account", entry: [{ id: "654321", changes: [{ field: "messages", value: {
    metadata: { phone_number_id: "123456", display_phone_number: "+212 666 890902" },
    contacts: [{ wa_id: "212600000000", profile: { name: "Customer" } }],
    messages: [{ id, from: "212600000000", timestamp: "1700000000", type: "text", text: { body: "Salam" } }],
  } }] }] };
}
function post(payload, signature) {
  const body = typeof payload === "string" ? payload : JSON.stringify(payload);
return route.POST(new Request("https://www.lesjumeaux.ma/api/whatsapp/webhook", {
    method: "POST", body,
    headers: { "x-hub-signature-256": signature ?? `sha256=${createHmac("sha256", "test-app-secret").update(body).digest("hex")}` },
  }));
}

test("GET returns raw challenge and rejects wrong, absent tokens and modes", async () => {
const url = "https://www.lesjumeaux.ma/api/whatsapp/webhook?hub.mode=subscribe&hub.verify_token=test-verify-token&hub.challenge=123456";
  const response = route.GET(new Request(url));
  assert.equal(response.status, 200);
  assert.equal(await response.text(), "123456");
  assert.match(response.headers.get("content-type"), /text\/plain/);
  for (const invalid of [url.replace("test-verify-token", "wrong"), url.replace("subscribe", "other"), url.replace("&hub.challenge=123456", "")]) {
    assert.equal(route.GET(new Request(invalid)).status, 403);
  }
  delete process.env.WHATSAPP_VERIFY_TOKEN;
  assert.equal(route.GET(new Request(url)).status, 403);
  process.env.WHATSAPP_VERIFY_TOKEN = "test-verify-token";
});

test("parser extracts fields and tolerates malformed nested data/status events", () => {
  const [message] = parseWhatsAppWebhook(fixture());
  assert.deepEqual(message, { id: "wamid.test", from: "212600000000", timestamp: "1700000000", type: "text", text: "Salam", profileName: "Customer", phoneNumberId: "123456", displayPhoneNumber: "+212 666 890902", businessAccountId: "654321" });
  const locationPayload = fixture("location");
  const locationMessage = locationPayload.entry[0].changes[0].value.messages[0];
  locationMessage.type = "location";
  delete locationMessage.text;
  locationMessage.location = { latitude: 33.538198, longitude: -7.6503913, name: "Florida", address: "Casablanca" };
  assert.deepEqual(parseWhatsAppWebhook(locationPayload)[0].location, { latitude: 33.538198, longitude: -7.6503913, name: "Florida", address: "Casablanca" });
  for (const input of [null, [], {}, { object: "whatsapp_business_account", entry: [null, { changes: [null, { field: "messages", value: { statuses: [{}], messages: [null, {}] } }] }] }]) assert.deepEqual(parseWhatsAppWebhook(input), []);
});

test("POST rejects invalid signatures, malformed JSON, oversized input and missing production secret", async () => {
  assert.equal((await post(fixture(), "sha256=bad")).status, 403);
  assert.equal((await post(fixture(), `sha256=${"0".repeat(64)}`)).status, 403);
  assert.equal((await post("{")).status, 400);
  assert.equal((await post("null")).status, 400);
  assert.equal((await post("x".repeat(1024 * 1024 + 1))).status, 413);
  process.env.NODE_ENV = "production";
  delete process.env.WHATSAPP_APP_SECRET;
  assert.equal((await post(fixture())).status, 503);
  process.env.NODE_ENV = "test";
  process.env.WHATSAPP_APP_SECRET = "test-app-secret";
});

test("GET verification still works while production POST fails clearly without Redis storage", async () => {
  process.env.NODE_ENV = "production";
  delete process.env.UPSTASH_REDIS_REST_URL;
  delete process.env.UPSTASH_REDIS_REST_TOKEN;
const url = "https://www.lesjumeaux.ma/api/whatsapp/webhook?hub.mode=subscribe&hub.verify_token=test-verify-token&hub.challenge=redis-check";
  try {
    assert.equal(route.GET(new Request(url)).status, 200);
    assert.equal((await post(fixture("missing-redis"))).status, 503);
  } finally {
    process.env.NODE_ENV = "test";
  }
});

test("incoming text replies once including concurrent retries; statuses, own messages and foreign accounts do not reply", async () => {
  let calls = 0;
  globalThis.fetch = async (url, options) => {
    calls++;
    assert.equal(url, "https://graph.facebook.com/v25.0/123456/messages");
    assert.equal(options.headers.Authorization, "Bearer test-access-token");
    assert.deepEqual(JSON.parse(options.body), { messaging_product: "whatsapp", to: "212600000000", type: "text", text: { body: "Ma9dertch njawb 3la talab dyalk daba. T9der t3awed tsowlni b tariqa okhra?" } });
    return Response.json({ messages: [{ id: "wamid.reply" }] });
  };
  const responses = await Promise.all([post(fixture()), post(fixture())]);
  assert.ok(responses.every(response => response.status === 200));
  assert.equal((await post(fixture())).status, 200);
  for (const kind of ["status", "own", "echo", "foreign", "image"]) {
    const payload = fixture(kind);
    const value = payload.entry[0].changes[0].value;
    if (kind === "status") { delete value.messages; value.statuses = [{ status: "read" }]; }
    if (kind === "own") value.metadata.display_phone_number = "212600000000";
    if (kind === "echo") value.messages[0].is_echo = true;
    if (kind === "foreign") value.metadata.phone_number_id = "999";
    if (kind === "image") value.messages[0].type = "image";
    assert.equal((await post(payload)).status, 200);
  }
  assert.equal(calls, 1);
});

test("failed delivery returns retryable status; retry succeeds and is then deduplicated", async () => {
  let calls = 0;
  globalThis.fetch = async () => {
    calls++;
    return calls === 1 ? Response.json({ error: { code: 190, message: "private detail" } }, { status: 401 }) : Response.json({ messages: [{ id: "reply" }] });
  };
  assert.equal((await post(fixture("retry"))).status, 503);
  assert.equal((await post(fixture("retry"))).status, 200);
  assert.equal((await post(fixture("retry"))).status, 200);
  assert.equal(calls, 2);
});

test("send helper validates configuration and sanitizes network/Meta failures", async () => {
  await assert.rejects(sendWhatsAppTextMessage({ to: "bad", text: "hi" }), /Invalid/);
  delete process.env.WHATSAPP_ACCESS_TOKEN;
  await assert.rejects(sendWhatsAppTextMessage({ to: "212600000000", text: "hi" }), /configuration/);
  process.env.WHATSAPP_ACCESS_TOKEN = "test-access-token";
  globalThis.fetch = async () => { throw new Error("private network details"); };
  await assert.rejects(sendWhatsAppTextMessage({ to: "212600000000", text: "hi" }), { message: "WhatsApp delivery failed" });
  await assert.rejects(sendWhatsAppImageMessage({ to: "212600000000", imageUrl: "http://not-secure.test/a.jpg" }), /Invalid/);
});

test("signed incoming message runs OpenRouter retrieval and sends catalog reply once through existing send helper", async () => {
  process.env.OPENROUTER_API_KEY = "test-openrouter-key";
  let aiCalls = 0, sends = 0, imageSends = 0;
  globalThis.fetch = async (url, options) => {
    const body = JSON.parse(options.body);
    if (url === "https://openrouter.ai/api/v1/chat/completions") {
      aiCalls++;
      assert.equal(options.headers.Authorization, "Bearer test-openrouter-key");
      if (body.response_format.json_schema.name === "les_jumeaux_intent") {
        return Response.json({ choices: [{ finish_reason: "stop", message: { content: JSON.stringify({ intent: "product_search", searchQuery: "gateaux chocolat", category: null, flavor: "chocolat" }) } }] });
      }
      const context = JSON.parse(body.messages[1].content);
      assert.ok(context.matches.some(item => item.id === "2"));
      return Response.json({ choices: [{ finish_reason: "stop", message: { content: JSON.stringify({
        kind: "catalog", language: "darija", text: "Hada chi choix:", productIds: ["2"],
        order: { intent: false, cancel: false, productId: null, quantity: null, customerName: null, fulfillment: null, city: null, address: null },
      }) } }] });
    }
    assert.equal(url, "https://graph.facebook.com/v25.0/123456/messages");
    if (body.type === "image") {
      imageSends++;
      assert.match(body.image.link, /^https:\/\/www\.lesjumeaux\.ma\//);
      assert.match(body.image.caption, /Royal chocolat/);
    } else {
      sends++;
      assert.match(body.text.body, /Royal chocolat — 180 DH\/kg/);
    }
    return Response.json({ messages: [{ id: "real-path-test" }] });
  };
  try {
    const payload = fixture("ai-integration");
    payload.entry[0].changes[0].value.messages[0].text.body = "Bghit gateaux chocolat";
    assert.equal((await post(payload)).status, 200);
    assert.equal((await post(payload)).status, 200);
    assert.equal(aiCalls, 2); assert.equal(sends, 1); assert.equal(imageSends, 1);
  } finally { delete process.env.OPENROUTER_API_KEY; }
});
