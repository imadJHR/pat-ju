import assert from "node:assert/strict";
import { test } from "node:test";
import { load } from "./load-ts.mjs";

const { handleRecruitment, limitRecruitment } = load("lib/recruitment.ts");
const pdf = "%PDF-1.4\n1 0 obj\n<< /Type /Catalog >>\nendobj\n%%EOF";
function form(overrides = {}) {
  const data = new FormData();
  const fields = { fullName: "Candidat Test", email: "candidate@example.com", phone: "+212600000000", city: "Casablanca", role: "Pâtisserie", experience: "1 à 3 ans", availability: "Immédiatement", message: "Présentation <script>alert(1)</script>", consent: "on", ...overrides };
  for (const [key, value] of Object.entries(fields)) if (value !== null) data.set(key, value);
  data.set("cv", new File([pdf], "curriculum.pdf", { type: "application/pdf" }));
  return data;
}
const request = (data, headers = {}) => new Request("https://www.lesjumeaux.ma/api/recruitment", { method: "POST", body: data, headers: { origin: "https://www.lesjumeaux.ma", ...headers } });
const allow = async () => true;

test("recruitment delivers the validated CV to the fixed recipient with safe HTML and reply-to", async () => {
  let sent;
  const response = await handleRecruitment(request(form({ to: "attacker@example.com" })), { limit: allow, send: async mail => { sent = mail; } });
  assert.equal(response.status, 200);
  assert.ok((await response.json()).reference);
  assert.equal(sent.to, "recrutement@lesjumeaux.ma");
  assert.equal(sent.replyTo, "candidate@example.com");
  assert.match(sent.text, /Candidat Test/);
  assert.match(sent.html, /&lt;script&gt;/);
  assert.doesNotMatch(sent.html, /<script>/);
  assert.equal(sent.attachments[0].content.toString(), pdf);
  assert.match(sent.attachments[0].filename, /^CV-[\da-f-]+\.pdf$/);
  assert.equal(response.headers.get("cache-control"), "no-store");
});

test("recruitment rejects invalid fields, missing consent, honey pot and cross-origin requests", async () => {
  let sends = 0;
  const deps = { limit: allow, send: async () => sends++ };
  for (const fields of [{ email: "invalid" }, { fullName: "Test\r\nBcc: victim@example.com" }, { consent: null }, { role: "Invented" }, { phone: "abcdefgh" }, { website: "spam" }, { message: "a".repeat(2001) }]) {
    assert.equal((await handleRecruitment(request(form(fields)), deps)).status, 400);
  }
  assert.equal((await handleRecruitment(request(form(), { origin: "https://other.example" }), deps)).status, 403);
  assert.equal(sends, 0);
});

test("recruitment rejects missing, empty, disguised, duplicate and oversized attachments", async () => {
  const deps = { limit: allow, send: async () => assert.fail("Must not send invalid CV") };
  for (const file of [null, new File([], "empty.pdf"), new File([pdf], "cv.exe"), new File(["not a pdf"], "cv.pdf", { type: "application/pdf" }), new File([pdf], "cv.pdf", { type: "text/html" }), new File(["%PDF-1.4 unfinished"], "cv.pdf")]) {
    const data = form();
    data.delete("cv");
    if (file) data.set("cv", file);
    assert.equal((await handleRecruitment(request(data), deps)).status, 400);
  }
  const duplicate = form(); duplicate.append("cv", new File([pdf], "extra.pdf"));
  assert.equal((await handleRecruitment(request(duplicate), deps)).status, 400);
  const oversized = form(); oversized.set("cv", new File([new Uint8Array(3 * 1024 * 1024 + 1)], "large.pdf"));
  assert.equal((await handleRecruitment(request(oversized), deps)).status, 413);
  const huge = request(form()); huge.headers.set("content-length", String(5 * 1024 * 1024));
  assert.equal((await handleRecruitment(huge, deps)).status, 413);
  const chunked = new Request("https://www.lesjumeaux.ma/api/recruitment", { method: "POST", headers: { "content-type": "multipart/form-data; boundary=test" }, body: new ReadableStream({ start(controller) { controller.enqueue(new Uint8Array(4 * 1024 * 1024)); controller.close(); } }), duplex: "half" });
  assert.equal((await handleRecruitment(chunked, deps)).status, 413);
});

test("recruitment exposes no SMTP error and only confirms after awaited mail acceptance", async () => {
  let finish;
  const pending = handleRecruitment(request(form()), { limit: allow, send: () => new Promise(resolve => { finish = resolve; }) });
  await new Promise(resolve => setTimeout(resolve, 25));
  let done = false; pending.then(() => { done = true; });
  assert.equal(done, false);
  finish(); assert.equal((await pending).status, 200);
  const response = await handleRecruitment(request(form()), { limit: allow, send: async () => { throw new Error("secret SMTP password"); } });
  assert.equal(response.status, 503);
  assert.doesNotMatch(await response.text(), /secret|password/);
});

test("recruitment rate limits before sending and fails closed when shared protection fails", async () => {
  const send = async () => assert.fail("Must not send");
  const throttled = await handleRecruitment(request(form()), { send, limit: async () => false });
  assert.equal(throttled.status, 429);
  assert.equal(throttled.headers.get("retry-after"), "3600");
  assert.equal((await handleRecruitment(request(form()), { send, limit: async () => { throw new Error("Redis unavailable"); } })).status, 503);
});

test("local and shared recruitment limits allow five attempts and reject the sixth", async () => {
  const originalEnv = { ...process.env };
  const originalFetch = globalThis.fetch;
  try {
    delete process.env.UPSTASH_REDIS_REST_URL; delete process.env.UPSTASH_REDIS_REST_TOKEN; delete process.env.VERCEL;
    const req = request(form(), { "x-forwarded-for": "192.0.2.27" });
    for (let i = 0; i < 5; i++) assert.equal(await limitRecruitment(req), true);
    assert.equal(await limitRecruitment(req), false);
    process.env.UPSTASH_REDIS_REST_URL = "https://redis.example"; process.env.UPSTASH_REDIS_REST_TOKEN = "test-token";
    globalThis.fetch = async (_url, options) => {
      const command = JSON.parse(options.body);
      assert.equal(command[0], "EVAL");
      assert.match(command[1], /EXPIRE/);
      assert.doesNotMatch(command[3], /192\.0\.2/);
      return Response.json({ result: 6 });
    };
    assert.equal(await limitRecruitment(req), false);
    globalThis.fetch = async () => Response.json({ error: "failure" });
    await assert.rejects(limitRecruitment(req));
  } finally { process.env = originalEnv; globalThis.fetch = originalFetch; }
});
