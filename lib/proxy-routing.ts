// Central route classification for proxy.ts.
//
// PUBLIC_PAGE_PATTERNS lists routes intentionally served publicly.
// NON_PUBLIC_ROUTE_PATTERNS lists every existing non-public route that keeps
// its current Clerk middleware delegation. Any other path falls through to
// the Next.js router, which returns a real 404 when no route matches.

const PUBLIC_PAGE_PATTERNS = [
  /^\/$/,
  /^\/about\/?$/,
  /^\/blog(?:\/[^/]+)?\/?$/,
  /^\/checkout\/?$/,
  /^\/checkout\/whatsapp\/?$/,
  /^\/contact\/?$/,
  /^\/politique-de-confidentialite\/?$/,
  /^\/demande-gateau-personnalise\/?$/,
  /^\/maintenance\/?$/,
  /^\/products(?:\/[^/]+)?\/?$/,
  /^\/recrutement\/?$/,
  /^\/recrutement\/opengraph-image\/?$/,
  /^\/robots\.txt$/,
  /^\/sitemap\.xml$/,
] as const;

const NON_PUBLIC_ROUTE_PATTERNS = [
  /^\/sign-in(?:\/.*)?$/,
  /^\/sign-up(?:\/.*)?$/,
  /^\/admin\/users\/?$/,
  /^\/explore-sitemap(?:\/results)?\/?$/,
  /^\/api\/auth\/me\/?$/,
  /^\/api\/checkout-order\/?$/,
  /^\/api\/admin\/users(?:\/[^/]+)?\/?$/,
  /^\/api\/custom-cake\/?$/,
  /^\/api\/recruitment\/?$/,
  /^\/api\/sitemap\/?$/,
] as const;

const DIRECT_PUBLIC_PATHS = new Set(["/api/whatsapp/webhook"]);

export type ProxyPathClass = "public" | "clerk" | "not-found";

function normalizationCandidates(pathname: string): string[] {
  const candidates = new Set<string>();
  const add = (value: string) => {
    if (value) candidates.add(value);
  };
  add(pathname);

  let decoded = pathname;
  for (let i = 0; i < 2; i++) {
    try {
      const next = decodeURIComponent(decoded);
      if (next === decoded) break;
      decoded = next;
      add(decoded);
    } catch {
      break;
    }
  }

  for (const value of [...candidates]) {
    const collapsed = value.replace(/\/{2,}/g, "/");
    add(collapsed);
    try {
      const resolved = new URL(`http://proxy.invalid${collapsed.startsWith("/") ? collapsed : `/${collapsed}`}`).pathname;
      add(resolved);
    } catch {
      // Malformed candidate: keep the other variants only.
    }
  }

  return [...candidates];
}

export function isWhatsAppWebhookPath(pathname: string): boolean {
  return DIRECT_PUBLIC_PATHS.has(pathname);
}

export function isKnownNonPublicRoute(pathname: string): boolean {
  return normalizationCandidates(pathname).some((candidate) =>
    NON_PUBLIC_ROUTE_PATTERNS.some((pattern) => pattern.test(candidate)),
  );
}

export function isPublicPage(pathname: string): boolean {
  return normalizationCandidates(pathname).some((candidate) =>
    PUBLIC_PAGE_PATTERNS.some((pattern) => pattern.test(candidate)),
  );
}

export function classifyProxyPath(pathname: string): ProxyPathClass {
  if (isWhatsAppWebhookPath(pathname)) return "public";
  // Prefer Clerk when a normalized variant matches a non-public route.
  if (isKnownNonPublicRoute(pathname)) return "clerk";
  if (isPublicPage(pathname)) return "public";
  return "not-found";
}
