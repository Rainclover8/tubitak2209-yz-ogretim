import { NextResponse, type NextRequest } from "next/server";
import type { EmailOtpType } from "@supabase/supabase-js";
import { createSupabaseServer } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

/** Yalnızca site içi göreli yollara yönlendir (açık yönlendirme açığını önler). */
function safeNext(next: string | null) {
  return next && next.startsWith("/") && !next.startsWith("//") && !next.startsWith("/\\") ? next : "/dashboard";
}

/**
 * E-posta doğrulama ve şifre sıfırlama bağlantılarının geldiği adres.
 * - token_hash + type: önerilen yöntem; bağlantı farklı cihaz/tarayıcıda açılsa da çalışır
 *   (Supabase e-posta şablonu bu biçime ayarlanmalı — bkz. supabase/email-templates).
 * - code: Supabase varsayılan şablonu (PKCE); yalnızca kaydın yapıldığı tarayıcıda çalışır.
 */
export async function GET(request: NextRequest) {
  const { searchParams, origin } = request.nextUrl;
  const tokenHash = searchParams.get("token_hash");
  const type = searchParams.get("type") as EmailOtpType | null;
  const code = searchParams.get("code");
  const next = safeNext(searchParams.get("next"));

  const supabase = createSupabaseServer();
  let ok = false;
  if (tokenHash && type) {
    const { error } = await supabase.auth.verifyOtp({ type, token_hash: tokenHash });
    ok = !error;
  } else if (code) {
    const { error } = await supabase.auth.exchangeCodeForSession(code);
    ok = !error;
  }

  if (!ok) {
    // Supabase'in varsayılan şablonunda (PKCE) "code" yalnızca e-posta doğrulandıktan sonra gelir;
    // değişim başarısızsa büyük olasılıkla bağlantı farklı tarayıcıda açıldı → e-posta yine de doğrulandı.
    if (code && next !== "/reset-password") return NextResponse.redirect(new URL("/login?dogrulandi=1", origin));
    if (next === "/reset-password" || type === "recovery")
      return NextResponse.redirect(new URL("/forgot-password?hata=baglanti", origin));
    return NextResponse.redirect(new URL("/login?hata=baglanti", origin));
  }

  const dest = type === "recovery" ? "/reset-password" : type === "signup" || type === "email" ? `${next}${next.includes("?") ? "&" : "?"}dogrulandi=1` : next;
  return NextResponse.redirect(new URL(dest, origin));
}
