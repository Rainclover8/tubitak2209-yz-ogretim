# Netlify vekili (mobil veri için)

Bazı mobil operatörler `*.vercel.app` alan adlarını engelliyor. Bu klasör, Netlify'da
**https://hendekmyo-yz.netlify.app** adresinde yayınlanan küçük bir vekil sitedir:
her isteği sunucu tarafında Vercel'deki asıl siteye iletir (`_redirects`, durum 200).
Gizli anahtar içermez; uygulama yine Vercel'de çalışır.

Güncellemek için: bu klasörü zipleyip Netlify → hendekmyo-yz → Deploys bölümüne sürükleyin.

Uygulamada buna bağlı ayarlar:
- `next.config.mjs` → `experimental.serverActions.allowedOrigins: ["*.netlify.app"]`
- `app/auth/confirm/route.ts` → göreli yönlendirmeler
- Supabase → Authentication → URL Configuration: Site URL ve izinli adreslerde netlify adresi
