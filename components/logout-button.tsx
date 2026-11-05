import { LogOut } from "lucide-react";
import { signOut } from "@/app/auth/actions";

/** Sunucu action'ı ile çıkış — JavaScript yüklenmese bile çalışır. */
export function LogoutButton() {
  return (
    <form action={signOut}>
      <button
        type="submit"
        className="flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-sm font-semibold text-primary-100 hover:bg-white/10 hover:text-white"
      >
        <LogOut className="h-4 w-4" aria-hidden />
        <span className="hidden sm:inline">Çıkış</span>
      </button>
    </form>
  );
}
