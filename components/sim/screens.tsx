"use client";
/* eslint-disable react/no-unescaped-entities -- Türkçe metinlerde kesme işareti ve tırnak doğal */

import { useState, type ReactNode } from "react";
import { CheckCircle2, Info, Lock, ShieldAlert, User } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Simülasyon ekranları: gerçek sistemin benzeri, tamamen tarayıcı içinde çalışır.
 * Yazılan hiçbir şey hiçbir yere gönderilmez; örnek veriler kurgudur.
 */
export type SimNav = { go: (id: string) => void };
type SimScreen = { title: string; url: string; render: (nav: SimNav) => ReactNode };

/* ---------- küçük yapı taşları ---------- */

function Tip({ children, tone = "info" }: { children: ReactNode; tone?: "info" | "ok" | "warn" }) {
  const Icon = tone === "ok" ? CheckCircle2 : tone === "warn" ? ShieldAlert : Info;
  return (
    <div
      className={cn(
        "flex gap-2 rounded-lg border p-3 text-sm leading-relaxed",
        tone === "ok" && "border-emerald-200 bg-emerald-50 text-emerald-900",
        tone === "warn" && "border-amber-200 bg-amber-50 text-amber-900",
        tone === "info" && "border-sky-200 bg-sky-50 text-sky-900"
      )}
    >
      <Icon className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
      <div>{children}</div>
    </div>
  );
}

function Field({
  icon,
  suffix,
  ...props
}: React.InputHTMLAttributes<HTMLInputElement> & { icon?: ReactNode; suffix?: string }) {
  return (
    <div className="flex overflow-hidden rounded-md border border-slate-300 bg-white focus-within:ring-2 focus-within:ring-sky-400">
      {icon && <span className="flex w-10 items-center justify-center bg-slate-100 text-slate-500">{icon}</span>}
      <input {...props} className="min-w-0 flex-1 px-3 py-2 text-sm outline-none disabled:bg-slate-50" />
      {suffix && <span className="flex items-center bg-slate-100 px-2 text-xs text-slate-600">{suffix}</span>}
    </div>
  );
}

function BysShell({ nav, active, children }: { nav: SimNav; active: string; children: ReactNode }) {
  const menu: [string, string][] = [
    ["bys-anasayfa", "Ana Sayfa"],
    ["bys-ders-programi", "Ders Programı"],
    ["bys-not", "Not Dökümü"],
    ["bys-ders-kaydi", "Derse Yazılma"],
    ["bys-belge", "Belge İşlemi"],
    ["bys-cikis", "Çıkış"],
  ];
  return (
    <div className="flex min-h-[340px] flex-col sm:flex-row">
      <nav className="flex gap-1 overflow-x-auto border-b border-slate-200 bg-white p-2 sm:w-44 sm:flex-col sm:border-b-0 sm:border-r">
        <div className="hidden px-2 pb-2 text-xs font-bold text-slate-500 sm:block">BYS · Öğrenci</div>
        {menu.map(([id, label]) => (
          <button
            key={id}
            onClick={() => nav.go(id)}
            className={cn(
              "shrink-0 rounded-md px-3 py-2 text-left text-sm",
              active === id ? "bg-blue-800 font-semibold text-white" : "text-slate-700 hover:bg-slate-100"
            )}
          >
            {label}
          </button>
        ))}
      </nav>
      <div className="flex-1 space-y-3 bg-slate-50 p-4">{children}</div>
    </div>
  );
}

/* ---------- ekranlar ---------- */

function BysLogin({ nav }: { nav: SimNav }) {
  const [user, setUser] = useState("");
  const [pass, setPass] = useState("");
  const [msg, setMsg] = useState<{ tone: "warn" | "ok"; text: string } | null>(null);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!user) return setMsg({ tone: "warn", text: "Kullanıcı adı boş. Öğrenci numaranı yaz." });
    if (user.includes("@")) return setMsg({ tone: "warn", text: "@subu.edu.tr kısmını yazma; kutunun sağında zaten var. Sadece numaranı yaz." });
    if (!/^[0-9a-zA-Z]+$/.test(user)) return setMsg({ tone: "warn", text: "Numarada boşluk veya nokta olmamalı. Numaranı bitişik yaz." });
    if (!pass) return setMsg({ tone: "warn", text: "Şifre boş. İlk girişte şifren genellikle T.C. kimlik numarandır." });
    setMsg({ tone: "ok", text: "Doğru! Gerçek sistemde şimdi BYS ana sayfası açılırdı." });
  }

  return (
    <div className="mx-auto max-w-sm space-y-3 p-5">
      <div className="text-center text-lg font-bold text-blue-900">Sakarya Uygulamalı Bilimler Üniversitesi</div>
      <form onSubmit={submit} className="space-y-3">
        <Field
          icon={<User className="h-4 w-4" />}
          suffix="@subu.edu.tr"
          placeholder="Kullanıcı Adı"
          value={user}
          onChange={(e) => setUser(e.target.value.trim())}
          autoComplete="off"
          aria-label="Kullanıcı adı"
        />
        <p className="rounded bg-red-50 px-2 py-1 text-xs font-semibold text-red-600">Sadece öğrenci numarası veya kullanıcı adı giriniz!</p>
        <Field
          icon={<Lock className="h-4 w-4" />}
          type="password"
          placeholder="Kullanıcı Şifre"
          value={pass}
          onChange={(e) => setPass(e.target.value)}
          autoComplete="off"
          aria-label="Şifre"
        />
        <button className="w-full rounded-md bg-blue-500 py-2.5 text-sm font-semibold text-white hover:bg-blue-600">Giriş</button>
        <button type="button" onClick={() => nav.go("bys-edevlet")} className="w-full rounded-md bg-red-600 py-2.5 text-sm font-semibold text-white">
          e-Devlet ile Giriş Yap
        </button>
        <div className="flex flex-col items-center gap-1 pt-1 text-xs text-slate-600">
          <button type="button" onClick={() => nav.go("bys-sifre")} className="hover:underline">Şifremi Unuttum</button>
          <button type="button" onClick={() => nav.go("bys-numara")} className="hover:underline">Öğrenci Numara Sorgulama</button>
        </div>
      </form>
      {msg && <Tip tone={msg.tone}>{msg.text}</Tip>}
      {msg?.tone === "ok" && (
        <button onClick={() => nav.go("bys-anasayfa")} className="w-full rounded-md border border-slate-300 bg-white py-2 text-sm font-semibold">
          Ana sayfayı gör →
        </button>
      )}
      <Tip tone="warn">Burada gerçek şifreni yazma; deneme için herhangi bir şey yazabilirsin.</Tip>
    </div>
  );
}

function EDevlet({ nav }: { nav: SimNav }) {
  const [seen, setSeen] = useState(false);
  return (
    <div className="mx-auto max-w-sm space-y-3 p-5">
      <Tip tone="warn">
        e-Devlet'e yönlendirildin. Şifreni yazmadan önce adres çubuğunda <b>giris.turkiye.gov.tr</b> yazdığını kontrol et.
        Farklı bir adres görürsen şifreni yazma.
      </Tip>
      <div className="rounded-lg border border-slate-200 bg-white p-4">
        <div className="mb-3 font-bold text-red-700">e-Devlet Kapısı — Kimlik Doğrulama</div>
        <div className="space-y-2">
          <Field placeholder="T.C. Kimlik No" disabled aria-label="T.C. Kimlik No (simülasyonda kapalı)" />
          <Field placeholder="e-Devlet Şifresi" disabled aria-label="e-Devlet şifresi (simülasyonda kapalı)" />
          <button onClick={() => setSeen(true)} className="w-full rounded-md bg-red-600 py-2 text-sm font-semibold text-white">Giriş Yap</button>
        </div>
      </div>
      {seen && (
        <Tip tone="ok">
          Gerçek sistemde T.C. kimlik numaran ve e-Devlet şifrenle giriş yaparsın, sonra otomatik olarak BYS'ye dönersin.
          e-Devlet şifren yoksa PTT şubelerinden alabilirsin.
        </Tip>
      )}
      <button onClick={() => nav.go("bys-giris")} className="text-sm text-slate-600 hover:underline">← Giriş ekranına dön</button>
    </div>
  );
}

function SifreUnuttum({ nav }: { nav: SimNav }) {
  const [no, setNo] = useState("");
  const [sent, setSent] = useState(false);
  return (
    <div className="mx-auto max-w-sm space-y-3 p-5">
      <div className="font-bold text-blue-900">Şifremi Unuttum</div>
      <p className="text-sm text-slate-600">Öğrenci numaranı yaz. Sistem, kayıtlı iletişim bilgine şifre yenileme bağlantısı gönderir.</p>
      <Field icon={<User className="h-4 w-4" />} placeholder="Öğrenci numarası" value={no} onChange={(e) => setNo(e.target.value.trim())} aria-label="Öğrenci numarası" />
      <button
        onClick={() => setSent(!!no)}
        className="w-full rounded-md bg-blue-500 py-2.5 text-sm font-semibold text-white disabled:opacity-50"
        disabled={!no}
      >
        Gönder
      </button>
      {sent && (
        <Tip tone="ok">
          Gerçek sistemde şimdi e-postana veya telefonuna bir bağlantı gelirdi. Gelmezse spam klasörüne bak; yine yoksa e-Devlet ile
          giriş yap ya da öğrenci işlerine başvur.
        </Tip>
      )}
      <button onClick={() => nav.go("bys-giris")} className="text-sm text-slate-600 hover:underline">← Giriş ekranına dön</button>
    </div>
  );
}

function NumaraSorgula({ nav }: { nav: SimNav }) {
  const [seen, setSeen] = useState(false);
  return (
    <div className="mx-auto max-w-sm space-y-3 p-5">
      <div className="font-bold text-blue-900">Öğrenci Numara Sorgulama</div>
      <p className="text-sm text-slate-600">Numaranı bilmiyorsan kimlik bilgilerinle sorgulayabilirsin.</p>
      <Field placeholder="T.C. Kimlik No" disabled aria-label="T.C. Kimlik No (simülasyonda kapalı)" />
      <button onClick={() => setSeen(true)} className="w-full rounded-md bg-blue-500 py-2.5 text-sm font-semibold text-white">Sorgula</button>
      {seen && (
        <Tip tone="ok">
          Gerçek sistemde öğrenci numaran ekranda görünür. Not al: BYS'de, LMS'de ve kurumsal e-postanda bu numarayı kullanacaksın.
        </Tip>
      )}
      <button onClick={() => nav.go("bys-giris")} className="text-sm text-slate-600 hover:underline">← Giriş ekranına dön</button>
    </div>
  );
}

function Anasayfa({ nav }: { nav: SimNav }) {
  return (
    <BysShell nav={nav} active="bys-anasayfa">
      <div className="font-bold text-slate-800">Duyurular</div>
      {[
        ["Bilgisayar Okuryazarlığı", "Vize sınavı 3. hafta Salı 10.00'da B-104'te yapılacaktır."],
        ["Öğrenci İşleri", "Ders kayıt haftası başladı. Kaydını yaptıktan sonra danışman onayını kontrol et."],
      ].map(([t, d]) => (
        <div key={t} className="rounded-lg border border-slate-200 bg-white p-3 text-sm">
          <div className="font-semibold">{t}</div>
          <div className="text-slate-600">{d}</div>
        </div>
      ))}
      <Tip>Sol menüdeki bölümlere tıklayarak gezinebilirsin. Buradaki duyurular örnektir.</Tip>
    </BysShell>
  );
}

function DersProgrami({ nav }: { nav: SimNav }) {
  const rows = [
    ["Pazartesi", "09.00–10.50", "Bilgisayar Okuryazarlığı", "Lab-1"],
    ["Salı", "13.00–14.50", "Temel Muhasebe", "B-104"],
    ["Çarşamba", "10.00–11.50", "Türk Dili I (uzaktan)", "LMS"],
    ["Perşembe", "09.00–10.50", "Ofis Programları", "Lab-2"],
  ];
  return (
    <BysShell nav={nav} active="bys-ders-programi">
      <div className="font-bold text-slate-800">Ders Programı (örnek)</div>
      <div className="overflow-x-auto rounded-lg border border-slate-200 bg-white">
        <table className="w-full text-sm">
          <thead className="bg-slate-100 text-left">
            <tr>{["Gün", "Saat", "Ders", "Yer"].map((h) => <th key={h} className="px-3 py-2">{h}</th>)}</tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r[0]} className="border-t">{r.map((c, i) => <td key={i} className={cn("px-3 py-2", c === "LMS" && "font-semibold text-blue-700")}>{c}</td>)}</tr>
            ))}
          </tbody>
        </table>
      </div>
      <Tip>"Yer" sütununda LMS yazan dersler uzaktan eğitimle yapılır; o derse LMS üzerinden katılırsın.</Tip>
    </BysShell>
  );
}

function NotDokumu({ nav }: { nav: SimNav }) {
  const rows = [
    ["Bilgisayar Okuryazarlığı", "70", "85", "BA"],
    ["Temel Muhasebe", "45", "60", "CC"],
    ["Ofis Programları", "80", "—", "Girilmedi"],
  ];
  return (
    <BysShell nav={nav} active="bys-not">
      <div className="font-bold text-slate-800">Not Dökümü (örnek)</div>
      <div className="overflow-x-auto rounded-lg border border-slate-200 bg-white">
        <table className="w-full text-sm">
          <thead className="bg-slate-100 text-left">
            <tr>{["Ders", "Vize", "Final", "Harf"].map((h) => <th key={h} className="px-3 py-2">{h}</th>)}</tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r[0]} className="border-t">{r.map((c, i) => <td key={i} className="px-3 py-2">{c}</td>)}</tr>
            ))}
          </tbody>
        </table>
      </div>
      <Tip>Not henüz girilmediyse "—" görünür. Notuna itirazın varsa süresi içinde dersin hocasına veya bölüme başvurmalısın.</Tip>
    </BysShell>
  );
}

function DersKaydi({ nav }: { nav: SimNav }) {
  const courses = ["Bilgisayar Okuryazarlığı (3 AKTS)", "Temel Muhasebe (4 AKTS)", "Ofis Programları (3 AKTS)", "Türk Dili I (2 AKTS)"];
  const [picked, setPicked] = useState<string[]>([]);
  const [saved, setSaved] = useState(false);
  return (
    <BysShell nav={nav} active="bys-ders-kaydi">
      <div className="font-bold text-slate-800">Derse Yazılma (örnek)</div>
      <div className="space-y-1 rounded-lg border border-slate-200 bg-white p-3">
        {courses.map((c) => (
          <label key={c} className="flex items-center gap-2 py-1 text-sm">
            <input
              type="checkbox"
              checked={picked.includes(c)}
              onChange={(e) => {
                setSaved(false);
                setPicked(e.target.checked ? [...picked, c] : picked.filter((x) => x !== c));
              }}
            />
            {c}
          </label>
        ))}
      </div>
      <button
        onClick={() => setSaved(true)}
        disabled={!picked.length}
        className="rounded-md bg-blue-800 px-4 py-2 text-sm font-semibold text-white disabled:opacity-50"
      >
        Kaydet ve danışman onayına gönder
      </button>
      {saved && (
        <Tip tone="ok">
          {picked.length} ders seçildi ve danışman onayına gönderildi. Kaydın danışmanın onaylayınca kesinleşir; onaydan sonra
          dersler 24 saat içinde LMS'de görünür.
        </Tip>
      )}
    </BysShell>
  );
}

function Belge({ nav }: { nav: SimNav }) {
  const [made, setMade] = useState(false);
  return (
    <BysShell nav={nav} active="bys-belge">
      <div className="font-bold text-slate-800">Belge İşlemi</div>
      <div className="flex flex-wrap items-center gap-2">
        <select className="rounded-md border border-slate-300 bg-white px-3 py-2 text-sm" aria-label="Belge türü">
          <option>Öğrenci Belgesi</option>
          <option>Transkript</option>
        </select>
        <button onClick={() => setMade(true)} className="rounded-md bg-blue-800 px-4 py-2 text-sm font-semibold text-white">Belge oluştur</button>
      </div>
      {made && (
        <>
          <div className="relative rounded-lg border border-slate-300 bg-white p-5 text-sm">
            <span className="pointer-events-none absolute inset-0 flex items-center justify-center text-5xl font-black text-slate-200">ÖRNEK</span>
            <div className="relative space-y-1">
              <div className="font-bold">ÖĞRENCİ BELGESİ</div>
              <div>Adı Soyadı: Örnek Öğrenci</div>
              <div>Program: Örnek Program</div>
              <div className="pt-2 text-xs text-slate-500">Doğrulama kodu: XXXX-XXXX</div>
            </div>
          </div>
          <Tip tone="ok">Belge PDF olarak iner. Kurumlar belgedeki doğrulama koduyla belgenin gerçek olduğunu kontrol edebilir.</Tip>
        </>
      )}
    </BysShell>
  );
}

function Cikis({ nav }: { nav: SimNav }) {
  const [out, setOut] = useState(false);
  if (out)
    return (
      <div className="mx-auto max-w-sm space-y-3 p-5">
        <Tip tone="ok">Oturum kapatıldı. Özellikle okul veya kafe gibi ortak bilgisayarlarda işin bitince mutlaka çıkış yap.</Tip>
        <button onClick={() => nav.go("bys-giris")} className="w-full rounded-md border border-slate-300 bg-white py-2 text-sm font-semibold">
          Giriş ekranına dön
        </button>
      </div>
    );
  return (
    <BysShell nav={nav} active="bys-cikis">
      <div className="rounded-lg border border-slate-200 bg-white p-4 text-sm">
        <div className="mb-3 font-semibold">Çıkış yapmak istediğine emin misin?</div>
        <div className="flex gap-2">
          <button onClick={() => setOut(true)} className="rounded-md bg-red-600 px-4 py-2 font-semibold text-white">Evet, çıkış yap</button>
          <button onClick={() => nav.go("bys-anasayfa")} className="rounded-md border border-slate-300 px-4 py-2">Vazgeç</button>
        </div>
      </div>
    </BysShell>
  );
}

export const SIM_SCREENS: Record<string, SimScreen> = {
  "bys-giris": { title: "BYS Giriş", url: "bys.subu.edu.tr", render: (nav) => <BysLogin nav={nav} /> },
  "bys-edevlet": { title: "e-Devlet ile Giriş", url: "giris.turkiye.gov.tr", render: (nav) => <EDevlet nav={nav} /> },
  "bys-sifre": { title: "Şifremi Unuttum", url: "bys.subu.edu.tr/sifremi-unuttum", render: (nav) => <SifreUnuttum nav={nav} /> },
  "bys-numara": { title: "Numara Sorgulama", url: "bys.subu.edu.tr/numara-sorgulama", render: (nav) => <NumaraSorgula nav={nav} /> },
  "bys-anasayfa": { title: "BYS Ana Sayfa", url: "bys.subu.edu.tr", render: (nav) => <Anasayfa nav={nav} /> },
  "bys-ders-programi": { title: "Ders Programı", url: "bys.subu.edu.tr/ders-programi", render: (nav) => <DersProgrami nav={nav} /> },
  "bys-not": { title: "Not Dökümü", url: "bys.subu.edu.tr/not-dokumu", render: (nav) => <NotDokumu nav={nav} /> },
  "bys-ders-kaydi": { title: "Derse Yazılma", url: "bys.subu.edu.tr/derse-yazilma", render: (nav) => <DersKaydi nav={nav} /> },
  "bys-belge": { title: "Belge İşlemi", url: "bys.subu.edu.tr/belge", render: (nav) => <Belge nav={nav} /> },
  "bys-cikis": { title: "Çıkış", url: "bys.subu.edu.tr", render: (nav) => <Cikis nav={nav} /> },
};
