"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { siteUrl } from "@/lib/env";
import { createSupabaseServer } from "@/lib/supabase/server";
import { db } from "@/lib/supabase/admin";
import { homeFor } from "@/lib/auth";
import type { Role } from "@/lib/types";

export type FormState = { error?: string; success?: string; email?: string; needsConfirmation?: boolean } | null;

const MIN_PASSWORD = 8;
const str = (f: FormData, k: string) => String(f.get(k) ?? "").trim();
const origin = () => siteUrl(headers().get("origin"));

/** Supabase İngilizce hata mesajlarını Türkçe, kullanıcı dostu mesajlara çevirir. */
function translate(message: string): string {
  const m = message.toLowerCase();
  if (m.includes("invalid login credentials")) return "E-posta veya şifre hatalı.";
  if (m.includes("email not confirmed")) return "E-posta adresiniz henüz doğrulanmadı. Gelen kutunuzdaki bağlantıya tıklayın.";
  if (m.includes("rate limit") || m.includes("too many")) return "Çok fazla deneme yapıldı. Lütfen birkaç dakika sonra tekrar deneyin.";
  if (m.includes("email_domain_not_allowed")) return "Yalnızca okul e-posta adresiyle kayıt olabilirsiniz.";
  if (m.includes("kvkk_consent_required")) return "Kayıt için KVKK aydınlatma metnini onaylamanız gerekir.";
  if (m.includes("password") && (m.includes("weak") || m.includes("at least") || m.includes("characters")))
    return `Şifre çok zayıf. En az ${MIN_PASSWORD} karakter; harf ve rakam içermeli.`;
  if (m.includes("same password") || m.includes("different from the old"))
    return "Yeni şifre eskisiyle aynı olamaz.";
  if (m.includes("expired") || m.includes("invalid") || m.includes("otp"))
    return "Bağlantının süresi dolmuş veya geçersiz. Lütfen yeni bir bağlantı isteyin.";
  if (m.includes("database error")) return "Kayıt oluşturulamadı. Okul e-posta adresinizi kullandığınızdan ve KVKK onayını verdiğinizden emin olun.";
  return "Bir hata oluştu. Lütfen tekrar deneyin.";
}

async function isAllowedEmail(email: string) {
  const domain = email.split("@")[1]?.toLowerCase() ?? "";
  const { data } = await db().from("allowed_email_domains").select("domain");
  return (data ?? []).some(({ domain: d }: { domain: string }) => domain === d || domain.endsWith("." + d));
}

async function allowedDomainsText() {
  const { data } = await db().from("allowed_email_domains").select("domain");
  return (data ?? []).map(({ domain }: { domain: string }) => "@" + domain).join(", ");
}

function validatePassword(pw: string) {
  if (pw.length < MIN_PASSWORD) return `Şifre en az ${MIN_PASSWORD} karakter olmalı.`;
  if (!/[a-zA-ZçğıöşüÇĞİÖŞÜ]/.test(pw) || !/\d/.test(pw)) return "Şifre en az bir harf ve bir rakam içermeli.";
  return null;
}

// ---------------------------------------------------------------------------
// Kayıt
// ---------------------------------------------------------------------------
export async function signUp(_prev: FormState, form: FormData): Promise<FormState> {
  const fullName = str(form, "full_name");
  const email = str(form, "email").toLowerCase();
  const password = String(form.get("password") ?? "");
  const password2 = String(form.get("password_confirm") ?? "");
  const consent = form.get("kvkk_consent") === "on";

  if (fullName.length < 3) return { error: "Lütfen adınızı ve soyadınızı yazın." };
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return { error: "Geçerli bir e-posta adresi yazın." };
  if (!(await isAllowedEmail(email)))
    return { error: `Yalnızca okul e-posta adresiyle kayıt olabilirsiniz (${await allowedDomainsText()}).` };
  const pwError = validatePassword(password);
  if (pwError) return { error: pwError };
  if (password !== password2) return { error: "Şifreler birbiriyle eşleşmiyor." };
  if (!consent) return { error: "Kayıt için KVKK aydınlatma metnini okuyup onaylamanız gerekir." };

  const supabase = createSupabaseServer();
  const { error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      emailRedirectTo: `${origin()}/auth/confirm?next=/dashboard`,
      data: { full_name: fullName, kvkk_consent: true },
    },
  });
  if (error) return { error: translate(error.message) };

  // Güvenlik: e-posta zaten kayıtlı olsa bile aynı mesaj gösterilir (hesap varlığı sızdırılmaz).
  return {
    success: `Doğrulama e-postası ${email} adresine gönderildi. Gelen kutunuzu (ve gereksiz/spam klasörünü) kontrol edip bağlantıya tıklayın.`,
    email,
  };
}

// ---------------------------------------------------------------------------
// Giriş / çıkış
// ---------------------------------------------------------------------------
export async function signIn(_prev: FormState, form: FormData): Promise<FormState> {
  const email = str(form, "email").toLowerCase();
  const password = String(form.get("password") ?? "");
  if (!email || !password) return { error: "E-posta ve şifrenizi yazın." };

  const supabase = createSupabaseServer();
  const { data, error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) {
    const unconfirmed = error.message.toLowerCase().includes("email not confirmed");
    return { error: translate(error.message), email, needsConfirmation: unconfirmed };
  }

  const { data: profile } = await db().from("profiles").select("role").eq("id", data.user.id).maybeSingle<{ role: Role }>();
  redirect(homeFor(profile?.role ?? "student"));
}

export async function signOut() {
  const supabase = createSupabaseServer();
  await supabase.auth.signOut();
  redirect("/login");
}

export async function resendConfirmation(_prev: FormState, form: FormData): Promise<FormState> {
  const email = str(form, "email").toLowerCase();
  if (!email) return { error: "E-posta adresi eksik." };
  const supabase = createSupabaseServer();
  const { error } = await supabase.auth.resend({
    type: "signup",
    email,
    options: { emailRedirectTo: `${origin()}/auth/confirm?next=/dashboard` },
  });
  if (error) return { error: translate(error.message), email, needsConfirmation: true };
  return { success: "Doğrulama e-postası yeniden gönderildi.", email };
}

// ---------------------------------------------------------------------------
// Şifre sıfırlama
// ---------------------------------------------------------------------------
export async function requestPasswordReset(_prev: FormState, form: FormData): Promise<FormState> {
  const email = str(form, "email").toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return { error: "Geçerli bir e-posta adresi yazın." };
  const supabase = createSupabaseServer();
  const { error } = await supabase.auth.resetPasswordForEmail(email, {
    redirectTo: `${origin()}/auth/confirm?next=/reset-password`,
  });
  if (error && !error.message.toLowerCase().includes("not found")) return { error: translate(error.message) };
  // Hesap var mı yok mu belli edilmez.
  return { success: "Bu adresle kayıtlı bir hesap varsa şifre sıfırlama bağlantısı gönderildi. Gelen kutunuzu kontrol edin." };
}

export async function updatePassword(_prev: FormState, form: FormData): Promise<FormState> {
  const password = String(form.get("password") ?? "");
  const password2 = String(form.get("password_confirm") ?? "");
  const pwError = validatePassword(password);
  if (pwError) return { error: pwError };
  if (password !== password2) return { error: "Şifreler birbiriyle eşleşmiyor." };

  const supabase = createSupabaseServer();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return { error: "Oturumunuzun süresi dolmuş. Lütfen yeni bir şifre sıfırlama bağlantısı isteyin." };

  const { error } = await supabase.auth.updateUser({ password });
  if (error) return { error: translate(error.message) };

  const { data: profile } = await db().from("profiles").select("role").eq("id", user.id).maybeSingle<{ role: Role }>();
  redirect(`${homeFor(profile?.role ?? "student")}?sifre=guncellendi`);
}
