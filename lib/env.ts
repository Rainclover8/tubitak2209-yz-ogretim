// Ortam değişkenleri — eksikse anlaşılır bir hata verir.
function required(name: string): string {
  const v = process.env[name];
  if (!v) {
    throw new Error(
      `Ortam değişkeni eksik: ${name}. Yerelde .env.local dosyasına, Vercel'de Project Settings → Environment Variables bölümüne ekleyin.`
    );
  }
  return v;
}

export const env = {
  get supabaseUrl() {
    return required("NEXT_PUBLIC_SUPABASE_URL");
  },
  get supabaseAnonKey() {
    return required("NEXT_PUBLIC_SUPABASE_ANON_KEY");
  },
  /** Gizli! Yalnızca sunucuda kullanılır, tarayıcıya asla gönderilmez. */
  get supabaseServiceRoleKey() {
    return required("SUPABASE_SERVICE_ROLE_KEY");
  },
};

/** E-posta bağlantılarında kullanılacak site adresi (ör. https://proje.vercel.app). */
/**
 * Öncelik: isteğin geldiği adres → NEXT_PUBLIC_SITE_URL → Vercel'in verdiği adres.
 * Böylece yerelde localhost, Vercel'de gerçek alan adı otomatik kullanılır.
 * (Server action'larda Next.js, Origin başlığının Host ile aynı olduğunu zaten doğrular.)
 */
export function siteUrl(requestOrigin?: string | null) {
  if (requestOrigin && /^https?:\/\//.test(requestOrigin)) return requestOrigin.replace(/\/$/, "");
  const fromEnv = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "");
  if (fromEnv) return fromEnv;
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
  if (process.env.VERCEL_URL) return `https://${process.env.VERCEL_URL}`;
  return "http://localhost:3000";
}
