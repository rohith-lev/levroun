import { getToken } from "next-auth/jwt";
import { NextResponse, type NextRequest } from "next/server";

export default async function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl;
  if (pathname === "/api/admin/popups/active") return NextResponse.next();
  const token = await getToken({ req, secret: process.env.NEXTAUTH_SECRET });
  const login = pathname === "/admin/login";
  if (!token && !login) {
    if (pathname.startsWith("/api/")) {
      return NextResponse.json({error: "Sign in required"}, {status:401});
    }
    const signIn = new URL("/admin/login", req.url);
    signIn.searchParams.set("callbackUrl", pathname + req.nextUrl.search);
    return NextResponse.redirect(signIn);
  }
  if (token && (login || pathname === "/admin")) {
    return NextResponse.redirect(new URL("/admin/dashboard", req.url));
  }
  return NextResponse.next();
}

export const config = { matcher: ["/admin/:path*", "/api/admin/:path*"] };
