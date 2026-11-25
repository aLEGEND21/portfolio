import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// Serve the contact card on id.arnavm.com: any request arriving with an
// `id.` host is rewritten into the /id-card route group. Requests already
// under /id-card (e.g. the opengraph-image route the metadata URLs point
// at) pass through untouched so they don't get double-prefixed.
export function proxy(request: NextRequest) {
  const host = request.headers.get("host") ?? "";
  const { pathname } = request.nextUrl;
  if (host.startsWith("id.") && !pathname.startsWith("/id-card")) {
    // No trailing slash on the root: Next 16.4+ answers a rewrite to
    // `/id-card/` with a 308 to `/id-card`, which would leak the internal
    // path into the address bar.
    const target = pathname === "/" ? "/id-card" : `/id-card${pathname}`;
    return NextResponse.rewrite(new URL(target, request.url));
  }
}

export const config = {
  // Skip Next internals and any file-extension request (public/ assets),
  // which must resolve at their real paths on every hostname.
  matcher: ["/((?!_next|api|.*\\..*).*)"],
};
