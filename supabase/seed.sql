-- OTOMATİK ÜRETİLDİ: scripts/content.ts → npm run db:generate-seed
-- schema.sql çalıştırıldıktan sonra Supabase SQL Editor'da çalıştırın.
-- Modüller zaten varsa hiçbir şey yapmaz (öğrenci ilerlemesi korunur).
do $$
declare m_id bigint;
begin
  if exists (select 1 from public.modules) then
    raise notice 'Modüller zaten yüklü, atlandı.';
    return;
  end if;
  insert into public.modules (slug, title, description, level, order_index, video_url, content_text, steps) values ('bys', 'SUBÜ Bilgi Yönetim Sistemi (BYS)', 'SUBÜ BYS''ye nasıl giriş yapılır, kullanıcı adın ve ilk şifren nedir, ders kaydı, not ve belge işlemleri nereden yapılır?', 'beginner', 1, '/videos/modul-1.mp4', 'Bilgi Yönetim Sistemi (BYS), Sakarya Uygulamalı Bilimler Üniversitesi''nde (SUBÜ) akademik hayatının dijital merkezidir. Adresi: bys.subu.edu.tr

BYS''de neler yaparsın?
• Dönem başında derse yazılma (ders kaydı) ve danışman onayını takip etme
• Ara sınav, final ve bütünleme notlarını görme
• Transkript ve öğrenci belgesi alma
• Kişisel ve iletişim bilgilerini güncelleme

Önemli: Uzaktan Eğitim Platformu (LMS) hesabın da BYS''den gelir. BYS''de ders kaydın ve danışman onayın tamamlandıktan sonra derslerin en geç 24 saat içinde LMS''ye aktarılır.

Dikkat:
• Yalnızca subu.edu.tr uzantılı resmî adreslerden giriş yap.
• İlk girişten sonra şifreni kendine özel, güçlü bir şifreyle değiştir.
• Ortak bilgisayarlarda işin bitince mutlaka "Çıkış" yap.', '[{"title":"Öğrenci numaranı öğren","text":"Öğrenci numaranı bilmiyorsan ogrencisorgula.bys.subu.edu.tr/OgrenciNumarasi/Index adresine T.C. kimlik numaranı yazarak öğrenebilirsin. Öğrenci numaran aynı zamanda kullanıcı adındır.","image":"/modules/bys/01-numara-sorgula.png"},{"title":"bys.subu.edu.tr adresine git","text":"Tarayıcının adres çubuğuna bys.subu.edu.tr yaz. Adresin subu.edu.tr ile bittiğinden emin ol.","image":"/modules/bys/02-giris-sayfasi.png"},{"title":"Kullanıcı adı ve şifreni gir","text":"Kullanıcı Adı: öğrenci numaran (noktasız). İlk girişte şifre: T.C. kimlik numaran. Kişisel e-posta adresinle veya T.C. kimlik numaranı kullanıcı adı olarak yazarak giriş yapılamaz.","image":"/modules/bys/03-kullanici-adi-sifre.png"},{"title":"Ana sayfayı tanı","text":"Giriş yaptıktan sonra menüden ders kaydı, not görüntüleme ve belge işlemlerine ulaşabilirsin.","image":"/modules/bys/04-ana-sayfa.png"},{"title":"Ders kaydı ve danışman onayı","text":"Ders kaydı tarihleri akademik takvimde ilan edilir. Derslerini seç, kaydet ve danışman onayını takip et. Son güne bırakma.","image":"/modules/bys/05-ders-kaydi.png"},{"title":"Notlarını ve belgelerini görüntüle","text":"Sınav notlarını, transkriptini ve öğrenci belgeni BYS''den görüntüleyebilir ve indirebilirsin.","image":"/modules/bys/06-notlar.png"}]'::jsonb) returning id into m_id;
  insert into public.questions (module_id, question_text, options_json, correct_answer, explanation) values (m_id, 'SUBÜ BYS''ye ilk kez giriş yaparken kullanıcı adı olarak ne yazılır?', '["Kişisel e-posta adresi","T.C. kimlik numarası","Öğrenci numarası (noktasız)","Ad ve soyad"]'::jsonb, 2, 'Kullanıcı adın öğrenci numarandır ve noktasız yazılır. Kişisel e-posta veya T.C. kimlik numarasıyla kullanıcı adı olarak giriş yapılamaz.');
  insert into public.questions (module_id, question_text, options_json, correct_answer, explanation) values (m_id, 'Öğrenci numaranı bilmiyorsan ne yaparsın?', '["Rastgele bir numara denerim","SUBÜ''nün öğrenci numarası sorgulama sayfasından T.C. kimlik numaramla öğrenirim","Sosyal medyadan sorarım","Giriş yapmaktan vazgeçerim"]'::jsonb, 1, 'ogrencisorgula.bys.subu.edu.tr adresindeki sorgulama sayfasına T.C. kimlik numaranı yazarak öğrenci numaranı öğrenebilirsin.');
  insert into public.questions (module_id, question_text, options_json, correct_answer, explanation) values (m_id, 'BYS''de ders kaydın onaylandı ama dersin LMS''de görünmüyor. En olası açıklama nedir?', '["Ders iptal edilmiştir","Bilgiler LMS''ye en geç 24 saat içinde aktarılır; biraz beklemek gerekir","LMS hesabını yeniden açmalısın","Başka bir öğrencinin hesabıyla girmelisin"]'::jsonb, 1, 'Derse yazılma ve danışman onayı tamamlandıktan sonra bilgiler en geç 24 saat içinde Uzaktan Eğitim Platformu''na (LMS) senkronize edilir.');
  insert into public.modules (slug, title, description, level, order_index, video_url, content_text, steps) values ('lms', 'SUBÜ Uzaktan Eğitim Platformu (LMS)', 'lms.subu.edu.tr''ye giriş, ders materyallerine ulaşma, ödev teslim etme ve duyuruları takip etme.', 'beginner', 2, '/videos/modul-2.mp4', 'Uzaktan Eğitim Platformu (LMS), derslerinin çevrim içi sınıfıdır. Adresi: lms.subu.edu.tr

LMS''de neler bulunur?
• Ders notları, sunumlar ve videolar
• Ödev teslim alanları (son teslim tarihli)
• Çevrim içi sınavlar
• Duyurular ve canlı ders bağlantıları

Giriş bilgilerin BYS''den gelir:
• Kullanıcı adı: öğrenci numaran (noktasız)
• İlk girişte şifre: T.C. kimlik numaran
• Ya da "e-Devlet ile Giriş Yap" düğmesini kullanabilirsin.
• Şifreni unutursan giriş sayfasındaki "Parolamı Unuttum" bağlantısını kullan.

Sorun yaşarsan: uzem@subu.edu.tr adresine öğrenci numaranı ve sorunu yazarak Uzaktan Eğitim Merkezi''ne (UZEM) ulaşabilirsin.

İyi bir LMS kullanıcısı olmak için:
1. Duyuruları haftada en az 2–3 kez kontrol et.
2. Ödevleri son dakikaya bırakma; yükleme sırasında sorun çıkabilir.
3. Yükledikten sonra teslim onayını kontrol et.', '[{"title":"lms.subu.edu.tr adresine git","text":"Tarayıcıya lms.subu.edu.tr yaz. Sakarya Uygulamalı Bilimler Üniversitesi Uzaktan Eğitim Platformu giriş sayfası açılır.","image":"/modules/lms/01-giris-sayfasi.png"},{"title":"Giriş yap","text":"Kullanıcı Adı: öğrenci numaran. Parola: BYS şifren (ilk girişte T.C. kimlik numaran). İstersen \"e-Devlet ile Giriş Yap\" düğmesini kullanabilirsin.","image":"/modules/lms/02-giris-bilgileri.png"},{"title":"Derslerini bul","text":"Ana sayfada bu dönem kayıtlı olduğun dersler listelenir. Bir derse tıklayarak içeriğine gir.","image":"/modules/lms/03-derslerim.png"},{"title":"Ders içeriği ve duyurular","text":"Ders sayfasında haftalık materyalleri, videoları ve öğretim elemanının duyurularını görürsün.","image":"/modules/lms/04-ders-sayfasi.png"},{"title":"Ödev yükle","text":"Ödev alanını aç, dosyanı seç ve yükle. Son teslim tarihine dikkat et.","image":"/modules/lms/05-odev-yukleme.png"},{"title":"Teslimi kontrol et","text":"Yükledikten sonra dosyanın listede göründüğünü ve teslim durumunun güncellendiğini kontrol et. Gerekirse dosyayı açıp doğru dosya olduğundan emin ol.","image":"/modules/lms/06-teslim-onayi.png"}]'::jsonb) returning id into m_id;
  insert into public.questions (module_id, question_text, options_json, correct_answer, explanation) values (m_id, 'SUBÜ LMS''ye ilk kez giriş yapan bir öğrenci şifre olarak ne kullanır?', '["Öğrenci numarasını","T.C. kimlik numarasını","Doğum tarihini","Kişisel e-posta şifresini"]'::jsonb, 1, 'İlk girişte kullanıcı adı öğrenci numarası, şifre T.C. kimlik numarasıdır. Alternatif olarak e-Devlet ile de giriş yapılabilir.');
  insert into public.questions (module_id, question_text, options_json, correct_answer, explanation) values (m_id, 'LMS''ye ödev yükledikten sonra ilk yapman gereken nedir?', '["Hemen çıkış yapmak","Teslim onayını / yüklenen dosyayı kontrol etmek","Dosyayı bilgisayardan silmek","Hocaya aynı dosyayı WhatsApp''tan atmak"]'::jsonb, 1, 'Yükleme bazen yarım kalabilir. Teslim durumunu ve dosyanın doğru olduğunu kontrol etmek ödevin gerçekten teslim edildiğini garanti eder.');
  insert into public.questions (module_id, question_text, options_json, correct_answer, explanation) values (m_id, 'LMS''ye giriş yapamıyorsun ve şifre sıfırlama da işe yaramadı. Kime başvurursun?', '["Sınıf arkadaşına şifresini sorarım","uzem@subu.edu.tr adresine öğrenci numaramla yazarım","Yeni bir hesap açarım","Hiçbir şey yapmam"]'::jsonb, 1, 'LMS ile ilgili destek için Uzaktan Eğitim Merkezi''ne (UZEM) uzem@subu.edu.tr adresinden ulaşabilirsin.');
  insert into public.modules (slug, title, description, level, order_index, video_url, content_text, steps) values ('odev-belgeleri', 'Ödev Belgeleri: Word, Excel ve PDF', 'Hocanın istediği formatta ödev hazırlama: Word, Excel ve PDF dosyaları, PDF''e çevirme, kâğıt ödevi tarama ve doğru gönderme.', 'beginner', 3, '/videos/modul-3.mp4', 'Hocalar ödevleri genellikle belirli bir formatta ister. Formatı yanlış göndermek, ödevin açılamamasına veya not kaybına yol açabilir.

Sık kullanılan belge formatları:
• .docx → Word belgesi (düzenlenebilir metin)
• .xlsx → Excel çalışma kitabı (tablo, formül, grafik)
• .pptx → PowerPoint sunusu
• .pdf → Her cihazda aynı görünen, düzenlenmeye kapalı belge

Hangi formatı göndermeliyim?
• Hoca hangi formatı istediyse onu gönder. İstenmediyse metin ödevlerinde PDF en güvenlisidir: sayfa düzeni, yazı tipi ve resimler bozulmaz.
• Excel ödevlerinde formüllerin görülmesi gerekiyorsa .xlsx gönder; PDF''te formüller görünmez.

Dosyanın uzantısını göremiyorsan:
• Windows: Dosya Gezgini → Görünüm → "Dosya adı uzantıları" kutusunu işaretle.
• Mac: Finder → Ayarlar → İleri Düzey → "Tüm dosya adı uzantılarını göster".

Güvenlik: İçinde kişisel bilgi olan belgeleri tanımadığın "çevrimiçi dönüştürücü" sitelere yükleme. Word, Excel ve Google Dokümanlar zaten PDF''e çevirebilir.', '[{"title":"Word belgesini PDF''e çevir (bilgisayar)","text":"Word''de Dosya → Farklı Kaydet → Kayıt türü: PDF (*.pdf) → Kaydet. Mac''te Dosya → Farklı Kaydet → Dosya Biçimi: PDF."},{"title":"Excel''i PDF''e çevir","text":"Excel''de önce Sayfa Düzeni''nden yönlendirmeyi (Dikey/Yatay) ayarla, sonra Dosya → Farklı Kaydet → PDF. Tablo sayfaya sığmıyorsa Ölçeklendirme: \"Sayfayı Tek Sayfaya Sığdır\"."},{"title":"Google Dokümanlar / E-Tablolar ile","text":"Dosya → İndir → PDF Belgesi (.pdf). Word formatında isteniyorsa: Dosya → İndir → Microsoft Word (.docx)."},{"title":"Telefonda PDF yapma","text":"Word/Excel mobil uygulamasında Paylaş veya Dışa Aktar → PDF seç. iPhone''da herhangi bir belgeyi açıp Paylaş → Yazdır → önizlemeyi iki parmakla büyüterek de PDF oluşturabilirsin."},{"title":"Kâğıt ödevi tara","text":"El yazısı ödevi fotoğraf yerine tarayarak PDF yap: Android''de Google Drive → + → Tara; iPhone''da Dosyalar veya Notlar uygulaması → Belgeleri Tara. Sayfaları sırayla tarayıp tek PDF olarak kaydet."},{"title":"Dosyayı doğru adlandır ve gönder","text":"Örnek ad: 2512345_AyseKara_BIL101_Odev1.pdf. LMS''deki ödev alanına yükle ve teslim onayını kontrol et. E-postayla göndermen istendiyse dosyayı ek olarak ekle, konu satırına ders kodunu ve ödev adını yaz."}]'::jsonb) returning id into m_id;
  insert into public.questions (module_id, question_text, options_json, correct_answer, explanation) values (m_id, 'Hoca format belirtmeden ''ödevi gönderin'' dedi; ödev biçimlendirilmiş bir metin. En güvenli seçenek hangisi?', '["Ekran görüntüsü olarak göndermek","PDF olarak göndermek","Metni e-postanın içine yapıştırmak","Fotoğrafını çekip göndermek"]'::jsonb, 1, 'PDF her cihazda aynı görünür; yazı tipi, sayfa düzeni ve resimler bozulmaz.');
  insert into public.questions (module_id, question_text, options_json, correct_answer, explanation) values (m_id, 'Excel ödevinde hocanın yazdığın formülleri görmesi gerekiyor. Hangi formatta göndermelisin?', '[".pdf",".xlsx",".jpg",".txt"]'::jsonb, 1, 'PDF''e çevrilince formüller kaybolur, yalnızca sonuçlar görünür. Formüllerin görünmesi için Excel dosyasını (.xlsx) gönder.');
  insert into public.questions (module_id, question_text, options_json, correct_answer, explanation) values (m_id, 'El yazısıyla hazırladığın 4 sayfalık ödevi göndermen gerekiyor. En uygun yöntem hangisi?', '["4 ayrı fotoğraf çekip WhatsApp''tan göndermek","Telefonun tarama özelliğiyle sayfaları tek bir PDF yapıp LMS''ye yüklemek","Sayfaları okula götürüp kapının altından atmak","Bir çevrimiçi siteye yükleyip bağlantısını göndermek"]'::jsonb, 1, 'Google Drive (Tara) veya iPhone Dosyalar/Notlar (Belgeleri Tara) ile sayfaları düzgün, okunaklı tek bir PDF hâline getirebilirsin.');
  insert into public.modules (slug, title, description, level, order_index, video_url, content_text, steps) values ('odev-medya', 'Ödev Medyası: Video ve Ses (MP4, MP3)', 'Video ve ses ödevleri: MP4/MP3 nedir, telefonda kayıt, MOV ve M4A dosyalarını dönüştürme, boyut küçültme ve büyük dosyaları gönderme.', 'beginner', 4, '/videos/modul-4.mp4', 'Bazı derslerde video sunumu, röportaj veya ses kaydı ödevi istenir. Hocalar genellikle MP4 (video) ve MP3 (ses) formatı ister, çünkü her cihazda açılırlar.

Formatları tanı:
• .mp4 → En yaygın video formatı
• .mov → iPhone''un video formatı (bazı bilgisayarlarda açılmayabilir)
• .mp3 → En yaygın ses formatı
• .m4a → iPhone Ses Kayıtları uygulamasının formatı
• .wav → Sıkıştırılmamış ses (çok büyük dosya)

Kayıt ipuçları:
• Videoyu telefonu yatay tutarak, sessiz ve aydınlık bir ortamda çek.
• 1080p çözünürlük ödevler için yeterlidir; 4K dosyayı gereksiz büyütür.
• iPhone''da Ayarlar → Kamera → Formatlar → "En Uyumlu" seçilirse videolar her yerde daha kolay açılır.

Dönüştürme ve küçültme için ücretsiz, güvenilir programlar:
• VLC Media Player (videolan.org): Video ve ses dönüştürme
• HandBrake (handbrake.fr): Videoyu MP4''e çevirme ve küçültme
• Audacity (audacityteam.org): Ses düzenleme ve MP3 olarak dışa aktarma

Güvenlik: İçinde senin veya arkadaşlarının yüzü ve sesi olan kayıtları tanımadığın çevrimiçi dönüştürücü sitelere yükleme; bunlar kişisel veridir (KVKK).', '[{"title":"MOV videoyu MP4''e çevir (HandBrake)","text":"HandBrake''i aç → videoyu sürükle → Ön Ayar (Preset): \"Fast 1080p30\" (daha küçük dosya için \"Fast 720p30\") → Biçim: MP4 → Başlat (Start Encode)."},{"title":"VLC ile dönüştür","text":"VLC''de Medya → Dönüştür/Kaydet → dosyayı ekle → Dönüştür → Profil: \"Video - H.264 + MP3 (MP4)\" veya ses için \"Audio - MP3\" → hedef dosya adını .mp4/.mp3 ile bitir → Başlat."},{"title":"Ses kaydını MP3 yap (Audacity)","text":"Audacity''de Dosya → Aç → kaydı seç → Dosya → Dışa Aktar → MP3 olarak dışa aktar. Konuşma kayıtları için 128 kbps yeterlidir."},{"title":"Dosya çok büyükse küçült","text":"LMS''nin veya e-postanın dosya sınırını aşıyorsa videoyu HandBrake ile 720p''ye düşür. 5 dakikalık 720p bir video genellikle birkaç on MB olur."},{"title":"Büyük dosyayı bağlantıyla gönder","text":"Hoca izin veriyorsa dosyayı Google Drive veya OneDrive''a yükle → Paylaş → \"Bağlantıya sahip olan herkes görüntüleyebilir\" → bağlantıyı kopyalayıp ödev alanına veya e-postaya yapıştır. Göndermeden önce bağlantıyı gizli pencerede açıp çalıştığını kontrol et."},{"title":"Göndermeden önce kontrol et","text":"Dosyayı baştan sona oynat: ses var mı, görüntü düz mü, süre doğru mu? Dosya adını düzenle: 2512345_AyseKara_ILT102_VideoOdev.mp4"}]'::jsonb) returning id into m_id;
  insert into public.questions (module_id, question_text, options_json, correct_answer, explanation) values (m_id, 'iPhone''la çektiğin .mov videoyu hoca MP4 olarak istiyor. Ne yaparsın?', '["Dosyanın adındaki .mov''u .mp4 olarak değiştiririm","HandBrake veya VLC ile MP4''e dönüştürürüm","Videoyu ekran kaydıyla tekrar çekerim","Hocaya MOV''un aynı şey olduğunu söylerim"]'::jsonb, 1, 'Uzantıyı elle değiştirmek dosyayı dönüştürmez. HandBrake veya VLC gibi bir programla gerçekten MP4''e çevirmelisin.');
  insert into public.questions (module_id, question_text, options_json, correct_answer, explanation) values (m_id, 'Video ödevin LMS''nin dosya boyutu sınırını aşıyor. En uygun çözüm hangisi?', '["Videoyu 3 parçaya bölüp 3 ayrı ödev olarak yüklemek","Videoyu HandBrake ile 720p''ye düşürüp küçültmek","Ödevi teslim etmemek","Videoyu WhatsApp''tan hocaya göndermek"]'::jsonb, 1, 'Çözünürlüğü 720p''ye düşürmek kaliteyi ödev için yeterli tutarken dosyayı çok küçültür. Hâlâ büyükse, hoca izin veriyorsa Drive/OneDrive bağlantısı paylaşılabilir.');
  insert into public.questions (module_id, question_text, options_json, correct_answer, explanation) values (m_id, 'Arkadaşlarınla çektiğin röportaj videosunu dönüştürmek için hangisi daha güvenlidir?', '["Arama motorunda çıkan ilk çevrimiçi dönüştürücü siteye yüklemek","Bilgisayarına kurduğun VLC veya HandBrake gibi güvenilir bir programı kullanmak","Videoyu sosyal medyaya yükleyip oradan indirmek","Bir yabancıdan dönüştürmesini istemek"]'::jsonb, 1, 'Videoda yüzler ve sesler var; bunlar kişisel veridir. Kendi bilgisayarında çalışan güvenilir programlar veriyi kimseye göndermez.');
  insert into public.modules (slug, title, description, level, order_index, video_url, content_text, steps) values ('eposta', 'Kurumsal E-posta Yazma Kuralları', 'Hocalarınıza ve idari birimlere resmî, net ve saygılı e-posta yazmanın temel kurallarını öğrenin.', 'beginner', 5, '/videos/modul-5.mp4', 'Kurumsal e-posta, akademik iletişimin resmî yoludur. Doğru yazılmış bir e-posta hem hızlı yanıt almanızı sağlar hem de iyi bir izlenim bırakır.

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
• Gece yarısı acil yanıt beklemek', '[]'::jsonb) returning id into m_id;
  insert into public.questions (module_id, question_text, options_json, correct_answer, explanation) values (m_id, 'Hocanıza yazacağınız e-posta için en uygun konu satırı hangisidir?', '["(boş)","ACİL!!!","Merhaba hocam","BİL101 – 2. Ödev Teslim Süresi Hakkında"]'::jsonb, 3, 'Ders kodu ve konuyu içeren konu satırı, e-postanın ne hakkında olduğunu hemen anlatır.');
  insert into public.questions (module_id, question_text, options_json, correct_answer, explanation) values (m_id, 'Kurumsal e-postada kendinizi tanıtırken hangi bilgiler yer almalıdır?', '["Sadece adınız","Ad-soyad, bölüm, öğrenci numarası ve ilgili ders","Telefon numaranız ve adresiniz","Sosyal medya hesaplarınız"]'::jsonb, 1, 'Hocanız birçok öğrenciyle çalışır; ad-soyad, bölüm, numara ve ders bilgisi sizi hızlıca tanımasını sağlar.');
  insert into public.questions (module_id, question_text, options_json, correct_answer, explanation) values (m_id, 'E-postanın tamamını BÜYÜK HARFLE yazmak neden uygun değildir?', '["Daha fazla yer kaplar","Okuyucu tarafından bağırmak gibi algılanır","E-posta sistemi engeller","Türkçe karakterler bozulur"]'::jsonb, 1, 'Dijital iletişimde tamamı büyük harf, sesini yükseltmek/bağırmak olarak algılanır ve kaba bulunabilir.');
  insert into public.modules (slug, title, description, level, order_index, video_url, content_text, steps) values ('kvkk', 'KVKK — Kişisel Verilerimi Koruyorum', '6698 sayılı Kişisel Verilerin Korunması Kanunu''nun temel kavramlarını ve öğrenci olarak haklarınızı öğrenin.', 'beginner', 6, '/videos/modul-6.mp4', 'KVKK (6698 sayılı Kişisel Verilerin Korunması Kanunu), kişisel verilerinizin nasıl işlenebileceğini düzenler.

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
4. "Aydınlatma metni" ve "açık rıza" metinlerini okumadan onaylamayın.', '[]'::jsonb) returning id into m_id;
  insert into public.questions (module_id, question_text, options_json, correct_answer, explanation) values (m_id, 'Aşağıdakilerden hangisi KVKK''ya göre ''özel nitelikli kişisel veri''dir?', '["E-posta adresi","Öğrenci numarası","Sağlık raporu bilgisi","Doğum yeri"]'::jsonb, 2, 'Sağlık bilgileri, biyometrik veriler, din ve siyasi görüş gibi veriler özel nitelikli kişisel veridir ve daha sıkı korunur.');
  insert into public.questions (module_id, question_text, options_json, correct_answer, explanation) values (m_id, 'Sınıf arkadaşınızın ders sırasında çekilmiş fotoğrafını izni olmadan sosyal medyada paylaşmak:', '["Sorun değildir, herkes paylaşıyor","KVKK açısından kişisel verinin izinsiz paylaşımıdır","Sadece hocanın izni yeterlidir","Yüzü bulanık değilse sorun yoktur"]'::jsonb, 1, 'Fotoğraf kişisel veridir. Kişinin rızası olmadan paylaşmak hem KVKK hem de etik açıdan sorunludur.');
  insert into public.questions (module_id, question_text, options_json, correct_answer, explanation) values (m_id, 'Bir yapay zekâ sohbet aracına ödev yardımı için yazı yapıştırırken hangisinden kaçınmalısınız?', '["Ders konusunu yazmaktan","Arkadaşlarınızın ad-soyad ve telefon bilgilerini yazmaktan","Türkçe yazmaktan","Soru sormaktan"]'::jsonb, 1, 'Başkalarının kişisel verilerini üçüncü taraf YZ araçlarına girmek, bu verilerin sizin kontrolünüz dışında işlenmesine yol açar.');
  insert into public.modules (slug, title, description, level, order_index, video_url, content_text, steps) values ('guvenlik', 'Dijital Güvenlik — Şifre ve Kimlik Avı', 'Güçlü şifre oluşturma, iki adımlı doğrulama ve kimlik avı (phishing) e-postalarını tanıma yöntemleri.', 'beginner', 7, '/videos/modul-7.mp4', 'Hesaplarınızın güvenliği büyük ölçüde sizin alışkanlıklarınıza bağlıdır.

Güçlü şifre nasıl olur?
• En az 12 karakter
• Büyük-küçük harf, rakam ve sembol karışımı
• Kişisel bilgi içermez (doğum tarihi, isim, "123456" gibi)
• Her hesap için farklı şifre — bir şifre çalınırsa diğerleri güvende kalır
• İpucu: Akılda kalıcı bir cümle kullanın → "Hendek''te2Kahve&1Simit!"

İki Adımlı Doğrulama (2FA):
Şifrenize ek olarak telefonunuza gelen kodu ister. Şifreniz çalınsa bile hesabınız korunur.

Kimlik avı (phishing) belirtileri:
1. Aciliyet: "Hesabınız 24 saat içinde kapatılacak!"
2. Garip gönderen adresi: bys-destek@gmaiI.com (dikkat: I harfi!)
3. Şifre veya kart bilgisi isteyen bağlantılar
4. Yazım hataları ve genel hitap: "Sayın kullanıcı"
5. Bağlantının üzerine gelince farklı bir adres görünmesi

Altın kural: Üniversite veya banka sizden asla e-posta ile şifre istemez.', '[]'::jsonb) returning id into m_id;
  insert into public.questions (module_id, question_text, options_json, correct_answer, explanation) values (m_id, 'Aşağıdaki şifrelerden hangisi en güçlüdür?', '["123456","ahmet2005","Hendek''te2Kahve&1Simit!","sifre"]'::jsonb, 2, 'Uzun, büyük-küçük harf, rakam ve sembol içeren ve kişisel bilgi barındırmayan şifre en güçlüsüdür.');
  insert into public.questions (module_id, question_text, options_json, correct_answer, explanation) values (m_id, '''bys-destek@gmaiI.com'' adresinden ''Hesabınız 24 saat içinde kapanacak, şifrenizi girin'' e-postası geldi. Ne yapmalısınız?', '["Bağlantıya tıklayıp şifreyi girmek","E-postayı yanıtlayıp şifreyi göndermek","Bağlantıya tıklamadan e-postayı bildirmek/silmek","Arkadaşlarınıza iletmek"]'::jsonb, 2, 'Aciliyet, şüpheli gönderen ve şifre talebi tipik kimlik avı belirtileridir. Tıklamayın, BT birimine bildirin.');
  insert into public.questions (module_id, question_text, options_json, correct_answer, explanation) values (m_id, 'İki adımlı doğrulama (2FA) ne işe yarar?', '["Şifreyi hatırlamanızı sağlar","Şifreniz çalınsa bile ek bir doğrulama ile hesabı korur","İnterneti hızlandırır","Virüsleri temizler"]'::jsonb, 1, '2FA, şifreye ek olarak sizin elinizdeki bir cihazdan kod ister; saldırgan yalnızca şifreyle giriş yapamaz.');
  insert into public.modules (slug, title, description, level, order_index, video_url, content_text, steps) values ('yapay-zeka', 'Yapay Zekâya Nasıl Soru Sorulur (Prompt Yazma)', 'Yapay zekâ araçlarından daha doğru ve faydalı yanıtlar almak için etkili prompt yazma tekniklerini öğrenin.', 'beginner', 8, '/videos/modul-8.mp4', 'Prompt, yapay zekâya verdiğiniz talimat veya sorudur. Ne kadar iyi tarif ederseniz o kadar iyi yanıt alırsınız.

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
• Ödevi YZ''ye yazdırıp kendi eseriniz gibi teslim etmek akademik etik ihlalidir; YZ''yi öğrenme yardımcısı olarak kullanın.
• Yanıt beğenmezseniz promptu geliştirip tekrar sorun (iteratif yaklaşım).', '[]'::jsonb) returning id into m_id;
  insert into public.questions (module_id, question_text, options_json, correct_answer, explanation) values (m_id, 'Aşağıdakilerden hangisi iyi bir promptun bileşenlerinden biri DEĞİLDİR?', '["Rol","Bağlam","Format","Kişisel şifre bilgisi"]'::jsonb, 3, 'İyi bir prompt rol, bağlam, görev ve format içerir. Şifre gibi gizli bilgiler asla prompta yazılmamalıdır.');
  insert into public.questions (module_id, question_text, options_json, correct_answer, explanation) values (m_id, 'Hangi prompt daha iyi sonuç verir?', '["excel","excel formül","MYO öğrencisiyim. Excel''de bir sütundaki notların ortalamasını alan formülü, adım adım ve örnekle açıklar mısın?","bana excel öğret hemen"]'::jsonb, 2, 'Bağlam (MYO öğrencisi), net görev (ortalama formülü) ve format (adım adım, örnekle) içeren prompt en iyi sonucu verir.');
  insert into public.questions (module_id, question_text, options_json, correct_answer, explanation) values (m_id, 'Yapay zekânın verdiği bir bilginin doğruluğundan emin değilsiniz. Ne yapmalısınız?', '["Kesin doğrudur, kullanırım","Güvenilir bir kaynaktan doğrularım","Hiç kullanmam, YZ hep yanlıştır","Aynı soruyu sorup aynı cevabı alırsam doğrudur"]'::jsonb, 1, 'YZ modelleri ''halüsinasyon'' denen uydurma bilgiler üretebilir. Önemli bilgileri ders kitabı, resmî site gibi güvenilir kaynaklardan doğrulayın.');
end $$;
