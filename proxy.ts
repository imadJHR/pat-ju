import { NextResponse, type NextRequest } from "next/server";
import { classifyProxyPath, isWhatsAppWebhookPath } from "@/lib/proxy-routing";

export default function proxy(request: NextRequest) {
  const pathname = request.nextUrl.pathname;

  // Meta authenticates this public endpoint using the verify token / signature.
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

  // Never cache administrative pages or responses handled by private APIs.
  const response = NextResponse.next();
  if (classifyProxyPath(pathname) === "handler") {
    response.headers.set("Cache-Control", "private, no-store");
  }
  return response;
}

export const config = {
  matcher: [
    // Skip Next.js internals and all static files, unless found in search params
    "/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)",
    // Always run for API routes
    "/(api|trpc)(.*)",
  ],
};
