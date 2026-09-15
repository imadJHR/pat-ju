import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { load } from "./load-ts.mjs";

const { products } = load("data/products.ts");
const catalog = load("lib/public-catalog.ts");
const assistantCatalog = load("lib/whatsapp/assistant/catalog.ts");
const service = load("lib/whatsapp/assistant/service.ts");
const sitemapModule = load("app/sitemap.ts");

const duplicate157 = products.filter(product => product.id === "157");

test("every public product has exactly one unique deterministic slug and URL", () => {
  const slugs = catalog.publicProducts.map(product => product.slug);
  assert.ok(catalog.publicProducts.length > 0);
  assert.equal(new Set(slugs).size, slugs.length);
  for (const product of catalog.publicProducts) {
    assert.match(product.slug, /^[a-z0-9]+(?:-[a-z0-9]+)*$/);
    assert.equal(product.url, `${catalog.SITE_URL}/products/${product.slug}`);
    assert.equal(catalog.getPublicProductBySlug(product.slug)?.id, product.id);
  }
});

test("duplicate product names do not produce duplicate URLs", () => {
  const prestige = catalog.publicProducts.filter(product => product.name.fr === "Prestige Sablé");
  assert.ok(prestige.length > 1);
  assert.equal(new Set(prestige.map(product => product.url)).size, prestige.length);
  assert.ok(prestige.every(product => product.slug.startsWith("prestige-sable-")));
});

test("invalid, removed and non-public records are excluded from the shared public catalog", () => {
  assert.equal(duplicate157.length, 2);
  assert.deepEqual(catalog.getCatalogDataIssues().duplicateIds, ["157"]);
  assert.equal(catalog.publicProducts.some(product => product.id === "157"), false);
  assert.equal(catalog.getPublicProductsByIds(["157"]).length, 0);
  assert.equal(products.some(product => product.id === "97"), false);
  assert.equal(catalog.publicProducts.some(product => product.id === "97"), false);
  assert.equal(catalog.getPublicProductsByIds(["97"]).length, 0);
  assert.equal(catalog.getPublicProductBySlug("cake-double-chocolat"), undefined);
});

test("missing units and category casing normalize consistently", () => {
  const missingUnit = products.find(product => product.id === "4");
  const lowercaseCategory = products.find(product => product.id === "145");
  assert.equal(catalog.normalizeUnit(missingUnit), "kg");
  assert.equal(catalog.publicProducts.find(product => product.id === "4")?.normalizedUnit, "kg");
  assert.equal(catalog.normalizeCategoryKey(lowercaseCategory), "viennoiserie");
  assert.equal(catalog.publicProducts.find(product => product.id === "145")?.categoryLabel, "Viennoiserie");
});

test("sitemap includes every public product once and excludes non-public duplicate-id records", async () => {
  const entries = await sitemapModule.default();
  const urls = entries.map(entry => entry.url);
  assert.equal(new Set(urls).size, urls.length);
  for (const product of catalog.publicProducts) assert.ok(urls.includes(product.url), product.url);
  assert.equal(urls.some(url => url.includes("/products/quiche-poulet")), false);
  assert.equal(urls.some(url => url.includes("/products/cake-double-chocolat")), false);
  assert.equal(urls.some(url => url.includes("/api")), false);
});

test("chatbot search uses the shared public catalog and server-authoritative URLs", () => {
  assert.equal(assistantCatalog.searchProducts("Salés piquants").some(product => product.id === "157"), false);
  assert.deepEqual(assistantCatalog.searchProducts("Cake Double Chocolat"), []);
  const found = assistantCatalog.searchProducts("Gâteau Trian");
  const publicProduct = catalog.publicProducts.find(product => product.id === found[0]?.id);
  assert.equal(found[0]?.url, publicProduct?.url);
  const rendered = service.renderProducts(found, "fr", true);
  assert.match(rendered, /https:\/\/www\.lesjumeaux\.ma\/products\//);
});

test("product page and product cards expose crawlable product links without fake rating JSON-LD", () => {
  const pageSource = readFileSync("app/products/[slug]/page.tsx", "utf8");
  const cardSource = readFileSync("components/product-card.tsx", "utf8");
  assert.match(pageSource, /generateStaticParams/);
  assert.match(pageSource, /notFound\(\)/);
  assert.match(pageSource, /generateMetadata/);
  assert.match(pageSource, /BreadcrumbList/);
  assert.match(pageSource, /"@type": "Product"/);
  assert.match(pageSource, /priceCurrency: "MAD"/);
  assert.doesNotMatch(pageSource, /aggregateRating|review|brand|gtin|mpn/i);
  assert.match(cardSource, /<Link href=\{`\/products\/\$\{product\.slug\}`\}/);
});
