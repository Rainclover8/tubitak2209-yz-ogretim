import Link from "next/link";
import { GraduationCap } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

/** Giriş, kayıt ve şifre sayfaları için ortak düzen. */
export function AuthShell({
  title,
  description,
  children,
  footer,
}: {
  title: string;
  description?: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-primary-100">
      <div className="mx-auto grid min-h-screen max-w-5xl items-center gap-8 px-4 py-10 lg:grid-cols-2">
        <section className="text-center lg:text-left">
          <Link href="/login" className="mb-4 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-primary text-white shadow-lg">
            <GraduationCap className="h-8 w-8" aria-hidden />
          </Link>
          <h1 className="text-3xl font-extrabold text-primary sm:text-4xl">YZ Destekli Uyarlanabilir Öğretim Sistemi</h1>
          <p className="mt-3 text-lg text-slate-600">
            Hendek Meslek Yüksekokulu — dijital ve yapay zekâ okuryazarlığını adım adım, kendi hızında geliştir.
          </p>
        </section>
        <section className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-2xl">{title}</CardTitle>
              {description && <CardDescription>{description}</CardDescription>}
            </CardHeader>
            <CardContent>{children}</CardContent>
          </Card>
          {footer}
        </section>
      </div>
    </div>
  );
}
