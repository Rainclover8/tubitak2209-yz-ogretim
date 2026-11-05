/**
 * KVKK Aydınlatma Metni. Kurumunuzun veri sorumlusu bilgilerine ve etik kurul
 * onayınıza göre gözden geçirin (köşeli parantezli alanları doldurun).
 */
export function KvkkText() {
  return (
    <div className="space-y-3 leading-relaxed">
      <p>
        <strong>Veri sorumlusu:</strong> Bu araştırma, Hendek Meslek Yüksekokulu bünyesinde TÜBİTAK 2209-A kapsamında
        yürütülmektedir. İletişim: ders öğretim elemanı.
      </p>
      <p>
        <strong>İşlenen veriler:</strong> Ad-soyad, okul e-posta adresi, ön test ve son test cevapları, modül ilerleme
        bilgileri, yazdığınız prompt (yapay zekâ istemi) metinleri ve bunların yapay zekâ değerlendirmeleri.
      </p>
      <p>
        <strong>Amaç ve hukuki sebep:</strong> Veriler yalnızca eğitim faaliyetinin yürütülmesi ve bilimsel araştırma
        amacıyla, açık rızanıza dayanarak işlenir. Araştırma sonuçları <strong>anonimleştirilerek</strong> raporlanır.
      </p>
      <p>
        <strong>Saklama yeri ve yurt dışına aktarım:</strong> Veriler, Avrupa Birliği (Almanya/Frankfurt) bölgesindeki
        Supabase veritabanında saklanır; uygulama Vercel altyapısında barındırılır. Prompt değerlendirmesi ve modül geri
        bildirimleri için yazdığınız metinler bir yapay zekâ hizmet sağlayıcısına gönderilir. Bu hizmet sağlayıcıların
        sunucuları yurt dışında bulunduğundan, verileriniz KVKK madde 9 kapsamında <strong>yurt dışına aktarılır</strong>.
        Bu aktarım için açık rızanız alınmaktadır. Sistemde reklam, analitik veya izleme aracı kullanılmaz.
      </p>
      <p>
        <strong>Saklama süresi:</strong> Veriler araştırma süresince saklanır ve araştırma tamamlandığında silinir.
      </p>
      <p>
        <strong>Haklarınız (KVKK md. 11):</strong> Verilerinizin işlenip işlenmediğini öğrenme, bilgi talep etme,
        düzeltilmesini veya silinmesini isteme ve açık rızanızı geri alma haklarına sahipsiniz. Katılım gönüllüdür;
        katılmamak veya ayrılmak ders notunuzu etkilemez. Başvuru için ders öğretim elemanına yazabilirsiniz.
      </p>
      <p>
        <strong>Önemli:</strong> Prompt alıştırmalarında kendinize veya başkasına ait kişisel bilgi (T.C. kimlik no,
        telefon, adres, sağlık bilgisi vb.) yazmayın.
      </p>
    </div>
  );
}
