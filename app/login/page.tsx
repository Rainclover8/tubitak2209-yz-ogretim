import { redirect } from "next/navigation";
import { GraduationCap, ShieldCheck } from "lucide-react";
import { getSessionUser } from "@/lib/auth";
import { LoginForm } from "./login-form";

export default async function LoginPage() {
  const user = await getSessionUser();
  if (user) redirect(user.role === "teacher" ? "/teacher" : "/dashboard");

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-primary-100">
      <div className="mx-auto grid min-h-screen max-w-5xl items-center gap-8 px-4 py-10 lg:grid-cols-2">
        <section className="text-center lg:text-left">
          <span className="mb-4 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-primary text-white shadow-lg">
            <GraduationCap className="h-8 w-8" aria-hidden />
          </span>
          <h1 className="text-3xl font-extrabold text-primary sm:text-4xl">YZ Destekli Uyarlanabilir Öğretim Sistemi</h1>
          <p className="mt-3 text-lg text-slate-600">
            Hendek Meslek Yüksekokulu — dijital ve yapay zekâ okuryazarlığını adım adım, kendi hızında geliştir.
          </p>
        </section>

        <section className="space-y-4">
          <LoginForm />

          <details className="group rounded-xl border border-primary-200 bg-white/80 p-4 text-sm text-slate-600 shadow-sm">
            <summary className="flex cursor-pointer list-none items-center gap-2 font-semibold text-primary">
              <ShieldCheck className="h-5 w-5" aria-hidden />
              KVKK Aydınlatma Metni
              <span className="ml-auto text-xs text-slate-400 group-open:hidden">Okumak için tıklayın</span>
            </summary>
            <div className="mt-3 space-y-2 leading-relaxed">
              <p>
                6698 sayılı Kişisel Verilerin Korunması Kanunu (KVKK) kapsamında; bu sistemde ad-soyad, e-posta adresi, test
                cevapları, modül ilerleme bilgileri ve prompt alıştırması metinleriniz <strong>yalnızca eğitim ve bilimsel
                araştırma amacıyla</strong> işlenmektedir.
              </p>
              <p>
                Tüm veriler bu bilgisayardaki yerel veritabanında saklanır. Yapay zekâ analizleri de bu bilgisayarda
                çalışan yerel bir model (Ollama) ile yapılır; verileriniz <strong>hiçbir üçüncü taraf hizmete, buluta veya
                yurt dışına aktarılmaz</strong>. Sistemde reklam, analitik veya takip aracı bulunmaz.
              </p>
              <p>
                Araştırma raporlarında sonuçlar anonimleştirilerek kullanılır. KVKK madde 11 kapsamındaki haklarınızı
                (bilgi talep etme, düzeltme, silme) kullanmak için ders öğretim elemanına başvurabilirsiniz.
              </p>
              <p className="text-xs text-slate-500">Giriş yaparak bu metni okuduğunuzu kabul etmiş olursunuz.</p>
            </div>
          </details>
        </section>
      </div>
    </div>
  );
}
