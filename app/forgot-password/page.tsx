"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { useFormState } from "react-dom";
import { Send } from "lucide-react";
import { requestPasswordReset, type FormState } from "@/app/auth/actions";
import { AuthShell } from "@/components/auth-shell";
import { FormMessage, SubmitButton } from "@/components/form-bits";
import { Alert, Input, Label } from "@/components/ui/misc";

function LinkError() {
  const params = useSearchParams();
  if (params.get("hata") !== "baglanti") return null;
  return (
    <Alert variant="warning" className="mb-4">
      Şifre sıfırlama bağlantısı geçersiz veya süresi dolmuş. Bağlantıyı, isteği yaptığın tarayıcıda açmayı dene ya da
      aşağıdan yeni bir bağlantı iste.
    </Alert>
  );
}

export default function ForgotPasswordPage() {
  const [state, action] = useFormState<FormState, FormData>(requestPasswordReset, null);
  return (
    <AuthShell title="Şifremi Unuttum" description="E-posta adresini yaz; şifreni sıfırlaman için bir bağlantı gönderelim.">
      <Suspense>
        <LinkError />
      </Suspense>
      {state?.success ? (
        <FormMessage state={state} />
      ) : (
        <form action={action} className="space-y-4">
          <div className="space-y-1.5">
            <Label htmlFor="email">E-posta</Label>
            <Input id="email" name="email" type="email" autoComplete="email" required />
          </div>
          <FormMessage state={state} />
          <SubmitButton pendingText="Gönderiliyor...">
            <Send /> Sıfırlama bağlantısı gönder
          </SubmitButton>
        </form>
      )}
      <p className="mt-5 text-center text-sm">
        <Link href="/login" className="font-semibold text-primary hover:underline">
          Girişe dön
        </Link>
      </p>
    </AuthShell>
  );
}
