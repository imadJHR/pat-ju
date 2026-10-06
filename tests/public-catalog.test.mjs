import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { load } from "./load-ts.mjs";

const { products } = load("data/products.ts");
const { blogPosts } = load("data/blog-posts.ts");
const catalog = load("lib/public-catalog.ts");
const categoryPages = load("lib/product-categories.ts");
const productCopy = load("lib/product-copy.ts");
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

test("corrected display names preserve established product slugs", () => {
  const expected = new Map([
    ["47", ["Pain au chocolat", "pain-aux-chocolat"]],
    ["57", ["Croissant Crème Amandes", "croissant-creme-amandes"]],
    ["59", ["Nems au poulet", "nems-aux-poulet"]],
    ["67", ["Muffin Chocolat", "moffin-chocolat"]],
    ["129", ["Trompe-l'œil Café", "trompe-l-il-cafe"]],
  ]);
  for (const [id, [name, slug]] of expected) {
    const product = catalog.publicProducts.find(item => item.id === id);
    assert.equal(product?.name.fr, name);
    assert.equal(product?.slug, slug);
  }
});

test("known generic product copy is suppressed and metadata uses only verified catalog fields", () => {
  const generic = "Pâtisserie délicate en forme de fleur avec une saveur exceptionnelle.";
  assert.equal(productCopy.getPublicProductDescription(generic), "");
  assert.equal(productCopy.getPublicProductDescription("Description spécifique au produit."), "Description spécifique au produit.");
  const metadata = productCopy.getProductMetaDescription({
    id: "8", name: "Gâteaux marocains", category: "Pâtisseries", price: 120, unit: "kg",
  });
  assert.match(metadata, /Gâteaux marocains/);
  assert.match(metadata, /Pâtisseries/);
  assert.match(metadata, /120 MAD\/kg/);
  assert.doesNotMatch(metadata, /fleur|exceptionnelle|Casablanca|fait maison|en stock/i);
});

test("invalid, removed and non-public records are excluded from the shared public catalog", () => {
  assert.equal(duplicate157.length, 2);
  assert.deepEqual(catalog.getCatalogDataIssues().duplicateIds, ["157"]);
  assert.equal(catalog.publicProducts.some(product => product.id === "157"), false);
  assert.equal(catalog.getPublicProductsByIds(["157"]).length, 0);
  assert.equal(products.some(product => product.id === "97"), false);
  assert.equal(catalog.publicProducts.some(product => product.id === "97"), false);
  assert.equal(catalog.getPublicProductsByIds(["97"]).length, 0);
  for (const id of ["90", "91", "108", "114", "158", "159", "168"]) {
    assert.equal(products.some(product => product.id === id), false);
    assert.equal(catalog.publicProducts.some(product => product.id === id), false);
  }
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

test("related products are deterministic, same-category, distinct, and exclude duplicate identities", () => {
  const identityGroups = [["7", "8", "9"], ["14", "15", "16", "17", "18", "19"], ["31", "42"], ["52", "71"]];
  for (const product of catalog.publicProducts) {
    const related = catalog.getRelatedPublicProducts(product);
    assert.equal(related.length, 6);
    assert.equal(new Set(related.map(item => item.id)).size, related.length);
    assert.ok(related.every(item => item.id !== product.id && item.slug !== product.slug && item.categoryKey === product.categoryKey));
    assert.deepEqual(related.map(item => item.slug), catalog.getRelatedPublicProducts(product).map(item => item.slug));
    for (const group of identityGroups) {
      if (group.includes(product.id)) assert.ok(related.every(item => !group.includes(item.id)));
    }
  }
});

test("catalog pagination and category navigation remain crawlable server-rendered links", () => {
  const pageSource = readFileSync("app/products/page.tsx", "utf8");
  const clientSource = readFileSync("app/products/ProductsClient.tsx", "utf8");
  assert.match(pageSource, /searchParams/);
  assert.match(pageSource, /initialPage/);
  assert.match(clientSource, /href=\{pageHref\(pageNum\)\}/);
  assert.match(clientSource, /PUBLIC_CATEGORIES\.map|Object\.entries\(PUBLIC_CATEGORIES\)/);
  assert.doesNotMatch(clientSource, /useSearchParams|LOCAL_STORAGE_PAGE_KEY|handlePageChange/);
});

test("robots and social metadata use public routes and existing image assets", () => {
  const robotsSource = readFileSync("app/robots.ts", "utf8");
  const proxySource = readFileSync("proxy.ts", "utf8");
  const metadataSources = [
    readFileSync("app/layout.tsx", "utf8"),
    readFileSync("app/page.tsx", "utf8"),
    readFileSync("app/products/page.tsx", "utf8"),
    readFileSync("app/about/page.tsx", "utf8"),
  ].join("\n");
  assert.match(robotsSource, /siteUrl\("\/sitemap\.xml"\)/);
  assert.match(proxySource, /robots/);
  assert.doesNotMatch(metadataSources, /og-image\.png|images\/og-image|images\/twitter-card|ADD_YOUR_BING_CODE/);
  for (const asset of ["public/a1.jpg", "public/a2.jpg"]) assert.ok(readFileSync(asset).byteLength > 0);
});

test("sitemap includes every public product once and excludes non-public duplicate-id records", async () => {
  const entries = await sitemapModule.default();
  const urls = entries.map(entry => entry.url);
  assert.equal(new Set(urls).size, urls.length);
  assert.equal(entries.length, 7 + categoryPages.PRODUCT_CATEGORY_PAGES.length + catalog.publicProducts.length + blogPosts.length);
  assert.equal(entries.length, 140);
  assert.ok(urls.every(url => url === `${catalog.SITE_URL}/` || url.startsWith(`${catalog.SITE_URL}/`)));
  for (const post of blogPosts) assert.ok(urls.includes(`${catalog.SITE_URL}/blog/${post.slug}`));
  for (const product of catalog.publicProducts) assert.ok(urls.includes(product.url), product.url);
  for (const category of categoryPages.PRODUCT_CATEGORY_PAGES) assert.ok(urls.includes(`${catalog.SITE_URL}/products/${category.slug}`));
  assert.equal(urls.some(url => url.includes("?")), false);
  assert.equal(urls.some(url => url.includes("/products/quiche-poulet")), false);
  assert.equal(urls.some(url => url.includes("/products/cake-double-chocolat")), false);
  assert.equal(urls.some(url => url.includes("/api")), false);
});

test("category landing configuration resolves only public products and has distinct metadata", () => {
  const { PRODUCT_CATEGORY_PAGES: categories, getProductsForCategory, getProductCategoryMetadata } = categoryPages;
  assert.deepEqual(categories.map(category => category.slug), ["patisseries", "beldi", "viennoiserie", "boulangerie"]);
  assert.deepEqual(categories.map(category => getProductsForCategory(category).length), [56, 13, 28, 18]);
  const titles = categories.map(category => getProductCategoryMetadata(category).title.absolute);
  const canonicals = categories.map(category => getProductCategoryMetadata(category).alternates.canonical);
  assert.equal(new Set(titles).size, categories.length);
  assert.equal(new Set(canonicals).size, categories.length);
  for (const category of categories) {
    const pageProducts = getProductsForCategory(category);
    assert.ok(pageProducts.every(product => product.categoryKey === category.key));
    assert.ok(pageProducts.every(product => catalog.getPublicProductBySlug(product.slug)));
  }
  assert.equal(categoryPages.getProductCategoryByKey("sale"), undefined);
  assert.deepEqual(categories.map(category => categoryPages.getCategoryPageCount(category, 12)), [5, 2, 3, 2]);
  assert.equal(getProductCategoryMetadata(categories[0], 2).alternates.canonical, `${catalog.SITE_URL}/products/patisseries?page=2`);
  for (const category of categories) {
    const routeSource = readFileSync(`app/products/${category.slug}/page.tsx`, "utf8");
    assert.match(routeSource, /generateMetadata/);
    assert.match(routeSource, /CategoryLanding/);
  }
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
  const productsClientSource = readFileSync("app/products/ProductsClient.tsx", "utf8");
  const legacyProductsClientSource = readFileSync("app/products/ProductsPageClient.tsx", "utf8");
  const rootLayoutSource = readFileSync("app/layout.tsx", "utf8");
  const cardSource = readFileSync("components/product-card.tsx", "utf8");
  const catalogClientSource = readFileSync("app/products/ProductsClient.tsx", "utf8");
  const catalogPageSource = readFileSync("app/products/page.tsx", "utf8");
  assert.match(pageSource, /generateStaticParams/);
  assert.match(pageSource, /notFound\(\)/);
  assert.match(pageSource, /generateMetadata/);
  assert.match(pageSource, /BreadcrumbList/);
  assert.match(pageSource, /"@type": "Product"/);
  assert.match(pageSource, /priceCurrency: "MAD"/);
  assert.doesNotMatch(pageSource, /"aggregateRating"|"review"|"brand"|"gtin"|"mpn"/i);
  assert.doesNotMatch(pageSource, /sku:|availability:|description,\s*sku/i);
  const catalogJsonLd = catalogClientSource.split("{/* JSON-LD */}")[1] || "";
  assert.doesNotMatch(catalogJsonLd, /description:|availability:/);
  assert.match(catalogPageSource, /export async function generateMetadata/);
  assert.match(catalogPageSource, /\?page=\$\{page\}/);
  assert.match(pageSource, /title: \{ absolute: `\$\{name\} \| Les Jumeaux` \}/);
  assert.match(pageSource, /getPublicProductDescription/);
  assert.match(pageSource, /: "\/products"/);
  assert.doesNotMatch(productsClientSource, /"@type":\s*"AggregateRating"/);
  assert.doesNotMatch(legacyProductsClientSource, /yoursite\.com/);
  assert.doesNotMatch(rootLayoutSource, /SearchAction/);
  assert.match(cardSource, /<Link href=\{`\/products\/\$\{product\.slug\}`\}/);
});
