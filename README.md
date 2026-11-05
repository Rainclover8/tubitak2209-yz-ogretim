# YZ Destekli Uyarlanabilir Öğretim Sistemi

Hendek MYO öğrencilerinin **dijital ve yapay zekâ okuryazarlığını** geliştirmek için ADDIE modeli temelinde tasarlanmış, yapay zekâ destekli, uyarlanabilir bir öğretim web uygulaması. Ön test – son test deseniyle (n = 12) değerlendirilmek üzere hazırlanmıştır.

> **KVKK:** Tüm veriler bu bilgisayardaki SQLite dosyasında (`data/app.db`) tutulur. Yapay zekâ analizleri yerel Ollama ile yapılır. Hiçbir analitik, izleme veya üçüncü taraf servis kullanılmaz. Yazı tipi de npm paketinden yerel olarak sunulur.

---

## Teknolojiler

| Katman | Teknoloji |
|---|---|
| Arayüz | Next.js 14 (App Router), Tailwind CSS, shadcn/ui tarzı bileşenler, lucide ikonları |
| Sunucu | Next.js API Routes |
| Veritabanı | SQLite (`better-sqlite3`), dosya: `data/app.db` |
| Yapay zekâ | Ollama (yerel LLM, `llama3` veya `mistral`) |
| Kimlik doğrulama | NextAuth.js (Credentials, JWT, HttpOnly çerez), bcrypt şifre hash'i |

---

## Kurulum

### 1. Gereksinimler

- **Node.js 18.18+** (20 LTS veya 22 önerilir): https://nodejs.org
- **Ollama** (yapay zekâ özellikleri için)
- Yaklaşık **6 GB boş disk alanı** (bağımlılıklar ~400 MB + llama3 modeli ~4,7 GB)

### 2. Projeyi kurun

```bash
npm install
cp .env.example .env.local
```

`.env.local` içindeki `NEXTAUTH_SECRET` değerini rastgele bir anahtarla değiştirin:

```bash
openssl rand -base64 32
```

### 3. Veritabanını hazırlayın

```bash
npm run db:seed
```

Bu komut `data/app.db` dosyasını oluşturur ve örnek verileri yükler. (Veritabanı boşsa uygulama ilk açılışta da otomatik yükler.) Her şeyi silip baştan kurmak için (uygulama çalışırken de güvenle çalıştırılabilir):

```bash
npm run db:reset
```

### 4. Ollama'yı kurun (yerel yapay zekâ)

**macOS:**

```bash
brew install ollama
```

veya https://ollama.com/download adresinden uygulamayı indirin.

**Windows:** https://ollama.com/download/windows adresinden kurulum dosyasını çalıştırın.

**Linux:**

```bash
curl -fsSL https://ollama.com/install.sh | sh
```

Ardından modeli indirin (bir kez, internet gerekir) ve sunucuyu başlatın:

```bash
ollama pull llama3
```

```bash
ollama serve
```

> macOS/Windows uygulaması Ollama'yı arka planda otomatik başlatır; `ollama serve` gerekmeyebilir.
> Alternatif model: `ollama pull mistral`. Uygulama yüklü modeller arasından önce `llama3`, sonra `mistral` arar.
> Belirli bir modeli zorlamak için `.env.local` içinde `OLLAMA_MODEL=mistral` yazın.

Çalıştığını kontrol edin:

```bash
curl http://127.0.0.1:11434/api/tags
```

Model indirildikten sonra **internet bağlantısı gerekmez**.

### 5. Uygulamayı başlatın

Geliştirme modu:

```bash
npm run dev
```

Sınıfta kullanım için (daha hızlı):

```bash
npm run build && npm start
```

Tarayıcıda açın: http://localhost:3000

> **Sınıf ağında kullanım:** Öğrenciler kendi cihazlarından bağlanacaksa `npm start -- -H 0.0.0.0` ile başlatın ve `.env.local` içindeki `NEXTAUTH_URL` değerini bu bilgisayarın yerel IP adresiyle güncelleyin (ör. `http://192.168.1.20:3000`). Veriler yine yalnızca bu bilgisayarda kalır.

---

## Sorun giderme

**"Giriş Yap"a basınca sayfa yenileniyor / Çıkış çalışmıyor:** Büyük olasılıkla disk dolu. `npm run dev` sayfaları anında derleyip `.next` klasörüne yazar; yer kalmazsa tarayıcı JavaScript dosyalarını yükleyemez (`ChunkLoadError`). Disk alanı açın, ardından:

```bash
rm -rf .next && npm run build && npm start
```

Sınıfta her zaman `npm run build && npm start` (üretim modu) kullanın: bir kez derlenir, çalışırken diske yazmaz ve daha hızlıdır.

**"E-posta veya şifre hatalı":** Uygulamada kayıt sayfası yoktur; yalnızca veritabanındaki hesaplar giriş yapabilir (bkz. aşağıdaki örnek hesaplar ve [Öğrenci ekleme](#öğrenci-ekleme)).

---

## Örnek hesaplar

| Rol | E-posta | Şifre |
|---|---|---|
| Öğretmen | admin@hendekmyo.edu.tr | admin123 |
| Öğrenci | ahmet@test.com | 123456 |
| Öğrenci | fatma@test.com | 123456 |
| Öğrenci | mehmet@test.com | 123456 |

> ⚠️ Gerçek uygulamadan önce bu şifreleri değiştirin ve 12 katılımcı için hesapları oluşturun (bkz. [Öğrenci ekleme](#öğrenci-ekleme)).

---

## Videoları ekleme

Modül videoları **yerel** olarak sunulur. Çektiğiniz videoları şu adlarla `public/videos/` klasörüne koyun:

```
public/videos/modul-1.mp4   → BYS Nedir ve Nasıl Kullanılır
public/videos/modul-2.mp4   → LMS Üzerinden Ders Takibi
public/videos/modul-3.mp4   → Kurumsal E-posta Yazma Kuralları
public/videos/modul-4.mp4   → KVKK — Kişisel Verilerimi Koruyorum
public/videos/modul-5.mp4   → Dijital Güvenlik — Şifre ve Kimlik Avı
public/videos/modul-6.mp4   → Yapay Zekâya Nasıl Soru Sorulur
```

Video yoksa sayfada "video henüz eklenmedi" uyarısı görünür; modül yine de çalışır.
YouTube bağlantısı da kullanılabilir (`modules.video_url` alanına yazın). Bu durumda çerezsiz `youtube-nocookie.com` kullanılır, ancak video izlenirken YouTube'a istek gider. Tam KVKK uyumu için yerel MP4 önerilir.

---

## Uygulama akışı

```
Giriş → Ön Test (15 soru) → Seviye ataması → Panel → Modüller (sırayla açılır) → Son Test → Karşılaştırma
                                                  ↘ Prompt Alıştırması (istediği zaman)
```

### Uyarlanabilirlik kuralları

- **Seviye:** Ön testte 0–5 doğru → Başlangıç, 6–10 → Orta, 11–15 → İleri (`lib/learning.ts`).
- **Modül filtreleme:** Öğrenci kendi seviyesi ve altındaki modülleri görür. Örnek verilerdeki 6 modül Başlangıç seviyesindedir, bu yüzden tüm öğrenciler 6 modülün hepsini alır. Orta/İleri seviye modüller eklendiğinde yalnızca o seviyedeki öğrencilere açılır.
- **Kilit:** Modüller sırayla açılır. Bir modül, bir önceki doğrulama sorusu doğru yanıtlanınca açılır.
- **Doğrulama:** Her modülde 3 soru vardır. Yanlış cevapta video baştan oynatılır, yapay zekâ ipucu verir ve bir sonraki denemede **farklı bir soru** gelir.
- **Yapay zekâ geri bildirimi:** Ollama kapalıysa modül akışı durmaz; öğretmenin yazdığı açıklama gösterilir.

### Prompt alıştırması

`/api/ai/analyze-prompt` uç noktası, öğrencinin promptunu yerel Ollama'ya gönderir. Model **netlik, bağlam, amaç ve genel** puanı (1–10), güçlü yönleri, geliştirilebilir yönleri ve geliştirilmiş bir örnek prompt üretir. Sonuç `prompt_exercises` tablosuna kaydedilir. Ollama kapalıysa öğrenciye nazik bir hata mesajı gösterilir.

### Öğretmen paneli

- Tüm öğrenciler: seviye, ön/son test, fark, tamamlanan modül, prompt sayısı ve ortalaması
- Toplu istatistik: ortalama ön test, ortalama son test, gelişim yüzdesi (her iki testi tamamlayanlar üzerinden: `(ort. son − ort. ön) / ort. ön × 100`)
- **CSV indir:** `;` ayraçlı, UTF-8 BOM'lu (Türkçe Excel'de doğrudan açılır). Dosya yalnızca tarayıcınıza iner.
- Öğrenci detayı: modül deneme sayıları ve tüm prompt alıştırması geçmişi

---

## Öğrenci ekleme

Şimdilik öğrenciler seed dosyasından veya küçük bir komutla eklenir. Örnek:

```bash
node -e "
const db=require('better-sqlite3')('data/app.db');
const b=require('bcryptjs');
db.prepare('INSERT INTO users (name,email,password_hash,role) VALUES (?,?,?,?)')
  .run('Ayşe Kara','ayse@hendekmyo.edu.tr',b.hashSync('GeciciSifre1',10),'student');
console.log('eklendi');"
```

Toplu ekleme için `db/seed-data.ts` içindeki `USERS` listesine ekleyip `npm run db:seed` çalıştırabilirsiniz. Mevcut kullanıcılar tekrar eklenmez.

---

## Dosya yapısı

```
app/
  login/                 Giriş + KVKK aydınlatma metni
  pretest/               Ön test
  dashboard/             Öğrenci paneli
  module/[id]/           Modül: metin → video → doğrulama sorusu
  prompt-exercise/       Prompt yazma alıştırması
  posttest/              Son test + karşılaştırma
  teacher/               Öğretmen paneli (+ student/[id] detay)
  api/
    auth/[...nextauth]   NextAuth
    pretest, posttest    Test puanlama (doğru cevaplar yalnızca sunucuda)
    modules, modules/[id]
    progress             Doğrulama sorusu cevabı + AI geri bildirimi
    ai/analyze-prompt    Yerel Ollama prompt analizi
    prompt-exercises     Öğrencinin kendi geçmişi
    teacher/export       CSV
components/              Arayüz bileşenleri (ui/ = shadcn tarzı temel bileşenler)
lib/
  db.ts                  SQLite bağlantısı ve tipler
  auth.ts                NextAuth ayarları, rol kontrolü
  ai.ts                  Ollama istemcisi (yalnızca localhost'a izin verir)
  learning.ts            Seviye, modül filtreleme, kilit mantığı
  tests.ts               Ön/son test soruları (paralel formlar)
  stats.ts               Öğretmen istatistikleri
db/
  schema.sql             Tablo tanımları
  seed-data.ts           Örnek kullanıcılar, 6 modül, 18 soru
  seed.ts                Seed komutu
  reset.ts               Tüm verileri silip örnek verileri yeniden yükler
middleware.ts            Rol bazlı sayfa koruması
```

## Güvenlik ve KVKK özeti

- Şifreler **bcrypt** ile hash'lenir.
- Oturum, NextAuth JWT olarak **HttpOnly, SameSite=Lax** çerezde tutulur (8 saat).
- Doğru cevaplar istemciye gönderilmez; tüm puanlama sunucuda yapılır.
- `lib/ai.ts`, `OLLAMA_URL` yerel bir adres değilse (localhost / 127.0.0.1 / ::1) isteği **reddeder**.
- Google Analytics, CDN fontu veya harici betik yoktur. `robots: noindex` ayarlıdır.
- `data/` klasörü `.gitignore` içindedir; veritabanı yanlışlıkla bir depoya gönderilmez.
- Araştırma bitince verileri silmek için: `npm run db:reset` (önce CSV yedeği alın).
