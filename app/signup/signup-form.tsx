"use client";

import { useFormState } from "react-dom";
import Link from "next/link";
import { MailCheck, UserPlus } from "lucide-react";
import { signUp, type FormState } from "@/app/auth/actions";
import { FormMessage, SubmitButton } from "@/components/form-bits";
import { Input, Label } from "@/components/ui/misc";
import { SchoolEmailInput } from "@/components/school-email-input";

export function SignupForm() {
  const [state, action] = useFormState<FormState, FormData>(signUp, null);

  if (state?.success) {
    return (
      <div className="space-y-4 text-center">
        <MailCheck className="mx-auto h-12 w-12 text-emerald-600" aria-hidden />
        <FormMessage state={state} />
        <p className="text-sm text-slate-600">
          Doğruladıktan sonra{" "}
          <Link href="/login" className="font-semibold text-primary hover:underline">
            giriş yapabilirsin
          </Link>
          .
        </p>
      </div>
    );
  }

  return (
    <form action={action} className="space-y-4">
      <div className="space-y-1.5">
        <Label htmlFor="full_name">Ad Soyad</Label>
        <Input id="full_name" name="full_name" autoComplete="name" required minLength={3} maxLength={80} />
      </div>
      <div className="space-y-1.5">
        <Label htmlFor="email">Okul e-posta adresi</Label>
        <SchoolEmailInput />
        <p className="text-xs text-slate-500">Sadece öğrenci numaranı yaz; doğrulama bağlantısı okul e-postana gelir.</p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label htmlFor="password">Şifre</Label>
          <Input id="password" name="password" type="password" autoComplete="new-password" required minLength={8} />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="password_confirm">Şifre (tekrar)</Label>
          <Input id="password_confirm" name="password_confirm" type="password" autoComplete="new-password" required minLength={8} />
        </div>
      </div>
      <p className="-mt-2 text-xs text-slate-500">En az 8 karakter; en az bir harf ve bir rakam.</p>

      <label className="flex items-start gap-3 rounded-lg border border-slate-200 bg-slate-50 p-3 text-sm">
        <input type="checkbox" name="kvkk_consent" required className="mt-0.5 h-4 w-4 shrink-0 accent-primary" />
        <span>
          <Link href="/kvkk" target="_blank" className="font-semibold text-primary underline">
            KVKK Aydınlatma Metni
          </Link>
          &apos;ni okudum. Verilerimin araştırma amacıyla işlenmesine ve metinde belirtilen hizmet sağlayıcılar aracılığıyla
          yurt dışına aktarılmasına <strong>açık rıza</strong> veriyorum.
        </span>
      </label>

      <FormMessage state={state} />
      <SubmitButton pendingText="Kayıt oluşturuluyor...">
        <UserPlus /> Kayıt Ol
      </SubmitButton>
    </form>
  );
}
