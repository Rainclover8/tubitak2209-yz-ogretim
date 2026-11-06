# YZ Destekli Uyarlanabilir Öğretim Sistemi

Hendek MYO öğrencilerinin **dijital ve yapay zekâ okuryazarlığını** geliştirmek için ADDIE modeli temelinde tasarlanmış, yapay zekâ destekli, uyarlanabilir bir öğretim web uygulaması. Ön test – son test deseniyle değerlendirilmek üzere hazırlanmıştır.

| Katman | Teknoloji |
|---|---|
| Arayüz + sunucu | Next.js 14 (App Router), Tailwind CSS, shadcn/ui tarzı bileşenler |
| Kimlik doğrulama | Supabase Auth: kayıt, e-posta doğrulama, giriş/çıkış, şifre sıfırlama |
| Veritabanı | Supabase Postgres (AB / Frankfurt bölgesi), RLS ile kilitli |
| Yapay zekâ | OpenAI uyumlu bulut API (Groq / OpenAI / Gemini) — yerelde isteğe bağlı Ollama |
| Yayın | GitHub → Vercel |

---

## Kurulum (sırayla)

### 1. Supabase projesi

1. https://supabase.com adresinde hesap açın → **New project**.
   - **Region: `Central EU (Frankfurt)`** seçin (KVKK metninde bu yazıyor).
   - Veritabanı şifresini bir yere kaydedin (uygulama kullanmaz ama kaybetmeyin).
2. **SQL Editor** → `supabase/schema.sql` dosyasının tamamını yapıştırıp **Run**.
3. **SQL Editor** → `supabase/seed.sql` dosyasının tamamını yapıştırıp **Run** (6 modül, 18 soru).
4. **Authentication → Sign In / Providers → Email:** açık olsun, **Confirm email: AÇIK**. Minimum şifre uzunluğu: 8.
5. **Authentication → URL Configuration:**
   - **Site URL:** Vercel adresiniz (ör. `https://hendek-yz.vercel.app`). Vercel'e yüklemeden önce geçici olarak `http://localhost:3000`.
   - **Redirect URLs:** `http://localhost:3000/**` ve `https://<vercel-adresiniz>/**`
6. **Authentication → Emails → Templates:**
   - *Confirm signup* → `supabase/email-templates/confirm-signup.html` içeriği
   - *Reset password* → `supabase/email-templates/reset-password.html` içeriği

   (Bu şablonlar e-postadaki bağlantının telefonda/başka tarayıcıda açılsa da çalışmasını sağlar.)
7. **⚠️ SMTP (e-posta gönderimi) — gerçek öğrenciler için zorunlu:** Supabase'in hazır e-posta servisi **yalnızca proje ekibindeki adreslere** ve saatte birkaç e-posta gönderir. Öğrencilere doğrulama e-postası gitmesi için **Authentication → Emails → SMTP Settings** bölümünden kendi SMTP'nizi girin:
   - Okulun e-posta sunucusu (BT biriminden SMTP bilgisi isteyin) **veya**
   - Resend / Brevo gibi bir servis (ücretsiz katman yeterli; alan adı doğrulaması gerekebilir).
8. **Project Settings → API:** şu üç değeri not edin:
   - `Project URL` → `NEXT_PUBLIC_SUPABASE_URL`
   - `anon` / `publishable` key → `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `service_role` / `secret` key → `SUPABASE_SERVICE_ROLE_KEY` (**gizli!**)

### 2. Yapay zekâ API anahtarı

OpenAI uyumlu herhangi bir sağlayıcı çalışır. Örnek (Groq — hızlı, ücretsiz katmanı var, API verisini eğitimde kullanmadığını belirtir):

1. https://console.groq.com → API Keys → **Create API Key**
2. `AI_API_KEY`, `AI_BASE_URL=https://api.groq.com/openai/v1`, `AI_MODEL=openai/gpt-oss-120b`

> Diğer seçenekler `.env.example` içinde. **Google Gemini'nin ücretsiz katmanında** gönderilen veriler ürün geliştirme için kullanılabilir — öğrenci verisi için ücretli katman veya başka sağlayıcı tercih edin. Sağlayıcıyı değiştirirseniz KVKK metnini ona göre güncelleyin.

### 3. Yerelde çalıştırma

```bash
npm install
cp .env.example .env.local
```

`.env.local` dosyasına Supabase ve yapay zekâ değerlerini yazın, sonra:

```bash
npm run dev
```

http://localhost:3000 → **Kayıt ol** → okul e-postanıza gelen bağlantıyla doğrulayın.

### 4. Kendinizi öğretmen yapın

Kayıt olup e-postanızı doğruladıktan sonra Supabase **SQL Editor**'da:

```sql
update public.profiles set role = 'teacher' where email = 'sizin-adresiniz@subu.edu.tr';
```

Çıkış yapıp tekrar girdiğinizde öğretmen paneline (`/teacher`) yönlendirilirsiniz. Öğretmen rolü yalnızca bu şekilde verilebilir; kayıt formundan alınamaz.

### 5. GitHub'a yükleme

GitHub'da **özel (private)** bir depo oluşturun (README eklemeden), sonra:

```bash
git remote add origin git@github.com:KULLANICI_ADINIZ/DEPO_ADI.git
git push -u origin main
```

`.env.local` `.gitignore` içindedir; gizli anahtarlar depoya gitmez.

### 6. Vercel'de yayınlama

1. https://vercel.com → **Continue with GitHub** ile giriş.
2. **Add New → Project** → GitHub deponuzu **Import** edin (framework otomatik: Next.js).
3. **Environment Variables** bölümüne `.env.example`'daki değişkenleri girin:
   `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`, `NEXT_PUBLIC_SITE_URL` (Vercel adresiniz), `AI_API_KEY`, `AI_BASE_URL`, `AI_MODEL`.
4. **Deploy**. Adres belli olunca:
   - Vercel'de `NEXT_PUBLIC_SITE_URL`'i bu adresle güncelleyip **Redeploy**,
   - Supabase **URL Configuration**'da Site URL ve Redirect URLs'e bu adresi ekleyin.
5. Bundan sonra `main` dalına her `git push` otomatik olarak yayınlanır.

---

## Kayıt ve güvenlik kuralları

- **Yalnızca okul e-postası:** `@subu.edu.tr` ve `@hendekmyo.edu.tr` (alt alan adları dahil). Liste veritabanında: `allowed_email_domains` tablosu. Kontrol hem uygulamada hem veritabanı tetikleyicisinde yapılır — Supabase API'si doğrudan çağrılsa bile atlanamaz.
- **E-posta doğrulanmadan giriş yapılamaz.**
- **KVKK açık rızası** kayıtta zorunlu; onay zamanı `profiles.kvkk_consent_at`'te saklanır.
- Şifre: en az 8 karakter, harf + rakam. Şifreler Supabase Auth'ta bcrypt ile saklanır.
- Oturum çerezi **HttpOnly** (tarayıcı JavaScript'i okuyamaz); tüm kimlik doğrulama sunucuda.
- **Row Level Security:** tüm tablolarda açık, hiçbir politika yok → tarayıcıdaki anahtarla hiçbir veri (doğru cevaplar dahil) okunamaz. Uygulama verilere yalnızca sunucuda, oturumu doğruladıktan sonra erişir.
- Test puanlama sunucuda; doğru cevaplar tarayıcıya gönderilmez.
- Prompt analizi öğrenci başına saatte 20 ile sınırlı (API maliyeti).
- Analitik / izleme / reklam yok. Yazı tipi yerel paketten sunulur.

## KVKK — yapmanız gerekenler

Bulut sürümünde veriler Supabase (AB) ve Vercel'de tutulur, prompt metinleri yapay zekâ sağlayıcısına gider. Bu, **yurt dışına aktarım** demektir.

- `components/kvkk-text.tsx` metnini kurumunuza ve seçtiğiniz yapay zekâ sağlayıcısına göre gözden geçirin.
- Etik kurul başvurunuzda / TÜBİTAK 2209-A önerinizde "veriler yerelde saklanır" yazıyorsa güncelleyin veya danışmanınıza danışın.
- Araştırma bitince verileri silin: Supabase SQL Editor'da `truncate public.pretest_results, public.posttest_results, public.student_progress, public.prompt_exercises;` ve Authentication → Users'tan kullanıcıları silin (önce öğretmen panelinden CSV yedeği alın).

---

## Uygulama akışı

```
Kayıt → E-posta doğrulama → Ön Test (15 soru) → Seviye → Panel → Modüller (sırayla) → Son Test → Karşılaştırma
                                                          ↘ Prompt Alıştırması
```

- **Seviye:** Ön testte 0–5 doğru → Başlangıç, 6–10 → Orta, 11–15 → İleri.
- **Modüller:** Öğrenci kendi seviyesi ve altındaki modülleri görür; sırayla açılır. Yanlış cevapta video baştan oynar, yapay zekâ ipucu verir ve sonraki denemede farklı bir soru gelir. Yapay zekâya ulaşılamazsa öğretmenin yazdığı açıklama gösterilir.
- **Prompt alıştırması:** Netlik, bağlam, amaç ve genel puan (1–10) + Türkçe geri bildirim (`/api/ai/analyze-prompt`).
- **Öğretmen paneli:** Öğrenci listesi, ön/son test, gelişim yüzdesi, modül ilerlemesi, prompt geçmişi, CSV (`;` ayraçlı, Türkçe Excel uyumlu).

## Ekran görüntüleri (BYS ve LMS modülleri)

Modüllerdeki "Adım adım" bölümü bu dosyaları gösterir. Dosya yoksa "Ekran görüntüsü eklenecek" kutusu görünür.
**Ad, öğrenci numarası, notlar, T.C. kimlik no gibi kişisel bilgileri göndermeden önce karartın.** PNG veya JPG; adlar tam olarak şöyle olmalı (JPG ise uzantıyı `content.ts`'te de değiştirin):

```
public/modules/bys/01-numara-sorgula.png     Öğrenci numarası sorgulama sayfası
public/modules/bys/02-giris-sayfasi.png      bys.subu.edu.tr giriş ekranı (boş)
public/modules/bys/03-kullanici-adi-sifre.png Kullanıcı adı/şifre alanları (şifre görünmesin)
public/modules/bys/04-ana-sayfa.png          Giriş sonrası ana sayfa / menü
public/modules/bys/05-ders-kaydi.png         Ders kaydı ekranı
public/modules/bys/06-notlar.png             Not / transkript ekranı
public/modules/lms/01-giris-sayfasi.png      lms.subu.edu.tr giriş ekranı
public/modules/lms/02-giris-bilgileri.png    Kullanıcı adı/parola + e-Devlet düğmesi
public/modules/lms/03-derslerim.png          Ders listesi
public/modules/lms/04-ders-sayfasi.png       Bir dersin içerik sayfası
public/modules/lms/05-odev-yukleme.png       Ödev yükleme ekranı
public/modules/lms/06-teslim-onayi.png       Teslim edildi görünümü
```

## Videolar

`modules.video_url` alanı. Sıra: 1 BYS, 2 LMS, 3 Ödev belgeleri, 4 Ödev medyası, 5 E-posta, 6 KVKK, 7 Dijital güvenlik, 8 Yapay zekâ.

- **YouTube (önerilen — Vercel için):** Videoları YouTube'a **liste dışı (unlisted)** yükleyip bağlantıyı Supabase **Table Editor → modules → video_url** alanına yapıştırın. Çerezsiz `youtube-nocookie.com` ile gösterilir.
- **Dosya:** `public/videos/modul-1.mp4` … `modul-8.mp4`. Git deposuna girer; GitHub'da dosya başına 100 MB sınırı vardır.

Video yoksa sayfada "video henüz eklenmedi" uyarısı görünür; modül yine çalışır.

## İçerik değiştirme

Modül metinleri, adımlar ve sorular `scripts/content.ts` içinde. Değiştirdikten sonra:

```bash
npm run db:sync-content
```

Bu komut Supabase'deki modülleri günceller (öğrenci ilerlemesi korunur) — ilk kez kullanmadan önce Supabase SQL Editor'da `supabase/migrations/002_module_steps.sql` dosyasını bir kez çalıştırın. Ön/son test soruları `lib/tests.ts` içinde.

## Sorun giderme

| Belirti | Çözüm |
|---|---|
| Doğrulama e-postası gelmiyor | Spam klasörü; Supabase **SMTP** ayarı (adım 1.7); Authentication → Logs. |
| E-postadaki bağlantı "süresi dolmuş" diyor | Supabase **Redirect URLs** listesinde site adresi var mı; e-posta şablonları güncellendi mi (adım 1.6). |
| "Yalnızca okul e-posta adresiyle…" | `allowed_email_domains` tablosuna alan adı ekleyin. |
| "Yapay zekâ hizmeti yapılandırması hatalı" | Vercel'de `AI_API_KEY`, `AI_BASE_URL`, `AI_MODEL` doğru mu; Vercel → Logs. |
| "Ortam değişkeni eksik: …" | `.env.local` (yerel) veya Vercel Environment Variables; değiştirince **Redeploy**. |
| Yerelde sayfa yenileniyor / `ChunkLoadError` | Disk dolu olabilir: yer açıp `rm -rf .next && npm run dev`. |

## Dosya yapısı

```
app/
  login, signup, forgot-password, reset-password, kvkk   Kimlik doğrulama sayfaları
  auth/actions.ts          Kayıt/giriş/çıkış/şifre server action'ları
  auth/confirm/route.ts    E-posta doğrulama ve şifre sıfırlama bağlantıları
  pretest, dashboard, module/[id], prompt-exercise, posttest, teacher
  api/                     pretest, posttest, modules, progress, ai/analyze-prompt, prompt-exercises, teacher/export
components/                Arayüz bileşenleri (ui/ = shadcn tarzı)
lib/
  supabase/                server (çerezli), admin (service_role), cookie-options
  auth.ts                  Oturum + rol kontrolü
  ai.ts                    Yapay zekâ istemcisi (bulut API / Ollama)
  learning.ts, stats.ts, tests.ts, module-question.ts
middleware.ts              Oturum yenileme ve sayfa koruması
supabase/
  schema.sql               Tablolar, tetikleyiciler, RLS
  seed.sql                 Modül ve sorular (otomatik üretilir)
  email-templates/         Türkçe e-posta şablonları
scripts/                   content.ts (içerik), generate-seed.ts
```
