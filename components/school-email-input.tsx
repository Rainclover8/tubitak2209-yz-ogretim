"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

export const SCHOOL_DOMAIN = "subu.edu.tr";

/**
 * Okul e-postası alanı: öğrenci yalnızca numarasını yazar, "@subu.edu.tr" sabit olarak gösterilir.
 * Forma tam adres "email" adıyla gizli alanda gider. Kullanıcı "@" içeren tam bir adres yazarsa
 * (ör. farklı uzantılı öğretmen hesabı) olduğu gibi kullanılır.
 */
export function SchoolEmailInput({ id = "email", defaultValue }: { id?: string; defaultValue?: string }) {
  const initial = defaultValue?.toLowerCase().endsWith("@" + SCHOOL_DOMAIN) ? defaultValue.split("@")[0] : defaultValue ?? "";
  const [value, setValue] = useState(initial);
  const full = value.includes("@");
  const email = !value ? "" : full ? value.trim() : `${value.trim()}@${SCHOOL_DOMAIN}`;

  return (
    <>
      <div
        className={cn(
          "flex h-10 w-full overflow-hidden rounded-lg border border-slate-300 bg-white text-sm transition",
          "focus-within:border-primary focus-within:ring-2 focus-within:ring-primary-200"
        )}
      >
        <input
          id={id}
          type="text"
          inputMode={full ? "email" : "text"}
          autoComplete="username"
          autoCapitalize="none"
          spellCheck={false}
          placeholder="öğrenci numaran"
          value={value}
          onChange={(e) => setValue(e.target.value.replace(/\s/g, ""))}
          required
          className="min-w-0 flex-1 bg-transparent px-3 outline-none placeholder:text-slate-400"
        />
        {!full && (
          <span className="flex select-none items-center border-l border-slate-200 bg-slate-50 px-3 font-semibold text-slate-600">
            @{SCHOOL_DOMAIN}
          </span>
        )}
      </div>
      <input type="hidden" name="email" value={email} />
    </>
  );
}
