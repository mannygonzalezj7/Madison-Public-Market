import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const CANONICAL_HOST = "madisonpublicmarket.org";
const CANONICAL_ORIGIN = `https://${CANONICAL_HOST}`;

/**
 * Edge middleware (not proxy.ts). OpenNext on Cloudflare rejects the
 * Node.js runtime that Next.js 16 proxy.ts always uses.
 *
 * REDIRECT_WORKERS_DEV is read at request time. Leave it unset or "false"
 * until the madisonpublicmarket.org cutover, then set it to "true".
 */
function workersDevRedirectEnabled() {
  return process.env["REDIRECT_WORKERS_DEV"] === "true";
}

function requestHost(request: NextRequest) {
  return (request.headers.get("host") ?? "").split(":")[0].toLowerCase();
}

function requestProto(request: NextRequest) {
  const forwarded = request.headers.get("x-forwarded-proto");
  return (
    forwarded?.split(",")[0]?.trim() || request.nextUrl.protocol.replace(":", "")
  ).toLowerCase();
}

export function middleware(request: NextRequest) {
  const host = requestHost(request);
  const proto = requestProto(request);
  const path = `${request.nextUrl.pathname}${request.nextUrl.search}`;

  if (
    workersDevRedirectEnabled() &&
    (host === "workers.dev" || host.endsWith(".workers.dev"))
  ) {
    return NextResponse.redirect(`${CANONICAL_ORIGIN}${path}`, 301);
  }

  if (host === `www.${CANONICAL_HOST}`) {
    return NextResponse.redirect(`${CANONICAL_ORIGIN}${path}`, 301);
  }

  if (host === CANONICAL_HOST && proto === "http") {
    return NextResponse.redirect(`${CANONICAL_ORIGIN}${path}`, 301);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/", "/:path*"],
};
