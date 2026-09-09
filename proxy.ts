import { clerkMiddleware } from "@clerk/nextjs/server";
import { NextResponse, type NextRequest, type NextFetchEvent } from "next/server";

const clerk = clerkMiddleware();

export default function proxy(request: NextRequest, event: NextFetchEvent) {
  // Meta authenticates this public endpoint using the verify token / signature.
  // Keep it independent of Clerk session handling and authentication redirects.
  if (request.nextUrl.pathname === "/api/whatsapp/webhook") {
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
