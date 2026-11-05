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
export function siteUrl(requestOrigin?: string | null) {
  const fromEnv = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "");
  if (fromEnv) return fromEnv;
  if (process.env.VERCEL_URL) return `https://${process.env.VERCEL_URL}`;
  return requestOrigin ?? "http://localhost:3000";
}
