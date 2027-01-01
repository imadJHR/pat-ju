import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import path from "node:path";
import { test } from "node:test";
import { load } from "./load-ts.mjs";

const { products } = load("data/products.ts");
const { blogPosts } = load("data/blog-posts.ts");
const { BUSINESS_INFO } = load("data/business.ts");
const site = load("lib/site.ts");
const catalog = load("lib/public-catalog.ts");
const categoryPages = load("lib/product-categories.ts");
const productCopy = load("lib/product-copy.ts");
const assistantCatalog = load("lib/whatsapp/assistant/catalog.ts");
const service = load("lib/whatsapp/assistant/service.ts");
const sitemapModule = load("app/sitemap.ts");
const robotsModule = load("app/robots.ts");
const routing = load("lib/proxy-routing.ts");
const jsonLdLib = load("lib/json-ld.ts");
const globalJsonLdLib = load("lib/global-json-ld.ts");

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
  const routingSource = readFileSync("lib/proxy-routing.ts", "utf8");
  const metadataSources = [
    readFileSync("app/layout.tsx", "utf8"),
    readFileSync("app/page.tsx", "utf8"),
    readFileSync("app/products/page.tsx", "utf8"),
    readFileSync("app/about/page.tsx", "utf8"),
  ].join("\n");
  assert.match(robotsSource, /siteUrl\("\/sitemap\.xml"\)/);
  assert.match(routingSource, /robots/);
  assert.match(proxySource, /classifyProxyPath/);
  assert.equal(routing.classifyProxyPath("/robots.txt"), "public");
  assert.equal(routing.classifyProxyPath("/sitemap.xml"), "public");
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
  assert.match(rendered, /^https:\/\/lesjumeaux\.ma\/products\//m);
  assert.doesNotMatch(rendered, /www\.lesjumeaux\.ma/);
  assert.match(found[0]?.imageUrl ?? "", /^https:\/\/lesjumeaux\.ma\//);
});

test("official canonical domain is https://lesjumeaux.ma without www", () => {
  const official = "https://lesjumeaux.ma";
  assert.equal(site.SITE_URL, official);
  assert.equal(catalog.SITE_URL, official);
  assert.equal(site.siteUrl("/"), `${official}/`);
  assert.equal(site.siteUrl("/products"), `${official}/products`);
  assert.equal(site.siteUrl("/products/patisseries?page=2"), `${official}/products/patisseries?page=2`);
  assert.ok(catalog.publicProducts.length > 0);
  for (const product of catalog.publicProducts) {
    assert.equal(product.url, `${official}/products/${product.slug}`);
    assert.equal(new URL(product.url).origin, official);
    assert.equal(new URL(product.url).hostname, "lesjumeaux.ma");
    assert.doesNotMatch(product.url, /www\./);
  }
  assert.equal(BUSINESS_INFO.website, official);
  for (const url of Object.values(BUSINESS_INFO.ordering).filter(value => typeof value === "string" && value.startsWith("https://"))) {
    assert.equal(new URL(url).origin, official);
    assert.doesNotMatch(url, /www\./);
  }
});

test("sitemap, robots, Open Graph, Twitter and structured data sources share the official canonical origin", async () => {
  const official = "https://lesjumeaux.ma";
  const entries = await sitemapModule.default();
  assert.equal(entries.length, 140);
  for (const entry of entries) {
    assert.equal(new URL(entry.url).origin, official);
    assert.doesNotMatch(entry.url, /www\.lesjumeaux\.ma/);
  }

  const robots = robotsModule.default();
  assert.equal(robots.sitemap, `${official}/sitemap.xml`);
  assert.deepEqual(robots.rules, { userAgent: "*", allow: "/", disallow: ["/api/", "/admin/"] });

  for (const category of categoryPages.PRODUCT_CATEGORY_PAGES) {
    const metadata = categoryPages.getProductCategoryMetadata(category);
    assert.equal(metadata.alternates.canonical, `${official}/products/${category.slug}`);
    assert.equal(metadata.openGraph.url, `${official}/products/${category.slug}`);
    assert.ok(metadata.openGraph.images.every(image => new URL(image.url).origin === official));
    assert.ok(metadata.twitter.images.every(image => new URL(image).origin === official));
  }
  const pageTwo = categoryPages.getProductCategoryMetadata(categoryPages.PRODUCT_CATEGORY_PAGES[0], 2);
  assert.equal(pageTwo.alternates.canonical, `${official}/products/patisseries?page=2`);
  assert.equal(pageTwo.openGraph.url, `${official}/products/patisseries?page=2`);

  const seoSources = [
    "app/layout.tsx",
    "app/page.tsx",
    "app/about/page.tsx",
    "app/contact/layout.tsx",
    "app/blog/page.tsx",
    "app/blog/[slug]/page.tsx",
    "app/products/page.tsx",
    "app/products/[slug]/page.tsx",
    "app/products/ProductsClient.tsx",
    "app/products/_components/category-landing.tsx",
    "app/demande-gateau-personnalise/page.tsx",
    "app/politique-de-confidentialite/page.tsx",
    "app/recrutement/page.tsx",
    "app/robots.ts",
    "app/sitemap.ts",
    "data/business.ts",
    "lib/public-catalog.ts",
    "lib/product-categories.ts",
    "lib/whatsapp/assistant/catalog.ts",
    "lib/whatsapp/assistant/service.ts",
  ];
  for (const file of seoSources) {
    const source = readFileSync(file, "utf8");
    assert.doesNotMatch(source, /https?:\/\/(?:www\.)?lesjumeaux\.ma/i, `${file} must not hard-code the canonical host`);
    assert.doesNotMatch(source, /www\.lesjumeaux\.ma/i, `${file} must not hard-code www`);
    assert.match(source, /SITE_URL|siteUrl\(|BUSINESS_INFO/, `${file} must derive absolute URLs from SITE_URL/siteUrl`);
  }

  const pageSource = readFileSync("app/products/[slug]/page.tsx", "utf8");
  assert.match(pageSource, /image: product\.images\.map\(image => image\.startsWith\("http"\) \? image : `\$\{SITE_URL\}\$\{image\}`\)/);
  assert.match(pageSource, /offers:\s*\{[\s\S]*?url: product\.url/);
  assert.match(pageSource, /\{ name, item: product\.url \}/);
  const catalogClientSource = readFileSync("app/products/ProductsClient.tsx", "utf8");
  const catalogJsonLd = catalogClientSource.split("{/* JSON-LD */}")[1] || "";
  assert.match(catalogJsonLd, /url: product\.url/);
  assert.match(catalogJsonLd, /image: product\.images\[0\]\.startsWith\("http"\) \? product\.images\[0\] : `\$\{SITE_URL\}\$\{product\.images\[0\]\}`/);
  const categoryLandingSource = readFileSync("app/products/_components/category-landing.tsx", "utf8");
  assert.match(categoryLandingSource, /item: SITE_URL/);
  assert.match(categoryLandingSource, /item: `\$\{SITE_URL\}\/products\/\$\{category\.slug\}`/);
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

const APP_DIR = "app";
const ROUTE_FILE = /^(page|route)\.(?:tsx?|jsx?)$/;
const METADATA_ROUTE = /^(opengraph-image|twitter-image|icon|apple-icon|manifest)\.(?:tsx?|jsx?)$/;
const SPECIAL_ROUTES = new Map([
  ["robots.ts", "/robots.txt"],
  ["robots.js", "/robots.txt"],
  ["sitemap.ts", "/sitemap.xml"],
  ["sitemap.js", "/sitemap.xml"],
]);
const STATIC_METADATA_FILES = new Set(["favicon.ico"]);

function scanAppRouteFiles(dir = APP_DIR) {
  const files = [];
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    if (entry.name.startsWith("_") || entry.name.startsWith("@")) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) files.push(...scanAppRouteFiles(full));
    else files.push(full);
  }
  return files;
}

function samplePathsForSegments(segments) {
  const optionalCatchAll = segments.some((segment) => /^\[\[\.\.\..+\]\]$/.test(segment));
  const materialize = (includeOptionalCatchAll) => {
    const parts = [];
    for (const segment of segments) {
      if (/^\[\[\.\.\..+\]\]$/.test(segment)) {
        if (includeOptionalCatchAll) parts.push("coverage", "nested");
      } else if (/^\[\.\.\..+\]$/.test(segment)) {
        parts.push("coverage", "nested");
      } else if (/^\[[^/]+\]$/.test(segment)) {
        parts.push("sample");
      } else {
        parts.push(segment);
      }
    }
    return `/${parts.join("/")}`;
  };
  const samples = [materialize(false)];
  if (optionalCatchAll) {
    const nested = materialize(true);
    if (!samples.includes(nested)) samples.push(nested);
  }
  return {
    samples,
    urlPattern: `/${segments.join("/")}`,
    dynamic: segments.some((segment) => /^\[/.test(segment)),
    catchAll: segments.some((segment) => /^\[\[?\.\.\./.test(segment)),
  };
}

function discoverAppRoutes() {
  const routes = [];
  for (const file of scanAppRouteFiles()) {
    const relative = path.relative(APP_DIR, file).split(path.sep);
    const basename = relative[relative.length - 1];
    const segments = relative.slice(0, -1).filter((segment) => !/^\(.+\)$/.test(segment));
    const displayFile = `app/${relative.join("/")}`;
    if (STATIC_METADATA_FILES.has(basename)) {
      routes.push({ file: displayFile, kind: "static", samples: [`/${basename}`], urlPattern: `/${basename}`, dynamic: false, catchAll: false });
      continue;
    }
    if (SPECIAL_ROUTES.has(basename)) {
      const url = SPECIAL_ROUTES.get(basename);
      routes.push({ file: displayFile, kind: "metadata", samples: [url], urlPattern: url, dynamic: false, catchAll: false });
      continue;
    }
    const routeMatch = basename.match(ROUTE_FILE);
    if (routeMatch) {
      routes.push({ file: displayFile, kind: routeMatch[1], ...samplePathsForSegments(segments) });
      continue;
    }
    const metadataMatch = basename.match(METADATA_ROUTE);
    if (metadataMatch) {
      const metadataSegment = metadataMatch[1] === "manifest" ? "manifest.webmanifest" : metadataMatch[1];
      routes.push({ file: displayFile, kind: "metadata", ...samplePathsForSegments([...segments, metadataSegment]) });
    }
  }
  return routes.sort((a, b) => a.urlPattern.localeCompare(b.urlPattern) || a.file.localeCompare(b.file));
}

function assertRoutesClassified(routes) {
  for (const route of routes) {
    if (route.kind === "static") {
      assert.equal(route.samples.length, 1);
      assert.equal(routing.isKnownNonPublicRoute(route.samples[0]), false);
      continue;
    }
    for (const sample of route.samples) {
      const classification = routing.classifyProxyPath(sample);
      assert.ok(
        classification === "public" || classification === "clerk",
        `unclassified application route ${route.file} (${route.urlPattern}) sample ${sample} -> ${classification}`,
      );
    }
  }
}

test("every application route is explicitly classified public or Clerk-delegated", () => {
  const routes = discoverAppRoutes();
  assert.ok(routes.length >= 33, `expected the full app route inventory, got ${routes.length}`);
  assertRoutesClassified(routes);

  const dynamicPatterns = routes.filter((route) => route.dynamic).map((route) => route.urlPattern);
  for (const expected of ["/blog/[slug]", "/products/[slug]", "/api/admin/users/[id]"]) {
    assert.ok(dynamicPatterns.includes(expected), `${expected} dynamic route must be discovered`);
  }
  const catchAllPatterns = routes.filter((route) => route.catchAll).map((route) => route.urlPattern);
  for (const expected of ["/sign-in/[[...sign-in]]", "/sign-up/[[...sign-up]]"]) {
    assert.ok(catchAllPatterns.includes(expected), `${expected} catch-all route must be discovered`);
    const route = routes.find((item) => item.urlPattern === expected);
    assert.equal(route.samples.length, 2, `${expected} must test both the base and nested paths`);
  }
  assert.ok(routes.some((route) => route.urlPattern === "/recrutement/opengraph-image"));
  assert.ok(routes.some((route) => route.urlPattern === "/api/whatsapp/webhook"));
});

test("proxy classification preserves public, Clerk, webhook and unknown paths", () => {
  const publicPaths = [
    "/", "/about", "/contact", "/blog", "/blog/sample", "/checkout", "/politique-de-confidentialite",
    "/demande-gateau-personnalise", "/maintenance", "/products", "/products/sample",
    "/products/patisseries", "/products/beldi", "/products/boulangerie", "/products/viennoiserie",
    "/recrutement", "/recrutement/opengraph-image", "/robots.txt", "/sitemap.xml", "/api/whatsapp/webhook",
  ];
  for (const pathname of publicPaths) {
    assert.equal(routing.classifyProxyPath(pathname), "public", pathname);
  }

  const clerkPaths = [
    "/sign-in", "/sign-in/foo", "/sign-in/foo/bar", "/sign-up", "/sign-up/foo",
    "/admin/users", "/admin/users/", "/explore-sitemap", "/explore-sitemap/results",
    "/api/auth/me", "/api/auth/me/", "/api/checkout-order", "/api/admin/users",
    "/api/admin/users/sample", "/api/custom-cake", "/api/recruitment", "/api/sitemap",
  ];
  for (const pathname of clerkPaths) {
    assert.equal(routing.classifyProxyPath(pathname), "clerk", pathname);
  }

  const unknownPaths = [
    "/foo", "/foo/bar", "/menu", "/produits", "/gateaux", "/product", "/collections/all",
    "/wp-login.php", "/sitemap_index.xml", "/products/a/b", "/products/beldi/extra",
    "/blog/a/b", "/blog/art-making-perfect-chebakia/extra", "/admin", "/admin/foo",
    "/admin/users/extra", "/whatsapp-operator", "/api/whatsapp/coexistence/status", "/business",
    "/api/foo-unknown", "/api/auth/me/extra", "/api/admin/users/x/y", "/api/whatsapp/webhook/extra",
    "/api/whatsapp/unknown", "/API/auth/me", "/Admin/users", "//foo", "/foo/../bar",
    "/recrutement/opengraph-image/extra", "/api/whatsapp/webhook/",
  ];
  for (const pathname of unknownPaths) {
    assert.equal(routing.classifyProxyPath(pathname), "not-found", pathname);
  }

  // Normalization differences: encoded variants of existing non-public routes must
  // still be delegated to Clerk, never treated as unknown.
  for (const pathname of ["/%61pi/auth/me", "/api/%61uth/me", "/api/auth/%6de", "/admin%2Fusers", "/api%2Fauth%2Fme", "/api//auth/me"]) {
    assert.equal(routing.classifyProxyPath(pathname), "clerk", pathname);
  }
  assert.equal(routing.classifyProxyPath("/products%2Fpatisseries"), "public");
  assert.equal(routing.classifyProxyPath("/products//patisseries"), "public");
});

test("proxy routing rejects unhandled rewrites, aliases and normalization settings", () => {
  const config = load("next.config.ts").default;
  assert.equal(config.rewrites, undefined, "new rewrites must be classified in lib/proxy-routing.ts");
  assert.equal(config.redirects, undefined);
  assert.equal(config.basePath, undefined);
  assert.equal(config.i18n, undefined);
  assert.ok(!config.trailingSlash, "trailingSlash must stay disabled or be classified");
  assert.ok(!config.skipTrailingSlashRedirect, "skipTrailingSlashRedirect must stay disabled or be classified");
  const proxySource = readFileSync("proxy.ts", "utf8");
  assert.match(proxySource, /classifyProxyPath\(pathname\) === "clerk"/);
  assert.equal((proxySource.match(/NextResponse\.rewrite\(/g) || []).length, 1);
  assert.match(proxySource, /maintenanceUrl/);
});

test("recrutement Open Graph image is static, public and contains no private data source", () => {
  const source = readFileSync("app/recrutement/opengraph-image.tsx", "utf8");
  assert.match(source, /ImageResponse/);
  assert.doesNotMatch(source, /process\.env|fetch\(|@clerk|readFile|node:fs|database|redis/i);
  assert.equal(routing.classifyProxyPath("/recrutement/opengraph-image"), "public");
});

test("Clerk-protected API handler fails closed when called without Clerk middleware context", async () => {
  const { GET } = load("app/api/auth/me/route.ts");
  await assert.rejects(
    async () => {
      await GET(new Request("http://localhost/api/auth/me"));
    },
    /Clerk: getAuth\(\) was called but Clerk can't detect usage of clerkMiddleware\(\)/,
  );
});

test("route coverage test fails for a new unclassified application route", () => {
  assert.throws(
    () => assertRoutesClassified([
      { file: "app/future-unclassified/page.tsx", kind: "page", urlPattern: "/future-unclassified", samples: ["/future-unclassified"], dynamic: false, catchAll: false },
    ]),
    /unclassified application route app\/future-unclassified\/page\.tsx/,
  );
});

test("proxy falls through to NextResponse.next for unknown and public paths without Clerk", async () => {
  const proxy = load("proxy.ts").default;
  const makeRequest = (pathname) => {
    const url = new URL(`http://localhost${pathname}`);
    const request = new Request(url);
    request.nextUrl = url;
    return request;
  };
  for (const pathname of ["/foo", "/foo/bar", "/wp-login.php", "/sitemap_index.xml", "/recrutement/opengraph-image", "/politique-de-confidentialite"]) {
    const response = await proxy(makeRequest(pathname), {});
    assert.equal(response.headers.get("x-middleware-next"), "1", pathname);
  }
  const webhook = await proxy(makeRequest("/api/whatsapp/webhook"), {});
  assert.equal(webhook.headers.get("x-middleware-next"), "1", "webhook bypass");
});

test("A3 JSON-LD serializer escapes HTML-sensitive characters and round-trips data", () => {
  const data = {
    "@context": "https://schema.org",
    "@type": "Thing",
    name: "</script><script>alert(\"x\")</script> & >",
    note: "line\u2028separator\u2029end",
  };
  const raw = jsonLdLib.serializeJsonLd(data);
  assert.deepEqual(JSON.parse(raw), data);
  assert.doesNotMatch(raw, /[<>&\u2028\u2029]/);
  assert.match(raw, /\\u003c\/script\\u003e/);
  assert.match(raw, /\\u0026/);
  assert.match(raw, /\\u2028/);
  assert.match(raw, /\\u2029/);
  assert.throws(() => jsonLdLib.serializeJsonLd(undefined), /JSON-LD data must be JSON-serializable/);
});

test("A3 global JSON-LD preserves Organization, WebSite and Bakery data with canonical IDs", () => {
  const official = "https://lesjumeaux.ma";
  const data = globalJsonLdLib.buildGlobalJsonLd();
  assert.equal(data["@context"], "https://schema.org");
  const graph = data["@graph"];
  assert.equal(graph.length, 2 + BUSINESS_INFO.locations.length);
  assert.deepEqual(graph.map((node) => node["@type"]), [
    "Organization",
    "WebSite",
    ...BUSINESS_INFO.locations.map(() => "Bakery"),
  ]);

  const [organization, website, ...bakeries] = graph;
  assert.equal(organization["@id"], `${site.SITE_URL}/#organization`);
  assert.equal(organization.name, BUSINESS_INFO.name);
  assert.equal(organization.url, official);
  assert.equal(organization.logo, `${official}/logo.png`);
  assert.equal(organization.email, BUSINESS_INFO.contact.email);
  assert.equal(organization.telephone, BUSINESS_INFO.contact.phone);
  assert.equal(website["@id"], `${site.SITE_URL}/#website`);
  assert.deepEqual(website.publisher, { "@id": `${site.SITE_URL}/#organization` });
  assert.equal(website.url, official);

  for (const [index, location] of BUSINESS_INFO.locations.entries()) {
    const bakery = bakeries[index];
    assert.equal(bakery["@id"], `${site.SITE_URL}/#location-${location.number}`);
    assert.equal(bakery.name, location.name);
    assert.equal(bakery.telephone, location.phone);
    assert.deepEqual(bakery.address, { "@type": "PostalAddress", ...location.postalAddress });
    assert.equal(bakery.openingHoursSpecification.length, location.openingHours.length);
    assert.equal(bakery.hasMap, location.mapUrl);
    assert.deepEqual(bakery.parentOrganization, { "@id": `${site.SITE_URL}/#organization` });
  }

  const serialized = jsonLdLib.serializeJsonLd(data);
  assert.deepEqual(JSON.parse(serialized), data);
  assert.match(serialized, /https:\/\/lesjumeaux\.ma\/#organization/);
  assert.doesNotMatch(serialized, /www\.lesjumeaux\.ma/);
});

test("A3 root layout renders global JSON-LD through the server JsonLd component", () => {
  const layoutSource = readFileSync("app/layout.tsx", "utf8");
  assert.match(layoutSource, /import \{ JsonLd \} from "@\/components\/json-ld"/);
  assert.match(layoutSource, /import \{ buildGlobalJsonLd \} from "@\/lib\/global-json-ld"/);
  assert.match(layoutSource, /const jsonLd = buildGlobalJsonLd\(\)/);
  assert.equal((layoutSource.match(/<JsonLd id="json-ld" data=\{jsonLd\} \/>/g) || []).length, 1);
  assert.doesNotMatch(layoutSource, /<Script[^>]*id="json-ld"/);
  assert.doesNotMatch(layoutSource, /<Script[\s\S]{0,200}application\/ld\+json/);
  assert.doesNotMatch(layoutSource, /JSON\.stringify\(jsonLd\)/);

  const componentSource = readFileSync("components/json-ld.tsx", "utf8");
  assert.match(componentSource, /<script/);
  assert.match(componentSource, /type="application\/ld\+json"/);
  assert.match(componentSource, /serializeJsonLd\(data\)/);
  assert.doesNotMatch(componentSource, /"use client"|next\/script|useEffect|useState/);
});

test("A3 page-specific JSON-LD uses the shared safe renderer and preserves schema types", () => {
  const expectedSchemas = new Map([
    ["app/products/ProductsClient.tsx", ["ItemList", "Product", "Offer"]],
    ["app/products/_components/category-landing.tsx", ["BreadcrumbList", "ItemList"]],
    ["app/products/[slug]/page.tsx", ["Product", "Offer", "BreadcrumbList"]],
    ["app/blog/[slug]/page.tsx", ["BlogPosting", "WebPage", "Organization"]],
    ["app/demande-gateau-personnalise/page.tsx", ["Service", "City"]],
    ["app/recrutement/page.tsx", ["@graph", "WebPage", "Organization", "BreadcrumbList"]],
  ]);
  for (const [file, tokens] of expectedSchemas) {
    const source = readFileSync(file, "utf8");
    assert.match(source, /import \{ JsonLd \} from "@\/components\/json-ld"/, file);
    assert.match(source, /<JsonLd\b/, file);
    assert.doesNotMatch(source, /dangerouslySetInnerHTML=\{\{\s*__html:\s*JSON\.stringify/, file);
    for (const token of tokens) assert.ok(source.includes(token), `${file} must preserve schema token ${token}`);
  }

  const demandeSource = readFileSync("app/demande-gateau-personnalise/page.tsx", "utf8");
  assert.ok(demandeSource.indexOf("<JsonLd") < demandeSource.indexOf("<AuthGate"), "Service JSON-LD must stay outside the client auth gate");
  const recrutementSource = readFileSync("app/recrutement/page.tsx", "utf8");
  assert.ok(recrutementSource.indexOf("<JsonLd") < recrutementSource.indexOf("<AuthGate"), "Recruitment JSON-LD must stay outside the client auth gate");
});

test("A3 JSON-LD is only rendered by the server JsonLd component", () => {
  const hits = [];
  function scan(dir) {
    for (const entry of readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        if (!entry.name.startsWith(".")) scan(full);
      } else if (/\.(tsx?|jsx?)$/.test(entry.name)) {
        const source = readFileSync(full, "utf8");
        if (source.includes("application/ld+json")) hits.push(full.split(path.sep).join("/"));
      }
    }
  }
  scan("app");
  scan("components");
  assert.deepEqual(hits.sort(), ["components/json-ld.tsx"]);
});

test("A4.1 verified Bakery geo coordinates are numeric, exact and preserve existing data", () => {
  const expected = [
    {
      id: `${site.SITE_URL}/#location-01`,
      name: "Pâtisserie Les Jumeaux — Florida",
      telephone: "+212 522 581 023",
      hasMap: "https://maps.app.goo.gl/BjBgJdZ1BNc6FM1V7",
      staticMapUrl: "https://static-maps.yandex.ru/1.x/?ll=-7.6503913,33.538198&z=14&l=map&size=600,300&pt=-7.6503913,33.538198,pm2rdm",
      latitude: 33.538198,
      longitude: -7.6503913,
      address: { "@type": "PostalAddress", streetAddress: "Lot. Elfath 2 - N° 115 - Florida Sidi Maarouf", addressLocality: "Casablanca", addressCountry: "MA" },
      hours: [{ days: 7, opens: "06:00", closes: "21:30" }],
    },
    {
      id: `${site.SITE_URL}/#location-02`,
      name: "Boulangerie Pâtisserie Les Jumeaux",
      telephone: "+212 600 370 500",
      hasMap: "https://maps.app.goo.gl/BDEUUKjzfTjRXV3j9",
      staticMapUrl: "https://static-maps.yandex.ru/1.x/?ll=-7.6492765,33.5284211&z=14&l=map&size=600,300&pt=-7.6492765,33.5284211,pm2rdm",
      latitude: 33.5284211,
      longitude: -7.6492765,
      address: { "@type": "PostalAddress", streetAddress: "P3007", addressLocality: "Casablanca", addressCountry: "MA" },
      hours: [{ days: 7, opens: "06:30", closes: "21:30" }],
    },
    {
      id: `${site.SITE_URL}/#location-03`,
      name: "Pâtisserie Les Jumeaux — Aïn Sebaâ",
      telephone: "+212 522 352 157",
      hasMap: "https://maps.app.goo.gl/UcyLTACgq87Qssu18",
      staticMapUrl: "https://static-maps.yandex.ru/1.x/?ll=-7.539925,33.6131528&z=14&l=map&size=600,300&pt=-7.539925,33.6131528,pm2rdm",
      latitude: 33.6131528,
      longitude: -7.539925,
      address: { "@type": "PostalAddress", addressLocality: "Casablanca", postalCode: "20250", addressCountry: "MA" },
      hours: [{ days: 7, opens: "06:00", closes: "22:00" }],
    },
    {
      id: `${site.SITE_URL}/#location-04`,
      name: "Les Jumeaux — Boulangerie & Pâtisserie",
      telephone: "+212 522 359 990",
      hasMap: "https://maps.app.goo.gl/Dv9FfkAxo4EF3UjY7",
      staticMapUrl: "https://static-maps.yandex.ru/1.x/?ll=-7.536432,33.6027549&z=14&l=map&size=600,300&pt=-7.536432,33.6027549,pm2rdm",
      latitude: 33.6027549,
      longitude: -7.536432,
      address: { "@type": "PostalAddress", streetAddress: "63 Av. Khaled Ibnou Al Oualid", addressLocality: "Casablanca", postalCode: "20250", addressCountry: "MA" },
      hours: [{ days: 6, opens: "06:00", closes: "22:00" }, { days: 1, opens: "07:00", closes: "22:00" }],
    },
  ];
  const data = globalJsonLdLib.buildGlobalJsonLd();
  const bakeries = data["@graph"].filter((node) => node["@type"] === "Bakery");
  assert.equal(bakeries.length, 4);
  assert.equal(BUSINESS_INFO.locations.length, 4);
  const expectedKeys = ["@id", "@type", "address", "geo", "hasMap", "name", "openingHoursSpecification", "parentOrganization", "telephone"];

  for (const [index, shop] of expected.entries()) {
    const bakery = bakeries.find((node) => node["@id"] === shop.id);
    assert.ok(bakery, shop.id);
    assert.deepEqual(Object.keys(bakery).sort(), expectedKeys);
    for (const forbidden of ["url", "image", "sameAs", "review", "aggregateRating", "priceRange", "menu", "servesCuisine"]) {
      assert.equal(Object.hasOwn(bakery, forbidden), false, `${shop.id} must not add unconfirmed ${forbidden}`);
    }
    assert.equal(bakery.name, shop.name);
    assert.equal(bakery.telephone, shop.telephone);
    assert.equal(bakery.hasMap, shop.hasMap);
    assert.deepEqual(bakery.parentOrganization, { "@id": `${site.SITE_URL}/#organization` });
    assert.deepEqual(bakery.address, shop.address);
    assert.deepEqual(bakery.geo, { "@type": "GeoCoordinates", latitude: shop.latitude, longitude: shop.longitude });
    assert.equal(typeof bakery.geo.latitude, "number");
    assert.equal(typeof bakery.geo.longitude, "number");
    assert.ok(Number.isFinite(bakery.geo.latitude) && Number.isFinite(bakery.geo.longitude));
    assert.equal(bakery.geo.latitude, shop.latitude);
    assert.equal(bakery.geo.longitude, shop.longitude);
    assert.deepEqual(bakery.openingHoursSpecification.map((hours) => ({ days: hours.dayOfWeek.length, opens: hours.opens, closes: hours.closes })), shop.hours);

    const location = BUSINESS_INFO.locations[index];
    assert.deepEqual(location.geo, { latitude: shop.latitude, longitude: shop.longitude });
    assert.equal(location.staticMapUrl, shop.staticMapUrl);
    assert.equal(location.mapUrl, shop.hasMap);
  }

  assert.equal(Object.hasOwn(bakeries.find((node) => node["@id"] === `${site.SITE_URL}/#location-03`).address, "streetAddress"), false, "03 streetAddress must remain unmodified/uninvented");
  const serialized = jsonLdLib.serializeJsonLd(data);
  assert.deepEqual(JSON.parse(serialized), data);
});

test("A4.1 contact page displays shared business hours, tel links and map links without hardcoding", () => {
  const contactSource = readFileSync("app/contact/page.tsx", "utf8");
  assert.match(contactSource, /import \{ BUSINESS_INFO \} from "@\/data\/business"/);
  assert.match(contactSource, /location\.openingHours\.map\(/);
  assert.match(contactSource, /href=\{`tel:\$\{location\.phone\.replace\(\/\\s\/g, ""\)\}`\}/);
  assert.match(contactSource, /href=\{location\.mapUrl\}/);
  assert.match(contactSource, /aria-label=\{`Voir \$\{location\.name\} sur Google Maps`\}/);
  assert.doesNotMatch(contactSource, /33\.538198|-7\.6503913|33\.5284211|-7\.536432|Lot\. Elfath|P3007|Ibno Badis|63 Av\. Khaled/);
  assert.match(contactSource, /location\.staticMapUrl/);

  const globalBuilderSource = readFileSync("lib/global-json-ld.ts", "utf8");
  assert.match(globalBuilderSource, /geo:\s*\{[\s\S]*?"@type": "GeoCoordinates"[\s\S]*?latitude: location\.geo\.latitude[\s\S]*?longitude: location\.geo\.longitude/);
  assert.doesNotMatch(globalBuilderSource, /33\.538198|-7\.6503913|33\.5284211|-7\.536432/);
});

test("A5.1 root layout renders chrome unconditionally without global force-dynamic or force-static", () => {
  const layoutSource = readFileSync("app/layout.tsx", "utf8");
  assert.doesNotMatch(layoutSource, /export const dynamic\s*=\s*["']force-dynamic["']/);
  assert.doesNotMatch(layoutSource, /force-static/);
  assert.doesNotMatch(layoutSource, /MAINTENANCE_MODE/);
  assert.match(layoutSource, /<ClerkProvider appearance=\{clerkAppearance\}>/);
  assert.doesNotMatch(layoutSource, /prefetchUI=\{false\}/, "Clerk UI components must remain loadable for sign-in modals");
  assert.equal((layoutSource.match(/data-site-chrome="navigation"/g) || []).length, 1);
  assert.equal((layoutSource.match(/data-site-chrome="footer"/g) || []).length, 1);
  assert.equal((layoutSource.match(/data-site-chrome="back-to-top"/g) || []).length, 1);
  assert.doesNotMatch(layoutSource, /maintenanceEnabled/);
});

test("A5.1 sensitive and runtime routes stay explicitly dynamic and maintenance remains runtime", () => {
  const dynamicFiles = [
    "app/checkout/layout.tsx",
    "app/admin/layout.tsx",
    "app/explore-sitemap/layout.tsx",
    "app/sign-in/layout.tsx",
    "app/sign-up/layout.tsx",
    "app/maintenance/page.tsx",
  ];
  for (const file of dynamicFiles) {
    const source = readFileSync(file, "utf8");
    assert.match(source, /export const dynamic\s*=\s*["']force-dynamic["']/, `${file} must stay force-dynamic`);
  }
  const maintenancePage = readFileSync("app/maintenance/page.tsx", "utf8");
  assert.match(maintenancePage, /process\.env\.MAINTENANCE_MODE === "true"/);
  assert.match(maintenancePage, /\[data-site-chrome\]\{display:none!important\}/);

  const proxySource = readFileSync("proxy.ts", "utf8");
  assert.match(proxySource, /process\.env\.MAINTENANCE_MODE === "true"/);
  assert.match(proxySource, /maintenanceUrl\.pathname = "\/maintenance"/);
  assert.match(proxySource, /NextResponse\.rewrite\(maintenanceUrl\)/);

  const appFiles = [];
  const walk = (dir) => {
    for (const entry of readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) walk(full);
      else if (/\.(ts|tsx)$/.test(entry.name)) appFiles.push(full.replaceAll("\\", "/"));
    }
  };
  walk("app");
  for (const file of appFiles) {
    assert.doesNotMatch(readFileSync(file, "utf8"), /export const dynamic\s*=\s*["']force-static["']/, `${file} must not use force-static`);
  }
});

test("A5.1 static-safe pages have no server dynamic APIs and catalog prices stay build-time static", () => {
  const staticPageFiles = [
    "app/page.tsx",
    "app/about/page.tsx",
    "app/contact/page.tsx",
    "app/politique-de-confidentialite/page.tsx",
    "app/blog/page.tsx",
    "app/blog/[slug]/page.tsx",
    "app/products/[slug]/page.tsx",
    "app/demande-gateau-personnalise/page.tsx",
    "app/recrutement/page.tsx",
  ];
  for (const file of staticPageFiles) {
    const source = readFileSync(file, "utf8");
    assert.doesNotMatch(source, /\b(cookies|headers|connection)\s*\(/, `${file} must not call dynamic Next APIs`);
    assert.doesNotMatch(source, /\b(auth|currentUser)\s*\(/, `${file} must not require server session APIs`);
    assert.doesNotMatch(source, /\bunstable_noStore\b|\bnoStore\s*\(/, `${file} must not opt out to dynamic no-store`);
    assert.doesNotMatch(source, /from ["']@\/lib\/user-store["']|readUsers\(|writeUsers\(/, `${file} must not read private user storage`);
  }
  const blogPageSource = readFileSync("app/blog/[slug]/page.tsx", "utf8");
  const productPageSource = readFileSync("app/products/[slug]/page.tsx", "utf8");
  assert.match(blogPageSource, /export function generateStaticParams\(\)/);
  assert.match(productPageSource, /export function generateStaticParams\(\)/);
  assert.match(blogPageSource, /export const dynamicParams = false;/);
  assert.match(productPageSource, /export const dynamicParams = false;/);
  const catalogSource = readFileSync("lib/public-catalog.ts", "utf8");
  assert.match(catalogSource, /import \{ products \} from "@\/data\/products"/);
  assert.doesNotMatch(catalogSource, /\bfetch\s*\(|\baxios\b|prisma|postgres|redis/i);
  assert.match(productPageSource, /product\.price/);
  assert.doesNotMatch(productPageSource, /\bfetch\s*\(|from ["']@\/lib\/sanity["']/);
  const gateau = catalog.getPublicProductBySlug("gateau-trian");
  assert.ok(gateau);
  assert.equal(typeof gateau.price, "number");
  assert.equal(typeof gateau.inStock, "boolean");
});

test("source route inventory matches the built Next.js route manifest when available", () => {
  const manifestFile = ".next/app-path-routes-manifest.json";
  if (!existsSync(manifestFile)) return;
  const manifest = JSON.parse(readFileSync(manifestFile, "utf8"));
  const manifestRoutes = Object.values(manifest).filter((route) => !route.startsWith("/_"));
  assert.deepEqual(
    [...new Set(manifestRoutes)].sort(),
    discoverAppRoutes().map((route) => route.urlPattern).sort(),
    "every built Next.js application route must be present in the source route inventory",
  );

  for (const route of manifestRoutes) {
    if (route === "/favicon.ico") continue;
    let samples = [route];
    if (route.includes("[[...")) {
      const base = route.replace(/\/\[\[\.\.\.[^\]]+\]\]$/, "");
      samples = [base, `${base}/coverage/nested`];
    } else if (route.includes("[...")) {
      samples = [route.replace(/\[\.\.\.[^\]]+\]/, "coverage/nested")];
    } else if (route.includes("[")) {
      samples = [route.replace(/\[[^\]]+\]/g, "sample")];
    }
    for (const sample of samples) {
      const classification = routing.classifyProxyPath(sample);
      assert.ok(
        classification === "public" || classification === "clerk",
        `built route ${route} sample ${sample} is not explicitly classified (${classification})`,
      );
    }
  }
});

test("public manifest is valid and references existing icon assets", () => {
  const manifestPath = "public/site.webmanifest";
  assert.ok(existsSync(manifestPath), "site.webmanifest must exist in public/");
  const manifest = JSON.parse(readFileSync(manifestPath, "utf8"));
  assert.equal(manifest.name, "Pâtisserie Les Jumeaux");
  assert.equal(manifest.short_name, "Les Jumeaux");
  assert.equal(manifest.start_url, "/");
  assert.equal(manifest.scope, "/");
  assert.equal(manifest.display, "standalone");
  assert.ok(Array.isArray(manifest.icons) && manifest.icons.length >= 2);
  for (const icon of manifest.icons) {
    assert.match(icon.src, /^\/icons\/[a-z0-9-]+\.png$/);
    assert.match(icon.sizes, /^\d+x\d+$/);
    assert.ok(existsSync(`public${icon.src}`), `${icon.src} must exist`);
    assert.ok(readFileSync(`public${icon.src}`).byteLength > 0, `${icon.src} must not be empty`);
  }
  const layoutSource = readFileSync("app/layout.tsx", "utf8");
  assert.match(layoutSource, /manifest:\s*"\/site\.webmanifest"/);
  assert.match(readFileSync("proxy.ts", "utf8"), /webmanifest/);
});

test("footer and maintenance copyright year are hydration-safe after static prerender", () => {
  const yearComponent = readFileSync("components/copyright-year.tsx", "utf8");
  assert.match(yearComponent, /"use client"/);
  assert.match(yearComponent, /useEffect/);
  assert.match(yearComponent, /new Date\(\)\.getFullYear\(\)/);
  assert.match(yearComponent, /year === null \? "©" : `© \$\{year\}`/);
  for (const file of ["components/footer.tsx", "components/mainteance.tsx"]) {
    const source = readFileSync(file, "utf8");
    assert.match(source, /<CopyrightYear \/>/);
    assert.doesNotMatch(source, /new Date\(\)\.getFullYear\(\)/);
  }
});

test("Radix dialogs and sheets provide an accessible description", () => {
  const quickView = readFileSync("components/quick-view-modal.tsx", "utf8");
  assert.match(quickView, /import \{[^}]*DialogDescription[^}]*\} from "@\/components\/ui\/dialog"/);
  assert.match(quickView, /<DialogDescription>/);
  const cartDrawer = readFileSync("components/cart-drawer.tsx", "utf8");
  assert.match(cartDrawer, /import \{[^}]*SheetDescription[^}]*\} from "@\/components\/ui\/sheet"/);
  assert.match(cartDrawer, /<SheetDescription className="sr-only">/);
});

test("ClerkProvider keeps UI components loadable for sign-in without changing auth", () => {
  const layoutSource = readFileSync("app/layout.tsx", "utf8");
  assert.match(layoutSource, /<ClerkProvider appearance=\{clerkAppearance\}>/);
  assert.doesNotMatch(layoutSource, /prefetchUI=\{false\}/, "prefetchUI=false prevents Clerk UI loading and breaks sign-in modals");
  assert.match(layoutSource, /<JsonLd id="json-ld" data=\{jsonLd\} \/>/);
});

test("checkout response parsing handles JSON, auth, validation and non-JSON 500 safely", () => {
  const checkout = load("lib/checkout-response.ts");
  const ok = checkout.parseCheckoutResponse({
    ok: true, status: 200, contentType: "application/json; charset=utf-8",
    body: JSON.stringify({ success: true, whatsappUrl: "https://wa.me/212603160046?text=ok" }),
  });
  assert.deepEqual(ok, { ok: true, whatsappUrl: "https://wa.me/212603160046?text=ok" });

  const unsafeUrl = checkout.parseCheckoutResponse({
    ok: true, status: 200, contentType: "application/json",
    body: JSON.stringify({ success: true, whatsappUrl: "javascript:alert(1)" }),
  });
  assert.deepEqual(unsafeUrl, { ok: true, whatsappUrl: null });

  const nonJson500 = checkout.parseCheckoutResponse({
    ok: false, status: 500, contentType: "text/plain; charset=utf-8",
    body: "@clerk/nextjs: Missing secretKey. npx clerk@latest init",
  });
  assert.equal(nonJson500.ok, false);
  assert.equal(nonJson500.kind, "unavailable");
  assert.equal(nonJson500.message, checkout.CHECKOUT_UNAVAILABLE_MESSAGE);
  assert.doesNotMatch(nonJson500.message, /clerk|secretKey|npx/i);

  const auth = checkout.parseCheckoutResponse({
    ok: false, status: 401, contentType: "application/json",
    body: JSON.stringify({ error: "Connexion requise pour commander" }),
  });
  assert.equal(auth.ok, false);
  assert.equal(auth.kind, "auth");
  assert.equal(auth.message, checkout.CHECKOUT_SESSION_MESSAGE);

  const validation = checkout.parseCheckoutResponse({
    ok: false, status: 400, contentType: "application/json",
    body: JSON.stringify({ error: "Informations client incomplètes" }),
  });
  assert.equal(validation.ok, false);
  assert.equal(validation.kind, "validation");
  assert.equal(validation.message, "Informations client incomplètes");

  const internal = checkout.parseCheckoutResponse({
    ok: false, status: 400, contentType: "application/json",
    body: JSON.stringify({ error: "Missing secretKey" }),
  });
  assert.equal(internal.message, checkout.CHECKOUT_GENERIC_VALIDATION_MESSAGE);

  const invalid = checkout.parseCheckoutResponse({
    ok: true, status: 200, contentType: "application/json", body: "not json",
  });
  assert.equal(invalid.ok, false);
  assert.equal(invalid.message, checkout.CHECKOUT_INVALID_RESPONSE_MESSAGE);

  const formSource = readFileSync("components/checkout-form.tsx", "utf8");
  assert.match(formSource, /parseCheckoutResponse\(/);
  assert.doesNotMatch(formSource, /response\.json\(/);
});
