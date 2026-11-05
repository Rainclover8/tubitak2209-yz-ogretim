import Link from "next/link";
import { redirect } from "next/navigation";
import { ShieldCheck } from "lucide-react";
import { AuthShell } from "@/components/auth-shell";
import { Alert } from "@/components/ui/misc";
import { getSessionUser, homeFor } from "@/lib/auth";
import { LoginForm } from "./login-form";

export const dynamic = "force-dynamic";

export default async function LoginPage({ searchParams }: { searchParams: { hata?: string; dogrulandi?: string } }) {
  const user = await getSessionUser();
  if (user) redirect(homeFor(user.role));

  return (
    <AuthShell
      title="Giriş Yap"
      description="Okul e-posta adresiniz ve şifrenizle giriş yapın."
      footer={
        <Link
          href="/kvkk"
          className="flex items-center gap-2 rounded-xl border border-primary-200 bg-white/80 p-4 text-sm font-semibold text-primary shadow-sm hover:bg-white"
        >
          <ShieldCheck className="h-5 w-5" aria-hidden /> KVKK Aydınlatma Metni
        </Link>
      }
    >
      {searchParams.dogrulandi && (
        <Alert variant="success" className="mb-4">
          E-posta adresin doğrulandı. Şimdi e-posta ve şifrenle giriş yapabilirsin.
        </Alert>
      )}
      {searchParams.hata === "baglanti" && (
        <Alert variant="error" className="mb-4">
          Bağlantının süresi dolmuş veya daha önce kullanılmış. Giriş yapmayı deneyin; e-postanız doğrulanmadıysa yeni
          doğrulama e-postası isteyebilirsiniz.
        </Alert>
      )}
      <LoginForm />
      <div className="mt-5 space-y-2 text-center text-sm">
        <p>
          <Link href="/forgot-password" className="font-semibold text-primary hover:underline">
            Şifremi unuttum
          </Link>
        </p>
        <p className="text-slate-600">
          Hesabın yok mu?{" "}
          <Link href="/signup" className="font-semibold text-primary hover:underline">
            Kayıt ol
          </Link>
        </p>
      </div>
    </AuthShell>
  );
}
