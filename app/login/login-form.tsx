"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";
import { Loader2, LogIn } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, Input, Label } from "@/components/ui/misc";

export function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    const res = await signIn("credentials", { email, password, redirect: false });
    if (!res || res.error) {
      setLoading(false);
      setError("E-posta veya şifre hatalı. Lütfen tekrar deneyin. Hesabınız yoksa ders öğretim elemanına başvurun.");
      return;
    }
    // Rol bazlı yönlendirmeyi ana sayfa yapar (öğrenci → /dashboard, öğretmen → /teacher)
    window.location.href = "/";
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-2xl">Giriş Yap</CardTitle>
        <CardDescription>Kullanıcı adınız (e-posta) ve şifreniz ile giriş yapın.</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={onSubmit} className="space-y-4">
          <div className="space-y-1.5">
            <Label htmlFor="email">Kullanıcı adı / E-posta</Label>
            <Input
              id="email"
              type="text"
              autoComplete="username"
              inputMode="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="ornek@hendekmyo.edu.tr"
              required
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="password">Şifre</Label>
            <Input
              id="password"
              type="password"
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          {error && <Alert variant="error">{error}</Alert>}
          <Button type="submit" size="lg" className="w-full" disabled={loading}>
            {loading ? <Loader2 className="animate-spin" /> : <LogIn />}
            {loading ? "Giriş yapılıyor..." : "Giriş Yap"}
          </Button>
          <p className="text-center text-xs text-slate-500">
            Hesaplar ders öğretim elemanı tarafından oluşturulur. Giriş bilgileriniz yoksa öğretmeninize başvurun.
          </p>
        </form>
      </CardContent>
    </Card>
  );
}
