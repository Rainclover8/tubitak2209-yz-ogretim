import { withAuth } from "next-auth/middleware";
import { NextResponse } from "next/server";

// Rol bazlı erişim: öğretmen sayfaları yalnızca öğretmene, öğrenci sayfaları yalnızca öğrenciye.
export default withAuth(
  function middleware(req) {
    const role = req.nextauth.token?.role;
    const { pathname } = req.nextUrl;

    if (pathname.startsWith("/teacher") && role !== "teacher") {
      return NextResponse.redirect(new URL("/dashboard", req.url));
    }
    const studentOnly = ["/dashboard", "/pretest", "/posttest", "/module", "/prompt-exercise"];
    if (studentOnly.some((p) => pathname.startsWith(p)) && role !== "student") {
      return NextResponse.redirect(new URL("/teacher", req.url));
    }
    return NextResponse.next();
  },
  { pages: { signIn: "/login" } }
);

export const config = {
  matcher: ["/dashboard/:path*", "/pretest/:path*", "/posttest/:path*", "/module/:path*", "/prompt-exercise/:path*", "/teacher/:path*"],
};
