"use client";

import { useFormState } from "react-dom";
import { KeyRound } from "lucide-react";
import { updatePassword, type FormState } from "@/app/auth/actions";
import { AuthShell } from "@/components/auth-shell";
import { FormMessage, SubmitButton } from "@/components/form-bits";
import { Input, Label } from "@/components/ui/misc";

// E-postadaki sıfırlama bağlantısı /auth/confirm üzerinden oturum açıp buraya yönlendirir.
export default function ResetPasswordPage() {
  const [state, action] = useFormState<FormState, FormData>(updatePassword, null);
  return (
    <AuthShell title="Yeni Şifre Belirle" description="Hesabın için yeni bir şifre yaz.">
      <form action={action} className="space-y-4">
        <div className="space-y-1.5">
          <Label htmlFor="password">Yeni şifre</Label>
          <Input id="password" name="password" type="password" autoComplete="new-password" required minLength={8} />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="password_confirm">Yeni şifre (tekrar)</Label>
          <Input id="password_confirm" name="password_confirm" type="password" autoComplete="new-password" required minLength={8} />
        </div>
        <p className="-mt-2 text-xs text-slate-500">En az 8 karakter; en az bir harf ve bir rakam.</p>
        <FormMessage state={state} />
        <SubmitButton pendingText="Kaydediliyor...">
          <KeyRound /> Şifreyi Güncelle
        </SubmitButton>
      </form>
    </AuthShell>
  );
}
