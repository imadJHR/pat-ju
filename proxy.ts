import { clerkMiddleware } from "@clerk/nextjs/server";
import { NextResponse, type NextRequest, type NextFetchEvent } from "next/server";

const clerk = clerkMiddleware();

const PUBLIC_PAGE_PATTERNS = [
  /^\/$/,
  /^\/about\/?$/,
  /^\/blog(?:\/[^/]+)?\/?$/,
  /^\/checkout\/?$/,
  /^\/contact\/?$/,
  /^\/politique-de-confidentialite\/?$/,
  /^\/demande-gateau-personnalise\/?$/,
  /^\/maintenance\/?$/,
  /^\/products(?:\/[^/]+)?\/?$/,
  /^\/recrutement\/?$/,
  /^\/robots\.txt$/,
  /^\/sitemap\.xml$/,
] as const;

export default function proxy(request: NextRequest, event: NextFetchEvent) {
  const pathname = request.nextUrl.pathname;

  // Meta authenticates this public endpoint using the verify token / signature.
  // Keep it independent of Clerk session handling and authentication redirects.
  if (pathname === "/api/whatsapp/webhook") {
    return NextResponse.next();
  }

  const maintenanceEnabled = process.env.MAINTENANCE_MODE === "true";
  const isApiRoute = pathname.startsWith("/api/");
  const isPublicPage = PUBLIC_PAGE_PATTERNS.some((pattern) => pattern.test(pathname));

  // Maintenance applies only to visitor-facing pages. APIs stay available so
  // WhatsApp, order processing, and authenticated server operations keep working.
  if (maintenanceEnabled && !isApiRoute && pathname !== "/maintenance") {
    const maintenanceUrl = request.nextUrl.clone();
    maintenanceUrl.pathname = "/maintenance";
    maintenanceUrl.search = "";
    return NextResponse.rewrite(maintenanceUrl);
  }

  if (isPublicPage) {
    return NextResponse.next();
  }

  // Other APIs still need Clerk context (for example /api/auth/me).
  // No application-level hostname redirect applies to any API route.
  return clerk(request, event);
}

export const config = {
  matcher: [
    // Skip Next.js internals and all static files, unless found in search params
    "/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)",
    // Always run for API routes
    "/(api|trpc)(.*)",
  ],
};
