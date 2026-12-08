// 1. external libraries
import { NextResponse } from "next/server";

const PUBLIC = ["/login", "/register", "/invite"];

export function middleware(request) {
  const { pathname } = request.nextUrl;
  const hasFlag = request.cookies.get("mm_session")?.value === "1";
  const isPublic = PUBLIC.some((p) => pathname.startsWith(p));

  if (!hasFlag && !isPublic) {
    const url = request.nextUrl.clone();
    url.pathname = "/login";
    if (pathname && pathname !== "/") {
      url.searchParams.set("next", pathname);
    }
    return NextResponse.redirect(url);
  }

  if (hasFlag && (pathname === "/login" || pathname === "/register" || pathname === "/")) {
    const url = request.nextUrl.clone();
    url.pathname = "/dashboard";
    url.search = "";
    return NextResponse.redirect(url);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|api|.*\\..*).*)"],
};
