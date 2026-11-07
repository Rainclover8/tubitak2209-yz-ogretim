import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import { AUTH_COOKIE_OPTIONS } from "@/lib/supabase/cookie-options";

const PROTECTED = ["/dashboard", "/pretest", "/posttest", "/module", "/prompt-exercise", "/teacher", "/reset-password", "/sim", "/certificate"];

/**
 * Her istekte Supabase oturumunu yeniler ve giriş gerektiren sayfaları korur.
 * Rol kontrolü (öğrenci/öğretmen) sayfaların kendisinde yapılır (lib/auth.ts → requireUser).
 */
export async function middleware(request: NextRequest) {
  let response = NextResponse.next({ request });

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) return response; // yapılandırma eksik — sayfalar anlaşılır hata gösterir

  const supabase = createServerClient(url, key, {
    cookieOptions: AUTH_COOKIE_OPTIONS,
    cookies: {
      getAll() {
        return request.cookies.getAll();
      },
      setAll(cookiesToSet, headers) {
        cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value));
        response = NextResponse.next({ request });
        cookiesToSet.forEach(({ name, value, options }) =>
          response.cookies.set(name, value, { ...options, ...AUTH_COOKIE_OPTIONS })
        );
        Object.entries(headers ?? {}).forEach(([k, v]) => response.headers.set(k, v));
      },
    },
  });

  // getClaims: JWT'yi yerelde doğrular; token süresi dolmuşsa refresh token ile yeniler ve çerezi günceller.
  const { data } = await supabase.auth.getClaims();
  const user = data?.claims?.sub;

  const { pathname } = request.nextUrl;
  if (!user && PROTECTED.some((p) => pathname === p || pathname.startsWith(p + "/"))) {
    // Next.js middleware'de aynı sitedeki yönlendirmeyi kendisi göreli "Location: /login" yapar;
    // bu yüzden vekil (Netlify) arkasında da kullanıcı kendi adresinde kalır.
    const login = request.nextUrl.clone();
    login.pathname = "/login";
    login.search = "";
    return NextResponse.redirect(login);
  }
  return response;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|videos/|.*\\.(?:svg|png|jpg|jpeg|gif|webp|mp4)$).*)"],
};
