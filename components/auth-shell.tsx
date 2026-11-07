import Link from "next/link";
import { SiteFooter, SubuLogo } from "@/components/brand";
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
    <div className="flex min-h-screen flex-col bg-gradient-to-br from-primary-50 via-white to-primary-100">
      <div className="mx-auto grid w-full max-w-5xl flex-1 items-center gap-8 px-4 py-10 lg:grid-cols-2">
        <section className="animate-fade-up text-center lg:text-left">
          <Link href="/login" className="mb-5 inline-flex h-24 w-24 animate-float items-center justify-center rounded-3xl bg-white p-3 shadow-lg ring-1 ring-primary-100">
            <SubuLogo full className="h-full w-full" />
          </Link>
          <h1 className="text-3xl font-extrabold text-primary sm:text-4xl">YZ Destekli Uyarlanabilir Öğretim Sistemi</h1>
          <p className="mt-3 text-lg text-slate-600">
            Hendek Meslek Yüksekokulu — dijital ve yapay zekâ okuryazarlığını adım adım, kendi hızında geliştir.
          </p>
        </section>
        <section className="animate-fade-up space-y-4 [animation-delay:120ms]">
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
      <SiteFooter className="bg-transparent" />
    </div>
  );
}
