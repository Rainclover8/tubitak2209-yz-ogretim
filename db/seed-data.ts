import type Database from "better-sqlite3";
import bcrypt from "bcryptjs";

type SeedQuestion = { q: string; options: string[]; correct: number; explanation: string };
type SeedModule = {
  title: string;
  description: string;
  level: "beginner" | "intermediate" | "advanced";
  video_url: string;
  content_text: string;
  questions: SeedQuestion[];
};

const USERS = [
  { name: "Admin", email: "admin@hendekmyo.edu.tr", password: "admin123", role: "teacher" },
  { name: "Ahmet Yılmaz", email: "ahmet@test.com", password: "123456", role: "student" },
  { name: "Fatma Demir", email: "fatma@test.com", password: "123456", role: "student" },
  { name: "Mehmet Kaya", email: "mehmet@test.com", password: "123456", role: "student" },
] as const;

export const MODULES: SeedModule[] = [
  {
    title: "BYS Nedir ve Nasıl Kullanılır",
    description:
      "Öğrenci Bilgi Yönetim Sistemi (BYS) üzerinden ders kaydı, not ve devamsızlık takibi gibi temel işlemleri öğrenin.",
    level: "beginner",
    video_url: "/videos/modul-1.mp4",
    content_text: `Bilgi Yönetim Sistemi (BYS), üniversitedeki akademik hayatınızın dijital merkezidir.

BYS ile neler yapabilirsiniz?
• Dönem başında ders kaydı (ders seçimi) yapmak ve danışman onayını takip etmek
• Ara sınav, final ve bütünleme notlarınızı görmek
• Transkript ve öğrenci belgesi almak
• Devamsızlık durumunuzu kontrol etmek
• Kişisel ve iletişim bilgilerinizi güncellemek

Giriş yaparken dikkat:
1. Yalnızca üniversitenin resmî adresinden (edu.tr uzantılı) giriş yapın.
2. Kullanıcı adınız genellikle öğrenci numaranızdır.
3. İlk girişte size verilen geçici şifreyi mutlaka değiştirin.
4. Ortak bilgisayarlarda işiniz bitince "Çıkış" yapmayı unutmayın.

İpucu: Ders kaydı tarihleri akademik takvimde ilan edilir; son güne bırakmayın, sistem yoğunluğu yaşanabilir.`,
    questions: [
      {
        q: "Aşağıdakilerden hangisi BYS üzerinden yapılabilecek bir işlem DEĞİLDİR?",
        options: ["Ders kaydı yapmak", "Sınav notlarını görmek", "Transkript almak", "Ders videolarını izlemek ve ödev yüklemek"],
        correct: 3,
        explanation: "Ders videoları ve ödev yükleme genellikle LMS (Öğrenme Yönetim Sistemi) üzerinden yapılır; BYS ise kayıt, not ve belge işlemleri içindir.",
      },
      {
        q: "BYS'ye ilk kez giriş yaptığınızda yapmanız gereken en önemli güvenlik adımı nedir?",
        options: ["Profil fotoğrafı yüklemek", "Geçici şifreyi değiştirmek", "Tüm dersleri seçmek", "Tarayıcıya şifreyi kaydetmek"],
        correct: 1,
        explanation: "Geçici şifreler başkaları tarafından bilinebilir. İlk girişte güçlü ve size özel bir şifre belirlemelisiniz.",
      },
      {
        q: "Okul kütüphanesindeki ortak bilgisayardan BYS'ye girdiniz. İşiniz bitince ne yapmalısınız?",
        options: ["Sekmeyi kapatmak yeterlidir", "Bilgisayarı kapatmadan bırakmak", "Sistemden 'Çıkış' yapmak", "Şifreyi tarayıcıya kaydetmek"],
        correct: 2,
        explanation: "Sekmeyi kapatmak oturumu sonlandırmayabilir. Ortak bilgisayarlarda her zaman 'Çıkış' butonunu kullanın.",
      },
    ],
  },
  {
    title: "LMS Üzerinden Ders Takibi",
    description:
      "Öğrenme Yönetim Sistemi (LMS) ile ders materyallerine ulaşma, ödev teslim etme ve duyuruları takip etme.",
    level: "beginner",
    video_url: "/videos/modul-2.mp4",
    content_text: `Öğrenme Yönetim Sistemi (LMS), derslerinizin çevrim içi sınıfıdır. Moodle, Canvas veya ALMS gibi sistemler bu gruba girer.

LMS'de neler bulunur?
• Ders notları, sunumlar ve videolar
• Ödev teslim alanları (son teslim tarihli)
• Çevrim içi sınavlar ve quizler
• Duyurular ve forum/tartışma alanları
• Canlı ders bağlantıları

İyi bir LMS kullanıcısı olmak için:
1. Duyuruları ve bildirimleri düzenli kontrol edin (haftada en az 2–3 kez).
2. Ödevleri son dakikaya bırakmayın; yükleme sırasında sorun çıkabilir.
3. Dosya adlarını anlamlı verin: "OgrenciNo_AdSoyad_Odev1.pdf"
4. Yükledikten sonra dosyanın gerçekten yüklendiğini (teslim onayını) kontrol edin.
5. Takvim özelliğini kullanarak tüm teslim tarihlerini tek yerden görün.`,
    questions: [
      {
        q: "LMS'ye ödev yükledikten sonra ilk yapmanız gereken nedir?",
        options: ["Hemen çıkış yapmak", "Teslim onayını / yüklenen dosyayı kontrol etmek", "Hocaya e-posta ile tekrar göndermek", "Dosyayı bilgisayardan silmek"],
        correct: 1,
        explanation: "Yükleme bazen yarım kalabilir. Teslim onayını ve dosyanın açıldığını kontrol etmek ödevin gerçekten teslim edildiğini garanti eder.",
      },
      {
        q: "Aşağıdaki dosya adlarından hangisi ödev teslimi için en uygundur?",
        options: ["odev.pdf", "son_son_GERCEKSON.pdf", "2512345_AyseKara_Odev1.pdf", "belge1.pdf"],
        correct: 2,
        explanation: "Öğrenci numarası, ad-soyad ve ödev adını içeren dosya adı hocanızın ödevi kolayca tanımasını sağlar.",
      },
      {
        q: "Tüm derslerinizin ödev teslim tarihlerini tek bir yerden görmek için LMS'nin hangi özelliğini kullanırsınız?",
        options: ["Forum", "Takvim", "Profil", "Mesajlar"],
        correct: 1,
        explanation: "LMS takvimi tüm derslerdeki teslim tarihlerini ve etkinlikleri tek ekranda gösterir.",
      },
    ],
  },
  {
    title: "Kurumsal E-posta Yazma Kuralları",
    description:
      "Hocalarınıza ve idari birimlere resmî, net ve saygılı e-posta yazmanın temel kurallarını öğrenin.",
    level: "beginner",
    video_url: "/videos/modul-3.mp4",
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
    title: "KVKK — Kişisel Verilerimi Koruyorum",
    description:
      "6698 sayılı Kişisel Verilerin Korunması Kanunu'nun temel kavramlarını ve öğrenci olarak haklarınızı öğrenin.",
    level: "beginner",
    video_url: "/videos/modul-4.mp4",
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
    title: "Dijital Güvenlik — Şifre ve Kimlik Avı",
    description:
      "Güçlü şifre oluşturma, iki adımlı doğrulama ve kimlik avı (phishing) e-postalarını tanıma yöntemleri.",
    level: "beginner",
    video_url: "/videos/modul-5.mp4",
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
    title: "Yapay Zekâya Nasıl Soru Sorulur (Prompt Yazma)",
    description:
      "Yapay zekâ araçlarından daha doğru ve faydalı yanıtlar almak için etkili prompt yazma tekniklerini öğrenin.",
    level: "beginner",
    video_url: "/videos/modul-6.mp4",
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

export function seedDatabase(db: Database.Database, { verbose = false } = {}) {
  const insertUser = db.prepare(
    "INSERT OR IGNORE INTO users (name, email, password_hash, role) VALUES (?, ?, ?, ?)"
  );
  const insertModule = db.prepare(
    "INSERT INTO modules (title, description, level, order_index, video_url, content_text) VALUES (?, ?, ?, ?, ?, ?)"
  );
  const insertQuestion = db.prepare(
    "INSERT INTO questions (module_id, question_text, options_json, correct_answer, explanation) VALUES (?, ?, ?, ?, ?)"
  );

  const tx = db.transaction(() => {
    for (const u of USERS) {
      insertUser.run(u.name, u.email, bcrypt.hashSync(u.password, 10), u.role);
    }
    const moduleCount = (db.prepare("SELECT COUNT(*) AS c FROM modules").get() as { c: number }).c;
    if (moduleCount === 0) {
      MODULES.forEach((m, i) => {
        const res = insertModule.run(m.title, m.description, m.level, i + 1, m.video_url, m.content_text);
        for (const q of m.questions) {
          insertQuestion.run(res.lastInsertRowid, q.q, JSON.stringify(q.options), q.correct, q.explanation);
        }
      });
    }
  });
  tx();
  if (verbose) {
    console.log(`✓ ${USERS.length} kullanıcı, ${MODULES.length} modül ve ${MODULES.length * 3} soru hazır.`);
  }
}
