import { clerkMiddleware } from "@clerk/nextjs/server";
import { NextResponse, type NextRequest, type NextFetchEvent } from "next/server";
import { classifyProxyPath, isWhatsAppWebhookPath } from "@/lib/proxy-routing";

const clerk = clerkMiddleware();

export default function proxy(request: NextRequest, event: NextFetchEvent) {
  const pathname = request.nextUrl.pathname;

  // Meta authenticates this public endpoint using the verify token / signature.
  // Keep it independent of Clerk session handling and authentication redirects.
  if (isWhatsAppWebhookPath(pathname)) {
    return NextResponse.next();
  }

  const maintenanceEnabled = process.env.MAINTENANCE_MODE === "true";
  const isApiRoute = pathname.startsWith("/api/");

  // Maintenance applies only to visitor-facing pages. APIs stay available so
  // WhatsApp, order processing, and authenticated server operations keep working.
  if (maintenanceEnabled && !isApiRoute && pathname !== "/maintenance") {
    const maintenanceUrl = request.nextUrl.clone();
    maintenanceUrl.pathname = "/maintenance";
    maintenanceUrl.search = "";
    return NextResponse.rewrite(maintenanceUrl);
  }

  if (classifyProxyPath(pathname) === "clerk") {
    return clerk(request, event);
  }

  // Public pages and unknown paths fall through to Next.js; unknown paths get
  // a real 404 response without invoking Clerk.
  return NextResponse.next();
}

export const config = {
  matcher: [
    // Skip Next.js internals and all static files, unless found in search params
    "/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)",
    // Always run for API routes
    "/(api|trpc)(.*)",
  ],
};
