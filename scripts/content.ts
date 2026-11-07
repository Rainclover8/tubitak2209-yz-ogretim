// Modül içerikleri ve doğrulama soruları — supabase/seed.sql bu dosyadan üretilir.
// Değiştirdikten sonra: npm run db:generate-seed

type SeedQuestion = { q: string; options: string[]; correct: number; explanation: string };
export type SeedHotspot = { x: number; y: number; w: number; h: number; label: string; sim: string };
export type SeedStep = { title: string; text: string; image?: string; hotspots?: SeedHotspot[] };
type SeedModule = {
  slug: string;
  title: string;
  description: string;
  level: "beginner" | "intermediate" | "advanced";
  video_url: string | null;
  content_text: string;
  steps?: SeedStep[];
  questions: SeedQuestion[];
};

export const MODULES: SeedModule[] = [
  {
    slug: "bys",
    title: "SUBÜ Bilgi Yönetim Sistemi (BYS)",
    description:
      "SUBÜ BYS'ye nasıl giriş yapılır, kullanıcı adın ve ilk şifren nedir, ders kaydı, not ve belge işlemleri nereden yapılır?",
    level: "beginner",
    video_url: null, // YouTube (liste dışı) bağlantısı veya "/videos/dosya.mp4"
    content_text: `BYS (Bilgi Yönetim Sistemi), okuldaki resmî işlerinin yapıldığı yerdir: ders kaydı, ders programı, notlar ve belgeler.

Adres: bys.subu.edu.tr
Kullanıcı adı: öğrenci numaran
İlk şifre: genellikle T.C. kimlik numaran

LMS hesabın da BYS'den gelir. Ders kaydın onaylanınca derslerin 24 saat içinde LMS'de görünür.`,
    steps: [
      {
        title: "Giriş yap",
        text: "bys.subu.edu.tr adresine git. Kutuya sadece öğrenci numaranı yaz, şifreni gir, Giriş'e bas. İşaretli yerlere tıklayıp denemesini yapabilirsin.",
        image: "/modules/bys/01-giris.png",
        hotspots: [
          { x: 11.9, y: 22, w: 33.9, h: 7.1, label: "Kullanıcı adı", sim: "bys-giris" },
          { x: 11.9, y: 33.3, w: 33.9, h: 7.1, label: "Şifre", sim: "bys-giris" },
          { x: 11.9, y: 49, w: 33.9, h: 7.1, label: "Giriş", sim: "bys-giris" },
        ],
      },
      {
        title: "Giremiyor musun?",
        text: "e-Devlet ile de girebilirsin. Şifreni unuttuysan \"Şifremi Unuttum\", numaranı bilmiyorsan \"Öğrenci Numara Sorgulama\" bağlantısını kullan.",
        image: "/modules/bys/02-giremiyorum.png",
        hotspots: [
          { x: 11.9, y: 58.1, w: 33.9, h: 7.4, label: "e-Devlet ile giriş", sim: "bys-edevlet" },
          { x: 20, y: 84, w: 17, h: 4, label: "Şifremi unuttum", sim: "bys-sifre" },
          { x: 16.5, y: 88.1, w: 24, h: 4, label: "Öğrenci numara sorgulama", sim: "bys-numara" },
        ],
      },
      {
        title: "BYS ana ekranı",
        text: "Giriş yapınca önce bu ekran açılır. Notların, ders kaydın ve belgelerin için \"Öğrenci Bilgi Sistemi\"ne tıkla. İşin bitince sol üstteki çıkış simgesine bas.",
        image: "/modules/bys/03-portal.png",
        hotspots: [
          { x: 14.8, y: 12.1, w: 3.9, h: 12.7, label: "Çıkış", sim: "bys-cikis" },
          { x: 24.8, y: 43.9, w: 17.2, h: 10.6, label: "Öğrenci Bilgi Sistemi", sim: "bys-anasayfa" },
          { x: 24.8, y: 57.0, w: 18.6, h: 10.6, label: "Ders Programı Sistemi", sim: "bys-ders-programi" },
        ],
      },
      {
        title: "Öğrenci Bilgi Sistemi menüsü",
        text: "Sol menüde her şey sırayla durur: Ders Programı, Sınav Programı, Seçilen Dersler, Not Dökümü, Derse Yazılma ve en altta Belge İşlemi.",
        image: "/modules/bys/04-menu.png",
        hotspots: [
          { x: 21.5, y: 28.8, w: 5.7, h: 4.1, label: "Çıkış", sim: "bys-cikis" },
          { x: 1.2, y: 62.9, w: 28.6, h: 4.6, label: "Ders Programı", sim: "bys-ders-programi" },
          { x: 1.2, y: 68.1, w: 28.6, h: 4.6, label: "Sınav Programı", sim: "bys-sinav" },
          { x: 1.2, y: 73.2, w: 28.6, h: 4.6, label: "Seçilen Dersler", sim: "bys-secilen" },
          { x: 1.2, y: 78.3, w: 28.6, h: 4.6, label: "Not Dökümü", sim: "bys-not" },
          { x: 1.2, y: 88.5, w: 28.6, h: 4.6, label: "Derse Yazılma", sim: "bys-ders-kaydi" },
        ],
      },
      {
        title: "Ders programına bak",
        text: "Hangi gün, hangi saatte dersin olduğunu buradan görürsün. Oklarla haftalar arasında geç; \"Hafta\" düğmesi tablo görünümü verir.",
        image: "/modules/bys/05-ders-programi.png",
        hotspots: [{ x: 2.9, y: 14.1, w: 63.5, h: 83.9, label: "Ders programını dene", sim: "bys-ders-programi" }],
      },
      {
        title: "Notlarını gör",
        text: "Not Dökümü'nde her dersin puanı ve harf notu, en altta da dönem (DNO) ve genel (GNO) not ortalaman yazar.",
        image: "/modules/bys/06-not-dokumu.png",
        hotspots: [{ x: 2.9, y: 4.5, w: 62.6, h: 76.1, label: "Not dökümünü dene", sim: "bys-not" }],
      },
      {
        title: "Öğrenci belgesi al",
        text: "Belge İşlemi'nde belge türünü ve dilini seç, \"Belge Talebi Gönder\"e bas. Onaylanınca listede büyüteç çıkar; ona tıklayıp belgeyi aç ve indir.",
        image: "/modules/bys/07-belge.png",
        hotspots: [
          { x: 19.3, y: 5.7, w: 45.5, h: 8.6, label: "Belge türü", sim: "bys-belge" },
          { x: 19.3, y: 18.2, w: 45.5, h: 8.6, label: "Dil", sim: "bys-belge" },
          { x: 52.5, y: 33.5, w: 12.9, h: 9.0, label: "Belge Talebi Gönder", sim: "bys-belge" },
          { x: 59.1, y: 64.7, w: 3.3, h: 23.1, label: "Belgeyi aç", sim: "bys-belge" },
        ],
      },
    ],
    questions: [
      {
        q: "SUBÜ BYS'ye ilk kez giriş yaparken kullanıcı adı olarak ne yazılır?",
        options: ["Kişisel e-posta adresi", "T.C. kimlik numarası", "Öğrenci numarası (noktasız)", "Ad ve soyad"],
        correct: 2,
        explanation: "Kullanıcı adın öğrenci numarandır ve noktasız yazılır. Kişisel e-posta veya T.C. kimlik numarasıyla kullanıcı adı olarak giriş yapılamaz.",
      },
      {
        q: "Öğrenci numaranı bilmiyorsan ne yaparsın?",
        options: [
          "Rastgele bir numara denerim",
          "SUBÜ'nün öğrenci numarası sorgulama sayfasından T.C. kimlik numaramla öğrenirim",
          "Sosyal medyadan sorarım",
          "Giriş yapmaktan vazgeçerim",
        ],
        correct: 1,
        explanation: "ogrencisorgula.bys.subu.edu.tr adresindeki sorgulama sayfasına T.C. kimlik numaranı yazarak öğrenci numaranı öğrenebilirsin.",
      },
      {
        q: "BYS'de ders kaydın onaylandı ama dersin LMS'de görünmüyor. En olası açıklama nedir?",
        options: [
          "Ders iptal edilmiştir",
          "Bilgiler LMS'ye en geç 24 saat içinde aktarılır; biraz beklemek gerekir",
          "LMS hesabını yeniden açmalısın",
          "Başka bir öğrencinin hesabıyla girmelisin",
        ],
        correct: 1,
        explanation: "Derse yazılma ve danışman onayı tamamlandıktan sonra bilgiler en geç 24 saat içinde Uzaktan Eğitim Platformu'na (LMS) senkronize edilir.",
      },
    ],
  },
  {
    slug: "lms",
    title: "SUBÜ Uzaktan Eğitim Platformu (LMS)",
    description:
      "lms.subu.edu.tr'ye giriş, ders materyallerine ulaşma, ödev teslim etme ve duyuruları takip etme.",
    level: "beginner",
    video_url: null, // YouTube (liste dışı) bağlantısı veya "/videos/dosya.mp4"
    content_text: `Uzaktan Eğitim Platformu (LMS), derslerinin çevrim içi sınıfıdır. Adresi: lms.subu.edu.tr

LMS'de neler bulunur?
• Ders notları, sunumlar ve videolar
• Ödev teslim alanları (son teslim tarihli)
• Çevrim içi sınavlar
• Duyurular ve canlı ders bağlantıları

Giriş bilgilerin BYS'den gelir:
• Kullanıcı adı: öğrenci numaran (noktasız)
• İlk girişte şifre: T.C. kimlik numaran
• Ya da "e-Devlet ile Giriş Yap" düğmesini kullanabilirsin.
• Şifreni unutursan giriş sayfasındaki "Parolamı Unuttum" bağlantısını kullan.

Sorun yaşarsan: uzem@subu.edu.tr adresine öğrenci numaranı ve sorunu yazarak Uzaktan Eğitim Merkezi'ne (UZEM) ulaşabilirsin.

İyi bir LMS kullanıcısı olmak için:
1. Duyuruları haftada en az 2–3 kez kontrol et.
2. Ödevleri son dakikaya bırakma; yükleme sırasında sorun çıkabilir.
3. Yükledikten sonra teslim onayını kontrol et.`,
    steps: [
      {
        title: "LMS'ye giriş yap",
        text: "lms.subu.edu.tr adresine git. Kullanıcı Adı: öğrenci numaran. Parola: ilk girişte T.C. kimlik numaran. İstersen kırmızı \"e-Devlet ile Giriş Yap\" düğmesini kullan.",
        image: "/modules/lms/01-giris.png",
        hotspots: [
          { x: 37.5, y: 15.7, w: 30.6, h: 9.6, label: "Kullanıcı Adı", sim: "lms-giris" },
          { x: 37.5, y: 31.9, w: 30.6, h: 9.6, label: "Parola", sim: "lms-giris" },
          { x: 60.0, y: 54.6, w: 8.2, h: 10.0, label: "Giriş Yap", sim: "lms-giris" },
          { x: 37.5, y: 71.1, w: 9.1, h: 6.0, label: "Parolamı Unuttum", sim: "lms-sifre" },
        ],
      },
      {
        title: "Ana sayfayı tanı",
        text: "Eğitimlerim'de bu dönemki derslerin, Sınav Yerleri'nde sınavının binası, salonu ve sıra numaran, sağda da duyurular yer alır.",
        image: "/modules/lms/02-anasayfa.png",
        hotspots: [
          { x: 5.7, y: 21.1, w: 43.4, h: 46.4, label: "Eğitimlerim", sim: "lms-anasayfa" },
          { x: 50.5, y: 51.8, w: 21.1, h: 44.3, label: "Duyurular", sim: "lms-anasayfa" },
          { x: 5.7, y: 72.2, w: 43.4, h: 25.6, label: "Sınav Yerleri", sim: "lms-sinav-yeri" },
        ],
      },
      {
        title: "Ders sayfası",
        text: "Bir derse tıklayınca haftalara ayrılmış içerik açılır: sanal sınıf (canlı ders), ders notu (PDF) ve ders videosu. Sağda devam durumun ve kısa sınavlar görünür.",
        image: "/modules/lms/03-ders.png",
        hotspots: [
          { x: 0.4, y: 27.7, w: 40.1, h: 6.7, label: "Sanal sınıf", sim: "lms-sanal-sinif" },
          { x: 0.4, y: 34.6, w: 40.1, h: 4.7, label: "Ders notu (PDF)", sim: "lms-ders" },
          { x: 0.4, y: 59.8, w: 40.1, h: 6.6, label: "Ders videosu", sim: "lms-ders" },
          { x: 42.0, y: 35.6, w: 28.3, h: 13.7, label: "Devam durumu", sim: "lms-ders" },
        ],
      },
      {
        title: "Canlı derse katıl",
        text: "Sanal sınıfa ders saatinde katılırsan devamın sayılır. Katılmazsan satırda \"Katılmadınız\" yazar; kaçırdığın dersin videosunu sonra izleyebilirsin.",
      },
      {
        title: "Ödevi yükle ve kontrol et",
        text: "Ödev alanını aç, dosyanı seç ve yükle. Yükledikten sonra dosyanın listede göründüğünü kontrol et. Son teslim saatini bekleme; yükleme sırasında sorun çıkabilir.",
      },
    ],
    questions: [
      {
        q: "SUBÜ LMS'ye ilk kez giriş yapan bir öğrenci şifre olarak ne kullanır?",
        options: ["Öğrenci numarasını", "T.C. kimlik numarasını", "Doğum tarihini", "Kişisel e-posta şifresini"],
        correct: 1,
        explanation: "İlk girişte kullanıcı adı öğrenci numarası, şifre T.C. kimlik numarasıdır. Alternatif olarak e-Devlet ile de giriş yapılabilir.",
      },
      {
        q: "LMS'ye ödev yükledikten sonra ilk yapman gereken nedir?",
        options: ["Hemen çıkış yapmak", "Teslim onayını / yüklenen dosyayı kontrol etmek", "Dosyayı bilgisayardan silmek", "Hocaya aynı dosyayı WhatsApp'tan atmak"],
        correct: 1,
        explanation: "Yükleme bazen yarım kalabilir. Teslim durumunu ve dosyanın doğru olduğunu kontrol etmek ödevin gerçekten teslim edildiğini garanti eder.",
      },
      {
        q: "LMS'ye giriş yapamıyorsun ve şifre sıfırlama da işe yaramadı. Kime başvurursun?",
        options: ["Sınıf arkadaşına şifresini sorarım", "uzem@subu.edu.tr adresine öğrenci numaramla yazarım", "Yeni bir hesap açarım", "Hiçbir şey yapmam"],
        correct: 1,
        explanation: "LMS ile ilgili destek için Uzaktan Eğitim Merkezi'ne (UZEM) uzem@subu.edu.tr adresinden ulaşabilirsin.",
      },
    ],
  },
  {
    slug: "odev-belgeleri",
    title: "Ödev Belgeleri: Word, Excel ve PDF",
    description:
      "Hocanın istediği formatta ödev hazırlama: Word, Excel ve PDF dosyaları, PDF'e çevirme, kâğıt ödevi tarama ve doğru gönderme.",
    level: "beginner",
    video_url: null, // YouTube (liste dışı) bağlantısı veya "/videos/dosya.mp4"
    content_text: `Hocalar ödevleri genellikle belirli bir formatta ister. Formatı yanlış göndermek, ödevin açılamamasına veya not kaybına yol açabilir.

Sık kullanılan belge formatları:
• .docx → Word belgesi (düzenlenebilir metin)
• .xlsx → Excel çalışma kitabı (tablo, formül, grafik)
• .pptx → PowerPoint sunusu
• .pdf → Her cihazda aynı görünen, düzenlenmeye kapalı belge

Hangi formatı göndermeliyim?
• Hoca hangi formatı istediyse onu gönder. İstenmediyse metin ödevlerinde PDF en güvenlisidir: sayfa düzeni, yazı tipi ve resimler bozulmaz.
• Excel ödevlerinde formüllerin görülmesi gerekiyorsa .xlsx gönder; PDF'te formüller görünmez.

Dosyanın uzantısını göremiyorsan:
• Windows: Dosya Gezgini → Görünüm → "Dosya adı uzantıları" kutusunu işaretle.
• Mac: Finder → Ayarlar → İleri Düzey → "Tüm dosya adı uzantılarını göster".

Güvenlik: İçinde kişisel bilgi olan belgeleri tanımadığın "çevrimiçi dönüştürücü" sitelere yükleme. Word, Excel ve Google Dokümanlar zaten PDF'e çevirebilir.`,
    steps: [
      {
        title: "Word belgesini PDF'e çevir (bilgisayar)",
        text: "Word'de Dosya → Farklı Kaydet → Kayıt türü: PDF (*.pdf) → Kaydet. Mac'te Dosya → Farklı Kaydet → Dosya Biçimi: PDF.",
      },
      {
        title: "Excel'i PDF'e çevir",
        text: "Excel'de önce Sayfa Düzeni'nden yönlendirmeyi (Dikey/Yatay) ayarla, sonra Dosya → Farklı Kaydet → PDF. Tablo sayfaya sığmıyorsa Ölçeklendirme: \"Sayfayı Tek Sayfaya Sığdır\".",
      },
      {
        title: "Google Dokümanlar / E-Tablolar ile",
        text: "Dosya → İndir → PDF Belgesi (.pdf). Word formatında isteniyorsa: Dosya → İndir → Microsoft Word (.docx).",
      },
      {
        title: "İnternetten ücretsiz dönüştür (iLovePDF)",
        text: "Bilgisayarında Word yoksa ilovepdf.com/tr adresine gir, \"Word'den PDF'e\" aracını aç, \"WORD dosyasını seç\"e bas. Dönüşünce \"PDF'i indir\"e tıkla. Excel, PowerPoint ve JPG için de \"PDF'e Dönüştür\" menüsünü kullan. Kimlik gibi kişisel bilgi içeren belgeleri internet sitelerine yükleme.",
        image: "/modules/odev-belgeleri/04-ilovepdf.png",
      },
      {
        title: "Telefonda PDF yapma",
        text: "Word/Excel mobil uygulamasında Paylaş veya Dışa Aktar → PDF seç. iPhone'da herhangi bir belgeyi açıp Paylaş → Yazdır → önizlemeyi iki parmakla büyüterek de PDF oluşturabilirsin.",
      },
      {
        title: "Kâğıt ödevi tara",
        text: "El yazısı ödevi fotoğraf yerine tarayarak PDF yap: Android'de Google Drive → + → Tara; iPhone'da Dosyalar veya Notlar uygulaması → Belgeleri Tara. Sayfaları sırayla tarayıp tek PDF olarak kaydet.",
      },
      {
        title: "Dosyayı doğru adlandır ve gönder",
        text: "Örnek ad: 2512345_AyseKara_BIL101_Odev1.pdf. LMS'deki ödev alanına yükle ve teslim onayını kontrol et. E-postayla göndermen istendiyse dosyayı ek olarak ekle, konu satırına ders kodunu ve ödev adını yaz.",
      },
    ],
    questions: [
      {
        q: "Hoca format belirtmeden 'ödevi gönderin' dedi; ödev biçimlendirilmiş bir metin. En güvenli seçenek hangisi?",
        options: ["Ekran görüntüsü olarak göndermek", "PDF olarak göndermek", "Metni e-postanın içine yapıştırmak", "Fotoğrafını çekip göndermek"],
        correct: 1,
        explanation: "PDF her cihazda aynı görünür; yazı tipi, sayfa düzeni ve resimler bozulmaz.",
      },
      {
        q: "Excel ödevinde hocanın yazdığın formülleri görmesi gerekiyor. Hangi formatta göndermelisin?",
        options: [".pdf", ".xlsx", ".jpg", ".txt"],
        correct: 1,
        explanation: "PDF'e çevrilince formüller kaybolur, yalnızca sonuçlar görünür. Formüllerin görünmesi için Excel dosyasını (.xlsx) gönder.",
      },
      {
        q: "El yazısıyla hazırladığın 4 sayfalık ödevi göndermen gerekiyor. En uygun yöntem hangisi?",
        options: [
          "4 ayrı fotoğraf çekip WhatsApp'tan göndermek",
          "Telefonun tarama özelliğiyle sayfaları tek bir PDF yapıp LMS'ye yüklemek",
          "Sayfaları okula götürüp kapının altından atmak",
          "Bir çevrimiçi siteye yükleyip bağlantısını göndermek",
        ],
        correct: 1,
        explanation: "Google Drive (Tara) veya iPhone Dosyalar/Notlar (Belgeleri Tara) ile sayfaları düzgün, okunaklı tek bir PDF hâline getirebilirsin.",
      },
    ],
  },
  {
    slug: "odev-medya",
    title: "Ödev Medyası: Video ve Ses (MP4, MP3)",
    description:
      "Video ve ses ödevleri: MP4/MP3 nedir, telefonda kayıt, MOV ve M4A dosyalarını dönüştürme, boyut küçültme ve büyük dosyaları gönderme.",
    level: "beginner",
    video_url: null, // YouTube (liste dışı) bağlantısı veya "/videos/dosya.mp4"
    content_text: `Bazı derslerde video sunumu, röportaj veya ses kaydı ödevi istenir. Hocalar genellikle MP4 (video) ve MP3 (ses) formatı ister, çünkü her cihazda açılırlar.

Formatları tanı:
• .mp4 → En yaygın video formatı
• .mov → iPhone'un video formatı (bazı bilgisayarlarda açılmayabilir)
• .mp3 → En yaygın ses formatı
• .m4a → iPhone Ses Kayıtları uygulamasının formatı
• .wav → Sıkıştırılmamış ses (çok büyük dosya)

Kayıt ipuçları:
• Videoyu telefonu yatay tutarak, sessiz ve aydınlık bir ortamda çek.
• 1080p çözünürlük ödevler için yeterlidir; 4K dosyayı gereksiz büyütür.
• iPhone'da Ayarlar → Kamera → Formatlar → "En Uyumlu" seçilirse videolar her yerde daha kolay açılır.

Dönüştürme ve küçültme için ücretsiz, güvenilir programlar:
• VLC Media Player (videolan.org): Video ve ses dönüştürme
• HandBrake (handbrake.fr): Videoyu MP4'e çevirme ve küçültme
• Audacity (audacityteam.org): Ses düzenleme ve MP3 olarak dışa aktarma

Güvenlik: İçinde senin veya arkadaşlarının yüzü ve sesi olan kayıtları tanımadığın çevrimiçi dönüştürücü sitelere yükleme; bunlar kişisel veridir (KVKK).`,
    steps: [
      {
        title: "MOV videoyu MP4'e çevir (HandBrake)",
        text: "HandBrake'i aç → videoyu sürükle → Ön Ayar (Preset): \"Fast 1080p30\" (daha küçük dosya için \"Fast 720p30\") → Biçim: MP4 → Başlat (Start Encode).",
      },
      {
        title: "İnternetten ücretsiz dönüştür (CloudConvert)",
        text: "Program kuramıyorsan cloudconvert.com/mov-to-mp4 adresine gir, üstteki kutulardan biçimleri seç (MOV → MP4), \"Select File\" ile dosyanı yükle, \"Convert\"e bas ve bitince \"Download\" ile indir.",
        image: "/modules/odev-medya/04-cloudconvert-mp4.png",
      },
      {
        title: "Videodan sadece sesi al (MP4 → MP3)",
        text: "Hoca ses kaydı istiyorsa cloudconvert.com/mp4-to-mp3 adresinde aynı adımları uygula. Ücretsiz sürümde günlük dönüştürme sınırı vardır; büyük dosyalar için HandBrake veya VLC daha uygundur.",
        image: "/modules/odev-medya/05-cloudconvert-mp3.png",
      },
      {
        title: "VLC ile dönüştür",
        text: "VLC'de Medya → Dönüştür/Kaydet → dosyayı ekle → Dönüştür → Profil: \"Video - H.264 + MP3 (MP4)\" veya ses için \"Audio - MP3\" → hedef dosya adını .mp4/.mp3 ile bitir → Başlat.",
      },
      {
        title: "Ses kaydını MP3 yap (Audacity)",
        text: "Audacity'de Dosya → Aç → kaydı seç → Dosya → Dışa Aktar → MP3 olarak dışa aktar. Konuşma kayıtları için 128 kbps yeterlidir.",
      },
      {
        title: "Dosya çok büyükse küçült",
        text: "LMS'nin veya e-postanın dosya sınırını aşıyorsa videoyu HandBrake ile 720p'ye düşür. 5 dakikalık 720p bir video genellikle birkaç on MB olur.",
      },
      {
        title: "Büyük dosyayı bağlantıyla gönder",
        text: "Hoca izin veriyorsa dosyayı Google Drive veya OneDrive'a yükle → Paylaş → \"Bağlantıya sahip olan herkes görüntüleyebilir\" → bağlantıyı kopyalayıp ödev alanına veya e-postaya yapıştır. Göndermeden önce bağlantıyı gizli pencerede açıp çalıştığını kontrol et.",
      },
      {
        title: "Göndermeden önce kontrol et",
        text: "Dosyayı baştan sona oynat: ses var mı, görüntü düz mü, süre doğru mu? Dosya adını düzenle: 2512345_AyseKara_ILT102_VideoOdev.mp4",
      },
    ],
    questions: [
      {
        q: "iPhone'la çektiğin .mov videoyu hoca MP4 olarak istiyor. Ne yaparsın?",
        options: [
          "Dosyanın adındaki .mov'u .mp4 olarak değiştiririm",
          "HandBrake veya VLC ile MP4'e dönüştürürüm",
          "Videoyu ekran kaydıyla tekrar çekerim",
          "Hocaya MOV'un aynı şey olduğunu söylerim",
        ],
        correct: 1,
        explanation: "Uzantıyı elle değiştirmek dosyayı dönüştürmez. HandBrake veya VLC gibi bir programla gerçekten MP4'e çevirmelisin.",
      },
      {
        q: "Video ödevin LMS'nin dosya boyutu sınırını aşıyor. En uygun çözüm hangisi?",
        options: [
          "Videoyu 3 parçaya bölüp 3 ayrı ödev olarak yüklemek",
          "Videoyu HandBrake ile 720p'ye düşürüp küçültmek",
          "Ödevi teslim etmemek",
          "Videoyu WhatsApp'tan hocaya göndermek",
        ],
        correct: 1,
        explanation: "Çözünürlüğü 720p'ye düşürmek kaliteyi ödev için yeterli tutarken dosyayı çok küçültür. Hâlâ büyükse, hoca izin veriyorsa Drive/OneDrive bağlantısı paylaşılabilir.",
      },
      {
        q: "Arkadaşlarınla çektiğin röportaj videosunu dönüştürmek için hangisi daha güvenlidir?",
        options: [
          "Arama motorunda çıkan ilk çevrimiçi dönüştürücü siteye yüklemek",
          "Bilgisayarına kurduğun VLC veya HandBrake gibi güvenilir bir programı kullanmak",
          "Videoyu sosyal medyaya yükleyip oradan indirmek",
          "Bir yabancıdan dönüştürmesini istemek",
        ],
        correct: 1,
        explanation: "Videoda yüzler ve sesler var; bunlar kişisel veridir. Kendi bilgisayarında çalışan güvenilir programlar veriyi kimseye göndermez.",
      },
    ],
  },
  {
    slug: "eposta",
    title: "Kurumsal E-posta Yazma Kuralları",
    description:
      "Hocalarınıza ve idari birimlere resmî, net ve saygılı e-posta yazmanın temel kurallarını öğrenin.",
    level: "beginner",
    video_url: null, // YouTube (liste dışı) bağlantısı veya "/videos/dosya.mp4"
    content_text: `Kurumsal e-posta, akademik iletişimin resmî yoludur. Doğru yazılmış bir e-posta hem hızlı yanıt almanızı sağlar hem de iyi bir izlenim bırakır.

Bir kurumsal e-postanın bölümleri:
1. Konu satırı: Kısa ve açıklayıcı olmalı. Örn: "BİL101 – 2. Ödev Teslim Süresi Hakkında"
2. Hitap: "Sayın Dr. Öğr. Üyesi Ayşe Yılmaz," veya "Sayın Hocam,"
3. Kendinizi tanıtın: Ad-soyad, bölüm, öğrenci numarası, ders adı
4. Asıl mesaj: Kısa, net ve tek bir konuya odaklı
5. Kapanış: "Saygılarımla," + Ad Soyad + Öğrenci No

Kaçınılması gerekenler:
• Konu satırını boş bırakmak
• "Hocam naber", "slm" gibi gayriresmî ifadeler
• Tamamı BÜYÜK HARFLE yazmak (bağırmak gibi algılanır)
• Kişisel (ör. oyuncu adı içeren) e-posta adresinden yazmak — okul e-postanızı kullanın
• Gece yarısı acil yanıt beklemek`,
    questions: [
      {
        q: "Hocanıza yazacağınız e-posta için en uygun konu satırı hangisidir?",
        options: ["(boş)", "ACİL!!!", "Merhaba hocam", "BİL101 – 2. Ödev Teslim Süresi Hakkında"],
        correct: 3,
        explanation: "Ders kodu ve konuyu içeren konu satırı, e-postanın ne hakkında olduğunu hemen anlatır.",
      },
      {
        q: "Kurumsal e-postada kendinizi tanıtırken hangi bilgiler yer almalıdır?",
        options: ["Sadece adınız", "Ad-soyad, bölüm, öğrenci numarası ve ilgili ders", "Telefon numaranız ve adresiniz", "Sosyal medya hesaplarınız"],
        correct: 1,
        explanation: "Hocanız birçok öğrenciyle çalışır; ad-soyad, bölüm, numara ve ders bilgisi sizi hızlıca tanımasını sağlar.",
      },
      {
        q: "E-postanın tamamını BÜYÜK HARFLE yazmak neden uygun değildir?",
        options: ["Daha fazla yer kaplar", "Okuyucu tarafından bağırmak gibi algılanır", "E-posta sistemi engeller", "Türkçe karakterler bozulur"],
        correct: 1,
        explanation: "Dijital iletişimde tamamı büyük harf, sesini yükseltmek/bağırmak olarak algılanır ve kaba bulunabilir.",
      },
    ],
  },
  {
    slug: "kvkk",
    title: "KVKK — Kişisel Verilerimi Koruyorum",
    description:
      "6698 sayılı Kişisel Verilerin Korunması Kanunu'nun temel kavramlarını ve öğrenci olarak haklarınızı öğrenin.",
    level: "beginner",
    video_url: null, // YouTube (liste dışı) bağlantısı veya "/videos/dosya.mp4"
    content_text: `KVKK (6698 sayılı Kişisel Verilerin Korunması Kanunu), kişisel verilerinizin nasıl işlenebileceğini düzenler.

Kişisel veri nedir?
Kimliği belirli veya belirlenebilir bir kişiye ait her türlü bilgi: ad-soyad, T.C. kimlik no, telefon, e-posta, fotoğraf, öğrenci numarası, IP adresi…

Özel nitelikli kişisel veri:
Sağlık bilgileri, biyometrik veriler (parmak izi, yüz tanıma), din, siyasi görüş gibi veriler daha sıkı korunur.

Haklarınız (KVKK md. 11):
• Verinizin işlenip işlenmediğini öğrenme
• İşlenmişse bilgi talep etme
• Yanlış verilerin düzeltilmesini isteme
• Silinmesini veya yok edilmesini isteme

Günlük hayatta dikkat:
1. Kimlik fotokopinizi gereksiz yere paylaşmayın.
2. Sınıf arkadaşlarınızın fotoğraf/ses kaydını izinsiz paylaşmayın.
3. Yapay zekâ araçlarına başkalarının kişisel verilerini yazmayın.
4. "Aydınlatma metni" ve "açık rıza" metinlerini okumadan onaylamayın.`,
    questions: [
      {
        q: "Aşağıdakilerden hangisi KVKK'ya göre 'özel nitelikli kişisel veri'dir?",
        options: ["E-posta adresi", "Öğrenci numarası", "Sağlık raporu bilgisi", "Doğum yeri"],
        correct: 2,
        explanation: "Sağlık bilgileri, biyometrik veriler, din ve siyasi görüş gibi veriler özel nitelikli kişisel veridir ve daha sıkı korunur.",
      },
      {
        q: "Sınıf arkadaşınızın ders sırasında çekilmiş fotoğrafını izni olmadan sosyal medyada paylaşmak:",
        options: ["Sorun değildir, herkes paylaşıyor", "KVKK açısından kişisel verinin izinsiz paylaşımıdır", "Sadece hocanın izni yeterlidir", "Yüzü bulanık değilse sorun yoktur"],
        correct: 1,
        explanation: "Fotoğraf kişisel veridir. Kişinin rızası olmadan paylaşmak hem KVKK hem de etik açıdan sorunludur.",
      },
      {
        q: "Bir yapay zekâ sohbet aracına ödev yardımı için yazı yapıştırırken hangisinden kaçınmalısınız?",
        options: ["Ders konusunu yazmaktan", "Arkadaşlarınızın ad-soyad ve telefon bilgilerini yazmaktan", "Türkçe yazmaktan", "Soru sormaktan"],
        correct: 1,
        explanation: "Başkalarının kişisel verilerini üçüncü taraf YZ araçlarına girmek, bu verilerin sizin kontrolünüz dışında işlenmesine yol açar.",
      },
    ],
  },
  {
    slug: "guvenlik",
    title: "Dijital Güvenlik — Şifre ve Kimlik Avı",
    description:
      "Güçlü şifre oluşturma, iki adımlı doğrulama ve kimlik avı (phishing) e-postalarını tanıma yöntemleri.",
    level: "beginner",
    video_url: null, // YouTube (liste dışı) bağlantısı veya "/videos/dosya.mp4"
    content_text: `Hesaplarınızın güvenliği büyük ölçüde sizin alışkanlıklarınıza bağlıdır.

Güçlü şifre nasıl olur?
• En az 12 karakter
• Büyük-küçük harf, rakam ve sembol karışımı
• Kişisel bilgi içermez (doğum tarihi, isim, "123456" gibi)
• Her hesap için farklı şifre — bir şifre çalınırsa diğerleri güvende kalır
• İpucu: Akılda kalıcı bir cümle kullanın → "Hendek'te2Kahve&1Simit!"

İki Adımlı Doğrulama (2FA):
Şifrenize ek olarak telefonunuza gelen kodu ister. Şifreniz çalınsa bile hesabınız korunur.

Kimlik avı (phishing) belirtileri:
1. Aciliyet: "Hesabınız 24 saat içinde kapatılacak!"
2. Garip gönderen adresi: bys-destek@gmaiI.com (dikkat: I harfi!)
3. Şifre veya kart bilgisi isteyen bağlantılar
4. Yazım hataları ve genel hitap: "Sayın kullanıcı"
5. Bağlantının üzerine gelince farklı bir adres görünmesi

Altın kural: Üniversite veya banka sizden asla e-posta ile şifre istemez.`,
    questions: [
      {
        q: "Aşağıdaki şifrelerden hangisi en güçlüdür?",
        options: ["123456", "ahmet2005", "Hendek'te2Kahve&1Simit!", "sifre"],
        correct: 2,
        explanation: "Uzun, büyük-küçük harf, rakam ve sembol içeren ve kişisel bilgi barındırmayan şifre en güçlüsüdür.",
      },
      {
        q: "'bys-destek@gmaiI.com' adresinden 'Hesabınız 24 saat içinde kapanacak, şifrenizi girin' e-postası geldi. Ne yapmalısınız?",
        options: ["Bağlantıya tıklayıp şifreyi girmek", "E-postayı yanıtlayıp şifreyi göndermek", "Bağlantıya tıklamadan e-postayı bildirmek/silmek", "Arkadaşlarınıza iletmek"],
        correct: 2,
        explanation: "Aciliyet, şüpheli gönderen ve şifre talebi tipik kimlik avı belirtileridir. Tıklamayın, BT birimine bildirin.",
      },
      {
        q: "İki adımlı doğrulama (2FA) ne işe yarar?",
        options: ["Şifreyi hatırlamanızı sağlar", "Şifreniz çalınsa bile ek bir doğrulama ile hesabı korur", "İnterneti hızlandırır", "Virüsleri temizler"],
        correct: 1,
        explanation: "2FA, şifreye ek olarak sizin elinizdeki bir cihazdan kod ister; saldırgan yalnızca şifreyle giriş yapamaz.",
      },
    ],
  },
  {
    slug: "yapay-zeka",
    title: "Yapay Zekâya Nasıl Soru Sorulur (Prompt Yazma)",
    description:
      "Yapay zekâ araçlarından daha doğru ve faydalı yanıtlar almak için etkili prompt yazma tekniklerini öğrenin.",
    level: "beginner",
    video_url: null, // YouTube (liste dışı) bağlantısı veya "/videos/dosya.mp4"
    content_text: `Prompt, yapay zekâya verdiğiniz talimat veya sorudur. Ne kadar iyi tarif ederseniz o kadar iyi yanıt alırsınız.

İyi bir promptun 4 bileşeni:
1. Rol: "Sen deneyimli bir muhasebe öğretmenisin."
2. Bağlam: "Meslek yüksekokulu 1. sınıf öğrencisiyim, konuyu yeni öğreniyorum."
3. Görev / Amaç: "Bana amortisman kavramını açıkla."
4. Format: "3 maddede, günlük hayattan bir örnekle, 150 kelimeyi geçmeden."

Zayıf prompt: "amortisman nedir"
Güçlü prompt: "Sen deneyimli bir muhasebe öğretmenisin. MYO 1. sınıf öğrencisiyim. Amortisman kavramını bir kafe işletmesinin kahve makinesi örneğiyle, 3 maddede ve sade bir dille açıklar mısın?"

Dikkat edilmesi gerekenler:
• YZ yanıtları hatalı olabilir ("halüsinasyon") — önemli bilgileri kaynaktan doğrulayın.
• Kişisel ve gizli verileri (T.C. no, şifre, başkalarının bilgileri) prompta yazmayın.
• Ödevi YZ'ye yazdırıp kendi eseriniz gibi teslim etmek akademik etik ihlalidir; YZ'yi öğrenme yardımcısı olarak kullanın.
• Yanıt beğenmezseniz promptu geliştirip tekrar sorun (iteratif yaklaşım).`,
    questions: [
      {
        q: "Aşağıdakilerden hangisi iyi bir promptun bileşenlerinden biri DEĞİLDİR?",
        options: ["Rol", "Bağlam", "Format", "Kişisel şifre bilgisi"],
        correct: 3,
        explanation: "İyi bir prompt rol, bağlam, görev ve format içerir. Şifre gibi gizli bilgiler asla prompta yazılmamalıdır.",
      },
      {
        q: "Hangi prompt daha iyi sonuç verir?",
        options: [
          "excel",
          "excel formül",
          "MYO öğrencisiyim. Excel'de bir sütundaki notların ortalamasını alan formülü, adım adım ve örnekle açıklar mısın?",
          "bana excel öğret hemen",
        ],
        correct: 2,
        explanation: "Bağlam (MYO öğrencisi), net görev (ortalama formülü) ve format (adım adım, örnekle) içeren prompt en iyi sonucu verir.",
      },
      {
        q: "Yapay zekânın verdiği bir bilginin doğruluğundan emin değilsiniz. Ne yapmalısınız?",
        options: ["Kesin doğrudur, kullanırım", "Güvenilir bir kaynaktan doğrularım", "Hiç kullanmam, YZ hep yanlıştır", "Aynı soruyu sorup aynı cevabı alırsam doğrudur"],
        correct: 1,
        explanation: "YZ modelleri 'halüsinasyon' denen uydurma bilgiler üretebilir. Önemli bilgileri ders kitabı, resmî site gibi güvenilir kaynaklardan doğrulayın.",
      },
    ],
  },
];
