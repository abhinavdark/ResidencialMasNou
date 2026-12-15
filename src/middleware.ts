import { NextRequest, NextResponse } from "next/server";

const LOCALES = new Set(["es", "en", "ca", "fr"]);

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (
    pathname.startsWith("/_next") ||
    pathname.startsWith("/api") ||
    pathname.startsWith("/images") ||
    pathname === "/sitemap.xml" ||
    pathname === "/robots.txt" ||
    pathname === "/favicon.ico" ||
    /\.[a-zA-Z0-9]+$/.test(pathname)
  ) {
    return NextResponse.next();
  }

  if (pathname === "/") {
    const url = request.nextUrl.clone();
    url.pathname = "/es";
    return NextResponse.rewrite(url);
  }

  const firstSeg = pathname.split("/")[1];
  if (LOCALES.has(firstSeg)) {
    return NextResponse.next();
  }

  // Known non-prefixed paths rewrite cleanly to default Spanish locale
  const url = request.nextUrl.clone();
  url.pathname = `/es${pathname}`;
  return NextResponse.rewrite(url);
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
