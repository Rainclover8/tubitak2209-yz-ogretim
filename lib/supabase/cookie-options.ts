import type { CookieOptions } from "@supabase/ssr";

/**
 * Oturum çerezi ayarları. Tüm kimlik doğrulama sunucuda yapıldığı için çerez HttpOnly'dir —
 * tarayıcıdaki JavaScript (ve olası XSS) oturum token'ını okuyamaz.
 */
export const AUTH_COOKIE_OPTIONS: CookieOptions = {
  httpOnly: true,
  sameSite: "lax",
  secure: process.env.NODE_ENV === "production",
  path: "/",
};
