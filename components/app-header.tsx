import Link from "next/link";
import { UserRound } from "lucide-react";
import type { SessionUser } from "@/lib/auth";
import { LogoutButton } from "./logout-button";
import { SiteFooter, SubuLogo } from "./brand";

export function AppHeader({ user }: { user: SessionUser }) {
  const home = user.role === "student" ? "/dashboard" : "/teacher";
  return (
    <header className="sticky top-0 z-30 border-b border-primary-900/20 bg-primary text-white shadow">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4">
        <Link href={home} className="group flex min-w-0 items-center gap-2.5">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white p-1 shadow-sm transition-transform group-hover:scale-105">
            <SubuLogo className="h-full w-full" />
          </span>
          <span className="min-w-0 leading-tight">
            <span className="block truncate text-sm font-extrabold sm:text-base">Hendek MYO</span>
            <span className="hidden text-xs text-primary-100 sm:block">YZ Destekli Uyarlanabilir Öğretim</span>
          </span>
        </Link>

        <nav className="flex items-center gap-1 sm:gap-3">
          {user.role === "admin" && (
            <Link
              href="/dashboard"
              className="hidden rounded-md px-3 py-1.5 text-sm font-semibold text-primary-100 hover:bg-white/10 hover:text-white md:block"
            >
              Öğrenci görünümü
            </Link>
          )}
          {user.role !== "teacher" && (
            <Link
              href="/prompt-exercise"
              className="hidden rounded-md px-3 py-1.5 text-sm font-semibold text-primary-100 hover:bg-white/10 hover:text-white md:block"
            >
              Prompt Alıştırması
            </Link>
          )}
          <span className="flex items-center gap-1.5 text-sm">
            <UserRound className="h-4 w-4 text-primary-200" aria-hidden />
            <span className="max-w-[9rem] truncate font-semibold sm:max-w-none">{user.name}</span>
          </span>
          <LogoutButton />
        </nav>
      </div>
    </header>
  );
}

export function PageShell({ user, children }: { user: SessionUser; children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col bg-slate-50">
      <AppHeader user={user} />
      <main className="mx-auto w-full max-w-6xl flex-1 animate-fade-up px-4 py-6 sm:py-8">{children}</main>
      <SiteFooter />
    </div>
  );
}
