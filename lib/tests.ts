// Ön test ve son test — paralel formlar (aynı konu dağılımı, farklı sorular).
// Konu dağılımı: BYS 2, LMS 2, E-posta 2, KVKK 3, Dijital Güvenlik 3, Yapay Zekâ 3 = 15 soru.
// Doğru cevaplar SADECE sunucu tarafında tutulur; istemciye gönderilmez.

export type TestQuestion = {
  id: string;
  topic: string;
  question: string;
  options: string[];
  correct: number;
};

export const PRETEST: TestQuestion[] = [
  { id: "pre1", topic: "BYS", question: "Üniversitede ders kaydı ve not görüntüleme işlemleri genellikle hangi sistemden yapılır?", options: ["LMS", "BYS (Bilgi Yönetim Sistemi)", "E-Devlet", "Sosyal medya"], correct: 1 },
  { id: "pre2", topic: "BYS", question: "Transkript (not dökümü belgesi) hangi sistemden alınır?", options: ["BYS", "Kurumsal e-posta", "Arama motoru", "Forum"], correct: 0 },
  { id: "pre3", topic: "LMS", question: "LMS (Öğrenme Yönetim Sistemi) en çok hangi amaçla kullanılır?", options: ["Maaş bordrosu görmek", "Ders materyallerine ulaşmak ve ödev teslim etmek", "Yemekhane menüsünü görmek", "Kimlik kartı başvurusu"], correct: 1 },
  { id: "pre4", topic: "LMS", question: "LMS'ye ödev yüklerken en doğru davranış hangisidir?", options: ["Son dakikada yüklemek", "Yükledikten sonra teslim onayını kontrol etmek", "Dosya adını 'yeni.pdf' koymak", "Hocaya ayrıca WhatsApp'tan atmak"], correct: 1 },
  { id: "pre5", topic: "E-posta", question: "Hocanıza yazdığınız e-postanın konu satırı nasıl olmalıdır?", options: ["Boş bırakılmalı", "Kısa ve açıklayıcı (ör. ders kodu + konu)", "Sadece 'Merhaba'", "Büyük harflerle 'ACİL'"], correct: 1 },
  { id: "pre6", topic: "E-posta", question: "Kurumsal e-postada en uygun kapanış hangisidir?", options: ["Bye", "Saygılarımla, Ad Soyad – Öğrenci No", "Görüşürüz kanka", "Kapanışa gerek yoktur"], correct: 1 },
  { id: "pre7", topic: "KVKK", question: "KVKK hangi kanunun kısaltmasıdır?", options: ["Kamu Veri Kayıt Kanunu", "Kişisel Verilerin Korunması Kanunu", "Kurumsal Veri Kontrol Kanunu", "Kimlik Verisi Kayıt Kanunu"], correct: 1 },
  { id: "pre8", topic: "KVKK", question: "Aşağıdakilerden hangisi kişisel veridir?", options: ["Hava durumu", "Bir kişinin telefon numarası", "Ders kitabının adı", "Okulun adresi"], correct: 1 },
  { id: "pre9", topic: "KVKK", question: "Aşağıdakilerden hangisi 'özel nitelikli' kişisel veridir?", options: ["Ad-soyad", "Parmak izi (biyometrik veri)", "E-posta adresi", "Öğrenci numarası"], correct: 1 },
  { id: "pre10", topic: "Dijital Güvenlik", question: "Aşağıdakilerden hangisi en güçlü şifredir?", options: ["123456", "ahmet1999", "qwerty", "Kahve!3Simit_Hendek24"], correct: 3 },
  { id: "pre11", topic: "Dijital Güvenlik", question: "Kimlik avı (phishing) e-postasının tipik belirtisi hangisidir?", options: ["Hocanızın bilinen adresinden gelmesi", "Acil şekilde şifre veya kart bilgisi istemesi", "Ders programını içermesi", "Kurumsal imza taşıması"], correct: 1 },
  { id: "pre12", topic: "Dijital Güvenlik", question: "İki adımlı doğrulama (2FA) ne sağlar?", options: ["Şifresiz giriş", "Şifreye ek bir doğrulama katmanı", "Daha hızlı internet", "Virüs temizliği"], correct: 1 },
  { id: "pre13", topic: "Yapay Zekâ", question: "Yapay zekâ sohbet araçlarına verilen talimat/soruya ne ad verilir?", options: ["Prompt", "Kod", "Virüs", "Çerez"], correct: 0 },
  { id: "pre14", topic: "Yapay Zekâ", question: "Yapay zekânın gerçek olmayan bilgileri kendinden emin şekilde üretmesine ne denir?", options: ["Optimizasyon", "Halüsinasyon", "Şifreleme", "Senkronizasyon"], correct: 1 },
  { id: "pre15", topic: "Yapay Zekâ", question: "Hangisi daha iyi bir prompttur?", options: ["tarih", "tarih ödevi yap", "MYO öğrencisiyim; Kurtuluş Savaşı'nın nedenlerini 5 maddede, sade bir dille özetler misin?", "bana her şeyi anlat"], correct: 2 },
];

export const POSTTEST: TestQuestion[] = [
  { id: "post1", topic: "BYS", question: "Devamsızlık durumunuzu öğrenmek için hangi sisteme bakarsınız?", options: ["BYS", "Arama motoru", "Sosyal medya", "Bulut depolama"], correct: 0 },
  { id: "post2", topic: "BYS", question: "BYS'ye ilk girişte size verilen geçici şifre ile ne yapmalısınız?", options: ["Arkadaşınızla paylaşmalısınız", "Hemen güçlü bir şifreyle değiştirmelisiniz", "Not defterine yazıp masada bırakmalısınız", "Aynen kullanmaya devam etmelisiniz"], correct: 1 },
  { id: "post3", topic: "LMS", question: "Derslerin ödev teslim tarihlerini tek ekranda görmek için LMS'nin hangi özelliği kullanılır?", options: ["Takvim", "Profil fotoğrafı", "Dil ayarı", "Çıkış butonu"], correct: 0 },
  { id: "post4", topic: "LMS", question: "Ödev dosyası için en uygun ad hangisidir?", options: ["odev_son_son.docx", "2512345_AliVeli_Odev2.pdf", "belge.pdf", "asdasd.pdf"], correct: 1 },
  { id: "post5", topic: "E-posta", question: "Hocanıza yazdığınız e-postada kendinizi nasıl tanıtmalısınız?", options: ["Tanıtmaya gerek yok", "Ad-soyad, bölüm, öğrenci no ve ders bilgisi ile", "Sadece takma adınızla", "Instagram hesabınızla"], correct: 1 },
  { id: "post6", topic: "E-posta", question: "E-postanın tamamını BÜYÜK HARFLE yazmak nasıl algılanır?", options: ["Daha saygılı", "Bağırmak gibi", "Daha profesyonel", "Hiçbir fark yoktur"], correct: 1 },
  { id: "post7", topic: "KVKK", question: "KVKK'ya göre kişisel verileriniz hakkında hangisini talep edebilirsiniz?", options: ["Başkasının verilerini görmeyi", "Yanlış verilerinizin düzeltilmesini", "Kurumun tüm veritabanını", "Hiçbir şey talep edilemez"], correct: 1 },
  { id: "post8", topic: "KVKK", question: "Arkadaşınızın fotoğrafını izinsiz sosyal medyada paylaşmak:", options: ["Tamamen serbesttir", "Kişisel verinin izinsiz paylaşımıdır", "Sadece hafta sonu sorundur", "Filtre kullanılırsa sorun yoktur"], correct: 1 },
  { id: "post9", topic: "KVKK", question: "Yapay zekâ aracına ödev için metin yazarken hangisini yazmamalısınız?", options: ["Ders konusunu", "Arkadaşlarınızın T.C. kimlik numaralarını", "Sorunuzu", "İstediğiniz format bilgisini"], correct: 1 },
  { id: "post10", topic: "Dijital Güvenlik", question: "Her hesap için farklı şifre kullanmanın temel faydası nedir?", options: ["Hatırlamak kolaylaşır", "Bir şifre çalınırsa diğer hesaplar güvende kalır", "İnternet hızlanır", "Hiçbir faydası yoktur"], correct: 1 },
  { id: "post11", topic: "Dijital Güvenlik", question: "'destek@hendekmyo-edu.com.xyz' adresinden şifre isteyen bir e-posta aldınız. Ne yaparsınız?", options: ["Şifremi yazıp gönderirim", "Bağlantıya tıklayıp giriş yaparım", "Tıklamadan BT birimine bildiririm", "Arkadaşlarıma iletirim"], correct: 2 },
  { id: "post12", topic: "Dijital Güvenlik", question: "Ortak bir bilgisayarda işiniz bittiğinde ne yapmalısınız?", options: ["Tarayıcıya şifreyi kaydetmek", "Oturumdan çıkış yapmak", "Bilgisayarı açık bırakmak", "Sadece sekmeyi küçültmek"], correct: 1 },
  { id: "post13", topic: "Yapay Zekâ", question: "İyi bir promptta hangisi bulunmalıdır?", options: ["Bağlam ve net bir amaç", "Kişisel şifreler", "Sadece tek kelime", "Rastgele harfler"], correct: 0 },
  { id: "post14", topic: "Yapay Zekâ", question: "YZ'nin verdiği önemli bir bilgiyi kullanmadan önce ne yapmalısınız?", options: ["Hiç kontrol etmeden kullanmak", "Güvenilir bir kaynaktan doğrulamak", "Aynı soruyu tekrar sormak", "Arkadaşıma sormak yeterli"], correct: 1 },
  { id: "post15", topic: "Yapay Zekâ", question: "Ödevi tamamen YZ'ye yazdırıp kendi eseriniz gibi teslim etmek:", options: ["Akademik etik ihlalidir", "Tamamen serbesttir", "Sadece İngilizce ise sorundur", "Hocalar fark etmez, sorun yoktur"], correct: 0 },
];

/** İstemciye gönderilecek güvenli sürüm (doğru cevaplar çıkarılır). */
export function publicQuestions(qs: TestQuestion[]) {
  return qs.map(({ id, topic, question, options }) => ({ id, topic, question, options }));
}

/** Cevapları puanlar; konu bazında doğru/yanlış dökümü döndürür. */
export function gradeTest(qs: TestQuestion[], answers: Record<string, number>) {
  let score = 0;
  const byTopic: Record<string, { correct: number; total: number }> = {};
  const detail = qs.map((q) => {
    const given = answers[q.id];
    const isCorrect = given === q.correct;
    if (isCorrect) score++;
    byTopic[q.topic] ??= { correct: 0, total: 0 };
    byTopic[q.topic].total++;
    if (isCorrect) byTopic[q.topic].correct++;
    return { id: q.id, topic: q.topic, given: typeof given === "number" ? given : null, correct: q.correct, isCorrect };
  });
  return { score, total: qs.length, byTopic, detail };
}
