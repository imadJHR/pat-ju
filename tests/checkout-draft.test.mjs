import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { load } from "./load-ts.mjs";

const { draftOrder, localSlot } = load("lib/checkout-draft.ts");
const now = new Date("2027-01-01T12:00:00Z");
const line = { name: "Test & اختبار", unit: "kg", quantity: 0.25, price: 210 };
const make = (items = [line], mode = "delivery", ref = "LJ-20270101-ABC123", slot = "2027-01-02T15:30") =>
  draftOrder(items, mode, slot, ref, now, "Client • Test");

test("draft uses the official number, proper URL encoding and fractional kg", () => {
  const { link, message } = make();
  const url = new URL(link);
  assert.equal(url.origin + url.pathname, "https://wa.me/212603160046");
  assert.equal(url.searchParams.get("text"), message);
  assert.match(message, /Test & اختبار × 0.25 kg/);
  assert.match(message, /82.50 MAD/);
  assert.match(message, /02\/01\/2027 à 15:30/);
  assert.match(make([{ ...line, name: { fr: "Essai" } }]).message, /Essai/);
});

test("four pickup locations exclude shipping, free delivery starts at 500", () => {
  const shops = ["01","02","03","04"].map(mode => make([line], mode).message);
  assert.equal(new Set(shops).size, 4);
  for (const text of shops) assert.match(text, /Retrait.*\n.*\nTotal estimé • 52.50 MAD/);
  const piece = { ...line, unit: "piece", quantity: 2, price: 250 };
  assert.match(make([piece]).message, /Total estimé • 500.00 MAD/);
  assert.match(make([{ ...piece, price: 249 }]).message, /Total estimé • 528.00 MAD/);
});

test("reject invalid or empty drafts and past slots", () => {
  assert.equal(localSlot(now), "2027-01-01T13:00");
  assert.throws(() => make([]));
  assert.throws(() => make([line], "99"));
  assert.throws(() => make([{ ...line, unit: "piece" }]));
  assert.throws(() => make([{ ...line, price: NaN }]));
  assert.throws(() => make([line], "delivery", undefined, localSlot(now)));
  assert.throws(() => make([line], "delivery", undefined, "2027-02-30T14:00"));
  assert.throws(() => make([line], "delivery", "invalid"));
});

test("preserve ambiguous order reference and keep long drafts available for manual copy", () => {
  const retry = make([line], "delivery", "ORD-1234567890123");
  assert.match(retry.message, /déjà été reçue/);
  assert.match(retry.message, /ORD-1234567890123/);
  const long = make(Array(80).fill(line));
  assert.equal(long.link, null);
  assert.equal(long.message.split("Test &").length, 81);
});

test("draft flow does not submit online orders, clear carts or require login", () => {
  const page = readFileSync("app/checkout/whatsapp/page.tsx", "utf8");
  assert.doesNotMatch(page, /fetch\(|clearCart|onOrderComplete|useAuth|localStorage/);
  const drawer = readFileSync("components/cart-drawer.tsx", "utf8");
  assert.match(drawer, /href="\/checkout\/whatsapp"/);
  assert.doesNotMatch(drawer, /href="\/checkout"/);
  assert.match(readFileSync("app/checkout/page.tsx", "utf8"), /from "\.\/whatsapp\/page"/);
});

test("custom cake draft uses the same official recipient, including long-message fallback", () => {
  const { messageDraft } = load("lib/checkout-draft.ts");
  assert.equal(messageDraft("Prix & date").link, "https://wa.me/212603160046?text=Prix%20%26%20date");
  assert.equal(messageDraft("x".repeat(2000)).link, null);
});

const { customerDetails } = load("lib/checkout-draft.ts");
function details(changes = {}) {
  const data = new FormData();
  const values = { firstName: "Test", lastName: "Client", phone: "06 00 00 00 00",
    mode: "delivery", address: "12 rue Exemple", city: "Ville test", slot: "2027-01-02T15:30", ...changes };
  for (const [key, value] of Object.entries(values)) data.set(key, value);
  return customerDetails(data, now);
}

test("delivery includes contact details and notes exactly once", () => {
  const client = details({notes:"Sans sucre & cacao"});
  const draft = draftOrder([line], client.mode, client.slot, "LJ-20270101-ABC123", now, client.lines);
  const message = new URL(draft.link).searchParams.get("text");
  assert.match(message, /Test Client/);
  assert.match(message, /0600000000/);
  assert.match(message, /12 rue Exemple, Ville test/);
  assert.equal(message.split("Sans sucre & cacao").length, 2);
  assert.doesNotMatch(message, /préciser dans la discussion/);
});

test("pickup ignores previous address and accepts international phone formats", () => {
  for (const mode of ["01","02","03","04"]) {
    const client = details({mode, phone:"00212 600000000"});
    assert.match(client.lines, /\+212600000000/);
    assert.doesNotMatch(client.lines, /Exemple|Ville test|Adresse|Notes/);
    assert.match(client.fulfillment, /Retrait/);
  }
  assert.match(details({phone:"+33 6 00 00 00 00"}).lines, /\+33600000000/);
});

test("invalid or missing customer details cannot generate a preview", () => {
  for (const change of [{firstName:"   "},{lastName:"123"},{phone:"06"},{phone:"+2121"},{city:""},{address:"  "},{mode:"XX"},{slot:"2001-01-01T10:00"}]) {
    assert.throws(() => details(change));
  }
});

test("both forms validate contacts, invalidate stale previews and avoid storing customer data", () => {
  for (const file of ["components/custom-cake-form.tsx","app/checkout/whatsapp/page.tsx"]) {
    const source = readFileSync(file,"utf8");
    assert.match(source, /<CustomerFields/);
    assert.match(source, /customerDetails\(/);
    assert.match(source, /setPreview\(undefined\)/);
    assert.doesNotMatch(source, /localStorage|sessionStorage|fetch\(|href=\{(?:draft|preview)\.link/);
  }
});
