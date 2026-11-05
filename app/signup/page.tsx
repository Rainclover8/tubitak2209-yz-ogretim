import Link from "next/link";
import { redirect } from "next/navigation";
import { AuthShell } from "@/components/auth-shell";
import { getSessionUser, homeFor } from "@/lib/auth";
import { SignupForm } from "./signup-form";

export const dynamic = "force-dynamic";

export default async function SignupPage() {
  const user = await getSessionUser();
  if (user) redirect(homeFor(user.role));

  return (
    <AuthShell title="Kayıt Ol" description="Okul e-posta adresinle hesap oluştur. Kayıttan sonra e-postana doğrulama bağlantısı gelecek.">
      <SignupForm />
      <p className="mt-5 text-center text-sm text-slate-600">
        Zaten hesabın var mı?{" "}
        <Link href="/login" className="font-semibold text-primary hover:underline">
          Giriş yap
        </Link>
      </p>
    </AuthShell>
  );
}
