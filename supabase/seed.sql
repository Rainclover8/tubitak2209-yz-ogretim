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
  insert into public.modules (title, description, level, order_index, video_url, content_text) values ('BYS Nedir ve Nasıl Kullanılır', 'Öğrenci Bilgi Yönetim Sistemi (BYS) üzerinden ders kaydı, not ve devamsızlık takibi gibi temel işlemleri öğrenin.', 'beginner', 1, '/videos/modul-1.mp4', 'Bilgi Yönetim Sistemi (BYS), üniversitedeki akademik hayatınızın dijital merkezidir.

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

İpucu: Ders kaydı tarihleri akademik takvimde ilan edilir; son güne bırakmayın, sistem yoğunluğu yaşanabilir.') returning id into m_id;
  insert into public.questions (module_id, question_text, options_json, correct_answer, explanation) values (m_id, 'Aşağıdakilerden hangisi BYS üzerinden yapılabilecek bir işlem DEĞİLDİR?', '["Ders kaydı yapmak","Sınav notlarını görmek","Transkript almak","Ders videolarını izlemek ve ödev yüklemek"]'::jsonb, 3, 'Ders videoları ve ödev yükleme genellikle LMS (Öğrenme Yönetim Sistemi) üzerinden yapılır; BYS ise kayıt, not ve belge işlemleri içindir.');
  insert into public.questions (module_id, question_text, options_json, correct_answer, explanation) values (m_id, 'BYS''ye ilk kez giriş yaptığınızda yapmanız gereken en önemli güvenlik adımı nedir?', '["Profil fotoğrafı yüklemek","Geçici şifreyi değiştirmek","Tüm dersleri seçmek","Tarayıcıya şifreyi kaydetmek"]'::jsonb, 1, 'Geçici şifreler başkaları tarafından bilinebilir. İlk girişte güçlü ve size özel bir şifre belirlemelisiniz.');
  insert into public.questions (module_id, question_text, options_json, correct_answer, explanation) values (m_id, 'Okul kütüphanesindeki ortak bilgisayardan BYS''ye girdiniz. İşiniz bitince ne yapmalısınız?', '["Sekmeyi kapatmak yeterlidir","Bilgisayarı kapatmadan bırakmak","Sistemden ''Çıkış'' yapmak","Şifreyi tarayıcıya kaydetmek"]'::jsonb, 2, 'Sekmeyi kapatmak oturumu sonlandırmayabilir. Ortak bilgisayarlarda her zaman ''Çıkış'' butonunu kullanın.');
  insert into public.modules (title, description, level, order_index, video_url, content_text) values ('LMS Üzerinden Ders Takibi', 'Öğrenme Yönetim Sistemi (LMS) ile ders materyallerine ulaşma, ödev teslim etme ve duyuruları takip etme.', 'beginner', 2, '/videos/modul-2.mp4', 'Öğrenme Yönetim Sistemi (LMS), derslerinizin çevrim içi sınıfıdır. Moodle, Canvas veya ALMS gibi sistemler bu gruba girer.

LMS''de neler bulunur?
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
5. Takvim özelliğini kullanarak tüm teslim tarihlerini tek yerden görün.') returning id into m_id;
  insert into public.questions (module_id, question_text, options_json, correct_answer, explanation) values (m_id, 'LMS''ye ödev yükledikten sonra ilk yapmanız gereken nedir?', '["Hemen çıkış yapmak","Teslim onayını / yüklenen dosyayı kontrol etmek","Hocaya e-posta ile tekrar göndermek","Dosyayı bilgisayardan silmek"]'::jsonb, 1, 'Yükleme bazen yarım kalabilir. Teslim onayını ve dosyanın açıldığını kontrol etmek ödevin gerçekten teslim edildiğini garanti eder.');
  insert into public.questions (module_id, question_text, options_json, correct_answer, explanation) values (m_id, 'Aşağıdaki dosya adlarından hangisi ödev teslimi için en uygundur?', '["odev.pdf","son_son_GERCEKSON.pdf","2512345_AyseKara_Odev1.pdf","belge1.pdf"]'::jsonb, 2, 'Öğrenci numarası, ad-soyad ve ödev adını içeren dosya adı hocanızın ödevi kolayca tanımasını sağlar.');
  insert into public.questions (module_id, question_text, options_json, correct_answer, explanation) values (m_id, 'Tüm derslerinizin ödev teslim tarihlerini tek bir yerden görmek için LMS''nin hangi özelliğini kullanırsınız?', '["Forum","Takvim","Profil","Mesajlar"]'::jsonb, 1, 'LMS takvimi tüm derslerdeki teslim tarihlerini ve etkinlikleri tek ekranda gösterir.');
  insert into public.modules (title, description, level, order_index, video_url, content_text) values ('Kurumsal E-posta Yazma Kuralları', 'Hocalarınıza ve idari birimlere resmî, net ve saygılı e-posta yazmanın temel kurallarını öğrenin.', 'beginner', 3, '/videos/modul-3.mp4', 'Kurumsal e-posta, akademik iletişimin resmî yoludur. Doğru yazılmış bir e-posta hem hızlı yanıt almanızı sağlar hem de iyi bir izlenim bırakır.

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
• Gece yarısı acil yanıt beklemek') returning id into m_id;
  insert into public.questions (module_id, question_text, options_json, correct_answer, explanation) values (m_id, 'Hocanıza yazacağınız e-posta için en uygun konu satırı hangisidir?', '["(boş)","ACİL!!!","Merhaba hocam","BİL101 – 2. Ödev Teslim Süresi Hakkında"]'::jsonb, 3, 'Ders kodu ve konuyu içeren konu satırı, e-postanın ne hakkında olduğunu hemen anlatır.');
  insert into public.questions (module_id, question_text, options_json, correct_answer, explanation) values (m_id, 'Kurumsal e-postada kendinizi tanıtırken hangi bilgiler yer almalıdır?', '["Sadece adınız","Ad-soyad, bölüm, öğrenci numarası ve ilgili ders","Telefon numaranız ve adresiniz","Sosyal medya hesaplarınız"]'::jsonb, 1, 'Hocanız birçok öğrenciyle çalışır; ad-soyad, bölüm, numara ve ders bilgisi sizi hızlıca tanımasını sağlar.');
  insert into public.questions (module_id, question_text, options_json, correct_answer, explanation) values (m_id, 'E-postanın tamamını BÜYÜK HARFLE yazmak neden uygun değildir?', '["Daha fazla yer kaplar","Okuyucu tarafından bağırmak gibi algılanır","E-posta sistemi engeller","Türkçe karakterler bozulur"]'::jsonb, 1, 'Dijital iletişimde tamamı büyük harf, sesini yükseltmek/bağırmak olarak algılanır ve kaba bulunabilir.');
  insert into public.modules (title, description, level, order_index, video_url, content_text) values ('KVKK — Kişisel Verilerimi Koruyorum', '6698 sayılı Kişisel Verilerin Korunması Kanunu''nun temel kavramlarını ve öğrenci olarak haklarınızı öğrenin.', 'beginner', 4, '/videos/modul-4.mp4', 'KVKK (6698 sayılı Kişisel Verilerin Korunması Kanunu), kişisel verilerinizin nasıl işlenebileceğini düzenler.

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
4. "Aydınlatma metni" ve "açık rıza" metinlerini okumadan onaylamayın.') returning id into m_id;
  insert into public.questions (module_id, question_text, options_json, correct_answer, explanation) values (m_id, 'Aşağıdakilerden hangisi KVKK''ya göre ''özel nitelikli kişisel veri''dir?', '["E-posta adresi","Öğrenci numarası","Sağlık raporu bilgisi","Doğum yeri"]'::jsonb, 2, 'Sağlık bilgileri, biyometrik veriler, din ve siyasi görüş gibi veriler özel nitelikli kişisel veridir ve daha sıkı korunur.');
  insert into public.questions (module_id, question_text, options_json, correct_answer, explanation) values (m_id, 'Sınıf arkadaşınızın ders sırasında çekilmiş fotoğrafını izni olmadan sosyal medyada paylaşmak:', '["Sorun değildir, herkes paylaşıyor","KVKK açısından kişisel verinin izinsiz paylaşımıdır","Sadece hocanın izni yeterlidir","Yüzü bulanık değilse sorun yoktur"]'::jsonb, 1, 'Fotoğraf kişisel veridir. Kişinin rızası olmadan paylaşmak hem KVKK hem de etik açıdan sorunludur.');
  insert into public.questions (module_id, question_text, options_json, correct_answer, explanation) values (m_id, 'Bir yapay zekâ sohbet aracına ödev yardımı için yazı yapıştırırken hangisinden kaçınmalısınız?', '["Ders konusunu yazmaktan","Arkadaşlarınızın ad-soyad ve telefon bilgilerini yazmaktan","Türkçe yazmaktan","Soru sormaktan"]'::jsonb, 1, 'Başkalarının kişisel verilerini üçüncü taraf YZ araçlarına girmek, bu verilerin sizin kontrolünüz dışında işlenmesine yol açar.');
  insert into public.modules (title, description, level, order_index, video_url, content_text) values ('Dijital Güvenlik — Şifre ve Kimlik Avı', 'Güçlü şifre oluşturma, iki adımlı doğrulama ve kimlik avı (phishing) e-postalarını tanıma yöntemleri.', 'beginner', 5, '/videos/modul-5.mp4', 'Hesaplarınızın güvenliği büyük ölçüde sizin alışkanlıklarınıza bağlıdır.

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

Altın kural: Üniversite veya banka sizden asla e-posta ile şifre istemez.') returning id into m_id;
  insert into public.questions (module_id, question_text, options_json, correct_answer, explanation) values (m_id, 'Aşağıdaki şifrelerden hangisi en güçlüdür?', '["123456","ahmet2005","Hendek''te2Kahve&1Simit!","sifre"]'::jsonb, 2, 'Uzun, büyük-küçük harf, rakam ve sembol içeren ve kişisel bilgi barındırmayan şifre en güçlüsüdür.');
  insert into public.questions (module_id, question_text, options_json, correct_answer, explanation) values (m_id, '''bys-destek@gmaiI.com'' adresinden ''Hesabınız 24 saat içinde kapanacak, şifrenizi girin'' e-postası geldi. Ne yapmalısınız?', '["Bağlantıya tıklayıp şifreyi girmek","E-postayı yanıtlayıp şifreyi göndermek","Bağlantıya tıklamadan e-postayı bildirmek/silmek","Arkadaşlarınıza iletmek"]'::jsonb, 2, 'Aciliyet, şüpheli gönderen ve şifre talebi tipik kimlik avı belirtileridir. Tıklamayın, BT birimine bildirin.');
  insert into public.questions (module_id, question_text, options_json, correct_answer, explanation) values (m_id, 'İki adımlı doğrulama (2FA) ne işe yarar?', '["Şifreyi hatırlamanızı sağlar","Şifreniz çalınsa bile ek bir doğrulama ile hesabı korur","İnterneti hızlandırır","Virüsleri temizler"]'::jsonb, 1, '2FA, şifreye ek olarak sizin elinizdeki bir cihazdan kod ister; saldırgan yalnızca şifreyle giriş yapamaz.');
  insert into public.modules (title, description, level, order_index, video_url, content_text) values ('Yapay Zekâya Nasıl Soru Sorulur (Prompt Yazma)', 'Yapay zekâ araçlarından daha doğru ve faydalı yanıtlar almak için etkili prompt yazma tekniklerini öğrenin.', 'beginner', 6, '/videos/modul-6.mp4', 'Prompt, yapay zekâya verdiğiniz talimat veya sorudur. Ne kadar iyi tarif ederseniz o kadar iyi yanıt alırsınız.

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
• Yanıt beğenmezseniz promptu geliştirip tekrar sorun (iteratif yaklaşım).') returning id into m_id;
  insert into public.questions (module_id, question_text, options_json, correct_answer, explanation) values (m_id, 'Aşağıdakilerden hangisi iyi bir promptun bileşenlerinden biri DEĞİLDİR?', '["Rol","Bağlam","Format","Kişisel şifre bilgisi"]'::jsonb, 3, 'İyi bir prompt rol, bağlam, görev ve format içerir. Şifre gibi gizli bilgiler asla prompta yazılmamalıdır.');
  insert into public.questions (module_id, question_text, options_json, correct_answer, explanation) values (m_id, 'Hangi prompt daha iyi sonuç verir?', '["excel","excel formül","MYO öğrencisiyim. Excel''de bir sütundaki notların ortalamasını alan formülü, adım adım ve örnekle açıklar mısın?","bana excel öğret hemen"]'::jsonb, 2, 'Bağlam (MYO öğrencisi), net görev (ortalama formülü) ve format (adım adım, örnekle) içeren prompt en iyi sonucu verir.');
  insert into public.questions (module_id, question_text, options_json, correct_answer, explanation) values (m_id, 'Yapay zekânın verdiği bir bilginin doğruluğundan emin değilsiniz. Ne yapmalısınız?', '["Kesin doğrudur, kullanırım","Güvenilir bir kaynaktan doğrularım","Hiç kullanmam, YZ hep yanlıştır","Aynı soruyu sorup aynı cevabı alırsam doğrudur"]'::jsonb, 1, 'YZ modelleri ''halüsinasyon'' denen uydurma bilgiler üretebilir. Önemli bilgileri ders kitabı, resmî site gibi güvenilir kaynaklardan doğrulayın.');
end $$;
