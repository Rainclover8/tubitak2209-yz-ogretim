"use client";

import { useFormState } from "react-dom";
import { LogIn, MailCheck } from "lucide-react";
import { signIn, resendConfirmation, type FormState } from "@/app/auth/actions";
import { FormMessage, SubmitButton } from "@/components/form-bits";
import { Input, Label } from "@/components/ui/misc";
import { SchoolEmailInput } from "@/components/school-email-input";

export function LoginForm() {
  const [state, action] = useFormState<FormState, FormData>(signIn, null);
  const [resendState, resendAction] = useFormState<FormState, FormData>(resendConfirmation, null);

  return (
    <div className="space-y-4">
      <form action={action} className="space-y-4">
        <div className="space-y-1.5">
          <Label htmlFor="email">Okul e-postası</Label>
          <SchoolEmailInput defaultValue={state?.email} />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="password">Şifre</Label>
          <Input id="password" name="password" type="password" autoComplete="current-password" required />
        </div>
        <FormMessage state={state} />
        <SubmitButton pendingText="Giriş yapılıyor...">
          <LogIn /> Giriş Yap
        </SubmitButton>
      </form>

      <p className="text-center text-xs text-slate-500">
        Öğretmenler de bu sayfadan giriş yapar; hesabınız öğretmen olarak tanımlıysa öğretmen paneli açılır.
      </p>

      {state?.needsConfirmation && state.email && (
        <form action={resendAction} className="space-y-2 rounded-lg border border-amber-200 bg-amber-50 p-3">
          <input type="hidden" name="email" value={state.email} />
          <p className="text-sm text-amber-900">Doğrulama e-postası gelmedi mi?</p>
          <SubmitButton variant="outline" size="sm" pendingText="Gönderiliyor...">
            <MailCheck /> Doğrulama e-postasını yeniden gönder
          </SubmitButton>
          <FormMessage state={resendState} />
        </form>
      )}
    </div>
  );
}
