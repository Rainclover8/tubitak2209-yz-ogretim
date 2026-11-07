"use client";
/* eslint-disable react/no-unescaped-entities -- Türkçe metinlerde kesme işareti ve tırnak doğal */

import { useEffect, useState, type ReactNode } from "react";
import {
  Bell,
  BookOpen,
  CalendarDays,
  CheckCircle2,
  FileText,
  Home,
  Info,
  Lock,
  LogOut,
  Megaphone,
  MonitorPlay,
  Search,
  ShieldAlert,
  User,
  Video,
} from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Simülasyon ekranları: SUBÜ BYS ve LMS ekranlarının sadeleştirilmiş benzerleri.
 * Ekran düzeni gerçek sistemden alınmıştır; ders, not ve kişi bilgileri örnektir.
 * Yazılan hiçbir şey hiçbir yere gönderilmez.
 */
export type SimNav = { go: (id: string) => void };
type SimScreen = { title: string; url: string; render: (nav: SimNav) => ReactNode };

/* ================================================================ yapı taşları */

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

function Table({ head, rows, cellClass }: { head: string[]; rows: ReactNode[][]; cellClass?: (r: number, c: number) => string }) {
  return (
    <div className="overflow-x-auto rounded-lg border border-slate-200 bg-white">
      <table className="w-full text-sm">
        <thead className="bg-slate-100 text-left text-xs text-slate-600">
          <tr>{head.map((h) => <th key={h} className="whitespace-nowrap px-3 py-2 font-semibold">{h}</th>)}</tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i} className="border-t border-slate-100">
              {r.map((c, j) => <td key={j} className={cn("px-3 py-2", cellClass?.(i, j))}>{c}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const Avatar = () => <div className="mx-auto h-14 w-14 rounded-full bg-gradient-to-br from-slate-200 to-slate-300" aria-hidden />;

/* ================================================================ BYS */

/** Öğrenci Bilgi Sistemi (ogrenci.bys.subu.edu.tr) kabuğu: gerçek sistemdeki sol menü sırasıyla. */
const OBS_MENU: [string, string][] = [
  ["bys-anasayfa", "Ana Sayfa"],
  ["", "Öğrenci Bilgisi"],
  ["", "Harç Bilgisi"],
  ["bys-ders-programi", "Ders Programı"],
  ["bys-sinav", "Sınav Programı"],
  ["bys-secilen", "Seçilen Dersler"],
  ["bys-not", "Not Dökümü"],
  ["", "Sosyal Transkript"],
  ["bys-ders-kaydi", "Derse Yazılma"],
  ["bys-belge", "Belge İşlemi"],
  ["", "Başvuru İşlemi"],
];

function ObsShell({ nav, active, crumb, children }: { nav: SimNav; active: string; crumb: string; children: ReactNode }) {
  const [hint, setHint] = useState<string | null>(null);
  return (
    <div className="flex min-h-[420px] flex-col sm:flex-row">
      <aside className="border-b border-slate-200 bg-white sm:w-48 sm:border-b-0 sm:border-r">
        <div className="hidden space-y-1 p-3 text-center sm:block">
          <Avatar />
          <div className="text-xs font-bold text-slate-700">ÖRNEK ÖĞRENCİ</div>
          <div className="text-[11px] text-slate-500">25xxxxxxxxx</div>
          <div className="flex justify-center gap-3 pt-1 text-slate-600">
            <button onClick={() => nav.go("bys-portal")} aria-label="BYS ana ekranı"><Home className="h-4 w-4" /></button>
            <button onClick={() => nav.go("bys-cikis")} aria-label="Çıkış"><LogOut className="h-4 w-4" /></button>
          </div>
        </div>
        <div className="hidden bg-slate-600 py-2 text-center text-[11px] font-semibold text-white sm:block">BYS · Öğrenci Bilgi Sistemi</div>
        <nav className="flex gap-1 overflow-x-auto p-2 sm:flex-col">
          {OBS_MENU.map(([id, label]) => (
            <button
              key={label}
              onClick={() => (id ? nav.go(id) : setHint(label))}
              className={cn(
                "shrink-0 rounded-md px-3 py-1.5 text-left text-[13px]",
                active === id ? "bg-blue-800 font-semibold text-white" : "text-slate-700 hover:bg-slate-100"
              )}
            >
              {label}
            </button>
          ))}
        </nav>
      </aside>
      <div className="flex-1 bg-slate-100">
        <div className="bg-blue-800 px-4 py-2.5 text-xs font-semibold text-white">⌂ / {crumb}</div>
        <div className="space-y-3 p-4">
          {hint && (
            <Tip>
              "{hint}" sayfası bu simülasyonda yok. Gerçek sistemde bu sayfada kişisel bilgilerin (kimlik, harç, başvurular) yer alır.
            </Tip>
          )}
          {children}
        </div>
      </div>
    </div>
  );
}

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
    setMsg({ tone: "ok", text: "Doğru! Gerçek sistemde şimdi BYS ana ekranı (portal) açılırdı." });
  }

  return (
    <div className="mx-auto max-w-sm space-y-3 p-5">
      <div className="text-center text-lg font-bold text-blue-900">Sakarya Uygulamalı Bilimler Üniversitesi</div>
      <form onSubmit={submit} className="space-y-3">
        <Field icon={<User className="h-4 w-4" />} suffix="@subu.edu.tr" placeholder="Kullanıcı Adı" value={user}
          onChange={(e) => setUser(e.target.value.trim())} autoComplete="off" aria-label="Kullanıcı adı" />
        <p className="rounded bg-red-50 px-2 py-1 text-xs font-semibold text-red-600">Sadece öğrenci numarası veya kullanıcı adı giriniz!</p>
        <Field icon={<Lock className="h-4 w-4" />} type="password" placeholder="Kullanıcı Şifre" value={pass}
          onChange={(e) => setPass(e.target.value)} autoComplete="off" aria-label="Şifre" />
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
        <button onClick={() => nav.go("bys-portal")} className="w-full rounded-md border border-slate-300 bg-white py-2 text-sm font-semibold">
          BYS ana ekranını gör →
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
          Gerçek sistemde T.C. kimlik numaran ve e-Devlet şifrenle giriş yaparsın, sonra otomatik olarak geldiğin sisteme (BYS veya LMS)
          dönersin. e-Devlet şifren yoksa PTT şubelerinden alabilirsin.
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
      <button onClick={() => setSent(!!no)} disabled={!no} className="w-full rounded-md bg-blue-500 py-2.5 text-sm font-semibold text-white disabled:opacity-50">
        Gönder
      </button>
      {sent && (
        <Tip tone="ok">
          Gerçek sistemde şimdi e-postana veya telefonuna bir bağlantı gelirdi. Gelmezse spam klasörüne bak; yine yoksa e-Devlet ile giriş
          yap ya da öğrenci işlerine başvur.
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
      {seen && <Tip tone="ok">Gerçek sistemde öğrenci numaran ekranda görünür. Not al: BYS'de ve LMS'de bu numarayla giriş yapacaksın.</Tip>}
      <button onClick={() => nav.go("bys-giris")} className="text-sm text-slate-600 hover:underline">← Giriş ekranına dön</button>
    </div>
  );
}

function Portal({ nav }: { nav: SimNav }) {
  const col = (title: string, items: [string, string | null][]) => (
    <div>
      <div className="mb-2 border-b border-slate-400 pb-1 text-lg font-semibold text-slate-700">{title}</div>
      <div className="space-y-2">
        {items.map(([label, id]) => (
          <button
            key={label}
            onClick={() => id && nav.go(id)}
            className={cn("block text-left text-sm font-semibold", id ? "text-slate-800 hover:text-blue-700 hover:underline" : "cursor-default text-slate-400")}
          >
            {label}
          </button>
        ))}
      </div>
    </div>
  );
  return (
    <div className="flex min-h-[380px] flex-col sm:flex-row">
      <aside className="space-y-2 border-b border-slate-200 bg-white p-4 text-center sm:w-44 sm:border-b-0 sm:border-r">
        <Avatar />
        <div className="text-xs font-bold text-slate-700">ÖRNEK ÖĞRENCİ</div>
        <button onClick={() => nav.go("bys-cikis")} className="mx-auto flex items-center gap-1 text-xs text-slate-600 hover:underline">
          <LogOut className="h-3.5 w-3.5" /> Çıkış
        </button>
      </aside>
      <div className="flex-1 bg-slate-100">
        <div className="bg-blue-800 px-4 py-2.5 text-xs font-semibold text-white">⌂ / BYS (Bilgi Yönetim Sistemi)</div>
        <div className="grid gap-6 p-5 sm:grid-cols-3">
          {col("Öğrenci", [["Öğrenci Bilgi Sistemi", "bys-anasayfa"], ["Ders Programı Sistemi", "bys-ders-programi"], ["Mezun Bilgi Sistemi", null], ["Hesap Bilgilerimi Güncelle", null]])}
          {col("Akademik", [["Eğitim Bilgi Sistemi", null]])}
          {col("İdari", [["E-Kütüphane", null], ["Belge Doğrulama Sistemi", null]])}
        </div>
        <div className="px-5 pb-5">
          <Tip>Notlar, ders kaydı ve belgeler için <b>Öğrenci Bilgi Sistemi</b>'ne tıkla.</Tip>
        </div>
      </div>
    </div>
  );
}

function ObsHome({ nav }: { nav: SimNav }) {
  return (
    <ObsShell nav={nav} active="bys-anasayfa" crumb="Ana Sayfa">
      <div className="grid gap-3 sm:grid-cols-2">
        <div className="space-y-2 rounded-lg bg-white p-3 text-sm">
          <div className="font-bold text-blue-700">11 <span className="font-normal text-slate-600">Mezuniyet için ders sayısı</span></div>
          <div className="font-bold text-green-600">60 <span className="font-normal text-slate-600">Mezuniyet için kredi</span></div>
          <div className="font-bold text-red-600">1 <span className="font-normal text-slate-600">Mezuniyet için dönem</span></div>
        </div>
        <div className="space-y-2 rounded-lg bg-white p-3 text-sm">
          <div className="text-xs text-slate-500">07.11.2026 · Öğr. Gör. Örnek Hoca</div>
          <div className="font-semibold">Örnek Ders 7. Hafta Ders Dökümanı</div>
          <div className="text-xs text-blue-700">⤓ İndir</div>
        </div>
      </div>
      <Tip>Ana sayfada hocaların paylaştığı ders dokümanları ve mezuniyet durumun görünür. Sol menüden diğer sayfalara geç.</Tip>
    </ObsShell>
  );
}

function DersProgrami({ nav }: { nav: SimNav }) {
  const [week, setWeek] = useState(0);
  const [view, setView] = useState<"Ajanda" | "Hafta">("Ajanda");
  const days: [string, [string, string][]][] = [
    ["Pazartesi", [["10:00 - 12:00", "BİL 101 - BİLGİSAYAR OKURYAZARLIĞI"], ["14:00 - 16:00", "MUH 103 - TEMEL MUHASEBE"]]],
    ["Salı", [["09:00 - 11:00", "ATA 101 - ATATÜRK İLKELERİ VE İNKILAP TARİHİ"]]],
    ["Çarşamba", [["11:00 - 13:00", "OFS 105 - OFİS PROGRAMLARI"]]],
    ["Perşembe", [["14:00 - 16:00", "TDL 101 - TÜRK DİLİ I"]]],
  ];
  const start = 2 + week * 7;
  return (
    <ObsShell nav={nav} active="bys-ders-programi" crumb="Ders Programı">
      <div className="rounded-lg bg-white p-3">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <div className="flex overflow-hidden rounded border border-slate-300 text-sm">
            {(["Ajanda", "Hafta"] as const).map((v) => (
              <button key={v} onClick={() => setView(v)} className={cn("px-3 py-1", view === v ? "bg-slate-300 font-semibold" : "bg-slate-50")}>{v}</button>
            ))}
          </div>
          <div className="font-semibold text-slate-700">{start} – {start + 6} KASIM 2026</div>
          <div className="flex gap-1">
            <button onClick={() => setWeek(week - 1)} className="rounded border border-slate-300 px-2 py-1 text-sm" aria-label="Önceki hafta">‹</button>
            <button onClick={() => setWeek(week + 1)} className="rounded border border-slate-300 px-2 py-1 text-sm" aria-label="Sonraki hafta">›</button>
          </div>
        </div>
        {view === "Ajanda" ? (
          <div className="divide-y divide-slate-100 rounded border border-slate-200 text-sm">
            {days.map(([d, rows], i) => (
              <div key={d}>
                <div className="flex justify-between bg-slate-100 px-3 py-1.5 font-semibold">
                  <span>{d}</span>
                  <span>{start + i} Kasım 2026</span>
                </div>
                {rows.map(([t, c]) => (
                  <div key={t} className="flex gap-3 px-3 py-1.5">
                    <span className="w-28 shrink-0 text-slate-600">{t}</span>
                    <span>● {c}</span>
                  </div>
                ))}
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-2 text-xs sm:grid-cols-4">
            {days.map(([d, rows]) => (
              <div key={d} className="rounded border border-slate-200 p-2">
                <div className="mb-1 font-semibold">{d}</div>
                {rows.map(([t, c]) => <div key={t} className="mb-1 rounded bg-blue-50 p-1">{t}<br />{c.split(" - ")[1]}</div>)}
              </div>
            ))}
          </div>
        )}
      </div>
      <Tip>Oklarla haftalar arasında geçebilirsin. "Ajanda" listeyi, "Hafta" haftalık tabloyu gösterir. Dersler örnektir.</Tip>
    </ObsShell>
  );
}

function SinavProgrami({ nav }: { nav: SimNav }) {
  return (
    <ObsShell nav={nav} active="bys-sinav" crumb="Sınav Programı">
      <Table head={["Ders", "Sınav", "Tarih", "Saat"]} rows={[
        ["BİLGİSAYAR OKURYAZARLIĞI", "Vize", "10.11.2026", "15:30"],
        ["TEMEL MUHASEBE", "Vize", "14.11.2026", "11:00"],
      ]} />
      <Tip>Sınav tarihleri açıklanmadıysa bu sayfa boş görünür. Sınavın <b>bina, salon ve sıra numaran</b> LMS ana sayfasındaki "Sınav Yerleri" bölümünde yazar.</Tip>
    </ObsShell>
  );
}

function SecilenDersler({ nav }: { nav: SimNav }) {
  return (
    <ObsShell nav={nav} active="bys-secilen" crumb="Seçilen Dersler">
      <Table head={["Kod", "Ad", "Dönem", "Şube", "AKTS", "Harf Notu"]} rows={[
        ["BİL 101", "BİLGİSAYAR OKURYAZARLIĞI", "Güz", "A", "4", ""],
        ["MUH 103", "TEMEL MUHASEBE", "Güz", "A", "5", ""],
        ["ATA 101", "ATATÜRK İLKELERİ VE İNKILAP TARİHİ", "Güz", "B", "2", ""],
      ]} />
      <Tip>Bu dönem kayıtlı olduğun dersler burada listelenir. Satırdaki büyüteçlerle sınav yeri, not detayı ve ders detayını açabilirsin. <span className="text-green-700">Yeşil</span> geçtiğin, <span className="text-red-600">kırmızı</span> kaldığın dersleri gösterir.</Tip>
    </ObsShell>
  );
}

function NotDokumu({ nav }: { nav: SimNav }) {
  return (
    <ObsShell nav={nav} active="bys-not" crumb="Not Dökümü">
      <Table
        head={["1. Yarıyıl", "Ders", "T", "U", "AKTS", "Puan", "Not"]}
        rows={[
          ["BİL 101", "BİLGİSAYAR OKURYAZARLIĞI", "2", "2", "4", "85.0", "AA"],
          ["MUH 103", "TEMEL MUHASEBE", "3", "0", "5", "67.5", "BB"],
          ["MAT 101", "MATEMATİK", "3", "0", "5", "48.0", "DD"],
        ]}
        cellClass={(_, c) => (c === 6 ? "font-semibold text-green-700" : "")}
      />
      <div className="flex flex-wrap gap-6 rounded-lg bg-white p-3 text-sm font-semibold">
        <span>DNO: 2.74 <span className="text-xs font-normal text-slate-500">(dönem ortalaması)</span></span>
        <span>GNO: 2.74 <span className="text-xs font-normal text-slate-500">(genel ortalama)</span></span>
        <span>AKTS: 14</span>
      </div>
      <Tip>T: teorik, U: uygulama saati. Not henüz girilmediyse boş görünür. Notlar örnektir.</Tip>
    </ObsShell>
  );
}

function DersKaydi({ nav }: { nav: SimNav }) {
  const courses = ["BİL 101 - Bilgisayar Okuryazarlığı (4 AKTS)", "MUH 103 - Temel Muhasebe (5 AKTS)", "OFS 105 - Ofis Programları (3 AKTS)", "TDL 101 - Türk Dili I (2 AKTS)"];
  const [open, setOpen] = useState(false);
  const [picked, setPicked] = useState<string[]>([]);
  const [saved, setSaved] = useState(false);
  return (
    <ObsShell nav={nav} active="bys-ders-kaydi" crumb="Yazılma Bilgisi">
      {!open ? (
        <>
          <div className="rounded bg-red-100 px-3 py-2 text-sm text-red-800">ⓘ Akademik dönem kayıt bilgisi bulunmamaktadır.</div>
          <Table head={["Yarıyıl", "Kod", "Ad", "AKTS", "Şube", "Durum"]} rows={[]} />
          <Tip>Kayıt haftası dışında bu sayfa böyle görünür; bu normaldir. Kayıt haftasında ders seçme ekranı açılır.</Tip>
          <button onClick={() => setOpen(true)} className="rounded-md bg-blue-800 px-4 py-2 text-sm font-semibold text-white">
            Kayıt haftasında nasıl görünür? →
          </button>
        </>
      ) : (
        <>
          <div className="space-y-1 rounded-lg border border-slate-200 bg-white p-3">
            {courses.map((c) => (
              <label key={c} className="flex items-center gap-2 py-1 text-sm">
                <input type="checkbox" checked={picked.includes(c)} onChange={(e) => {
                  setSaved(false);
                  setPicked(e.target.checked ? [...picked, c] : picked.filter((x) => x !== c));
                }} />
                {c}
              </label>
            ))}
          </div>
          <button onClick={() => setSaved(true)} disabled={!picked.length} className="rounded-md bg-blue-800 px-4 py-2 text-sm font-semibold text-white disabled:opacity-50">
            Kaydet ve danışman onayına gönder
          </button>
          {saved && (
            <Tip tone="ok">
              {picked.length} ders danışman onayına gönderildi. Danışmanın onaylayınca kaydın kesinleşir; dersler en geç 24 saat içinde LMS'de görünür.
            </Tip>
          )}
        </>
      )}
    </ObsShell>
  );
}

function Belge({ nav }: { nav: SimNav }) {
  const [type, setType] = useState("");
  const [lang, setLang] = useState("");
  const [rows, setRows] = useState<{ date: string; type: string; status: "Onay bekliyor" | "Onaylandı" }[]>([
    { date: "22.09.2026 13:53", type: "Öğrenci Belgesi", status: "Onaylandı" },
  ]);
  const [err, setErr] = useState("");
  const [viewing, setViewing] = useState<string | null>(null);

  useEffect(() => {
    if (!rows.some((r) => r.status === "Onay bekliyor")) return;
    const t = setTimeout(() => setRows((rs) => rs.map((r) => ({ ...r, status: "Onaylandı" }))), 2500);
    return () => clearTimeout(t);
  }, [rows]);

  function send() {
    if (!type || !lang) return setErr("Önce belge türünü ve dilini seç.");
    setErr("");
    setRows([{ date: "Şimdi", type, status: "Onay bekliyor" }, ...rows]);
  }

  return (
    <ObsShell nav={nav} active="bys-belge" crumb="Belge İşlemi">
      <div className="space-y-3 rounded-lg bg-white p-4 text-sm">
        <label className="flex flex-col gap-1 sm:flex-row sm:items-center">
          <span className="w-28 font-semibold">Belge Türü</span>
          <select value={type} onChange={(e) => setType(e.target.value)} className="flex-1 rounded border border-slate-300 px-3 py-2">
            <option value="">Belge Türü Seçiniz</option>
            <option>Öğrenci Belgesi</option>
            <option>Not Durum Belgesi (Transkript)</option>
            <option>Disiplin Belgesi</option>
          </select>
        </label>
        <label className="flex flex-col gap-1 sm:flex-row sm:items-center">
          <span className="w-28 font-semibold">Dil</span>
          <select value={lang} onChange={(e) => setLang(e.target.value)} className="flex-1 rounded border border-slate-300 px-3 py-2">
            <option value="">Lütfen Seçiniz</option>
            <option>Türkçe</option>
            <option>İngilizce</option>
          </select>
        </label>
        <div className="flex justify-end">
          <button onClick={send} className="rounded bg-blue-800 px-4 py-2 font-semibold text-white">Belge Talebi Gönder</button>
        </div>
        {err && <Tip tone="warn">{err}</Tip>}
      </div>
      <Table
        head={["Tarih", "Belge Türü", "Durum", ""]}
        rows={rows.map((r) => [
          r.date,
          r.type,
          <span key="s" className={r.status === "Onaylandı" ? "text-green-700" : "text-amber-700"}>{r.status}</span>,
          r.status === "Onaylandı" ? (
            <button key="b" onClick={() => setViewing(r.type)} aria-label="Belgeyi aç" className="text-blue-600"><Search className="h-4 w-4" /></button>
          ) : (
            "…"
          ),
        ])}
      />
      {viewing && (
        <div className="relative rounded-lg border border-slate-300 bg-white p-5 text-sm">
          <span className="pointer-events-none absolute inset-0 flex items-center justify-center text-5xl font-black text-slate-200">ÖRNEK</span>
          <div className="relative space-y-1">
            <div className="font-bold uppercase">{viewing}</div>
            <div>Adı Soyadı: Örnek Öğrenci</div>
            <div className="pt-2 text-xs text-slate-500">Doğrulama kodu: XXXX-XXXX · belgedogrulama.bys.subu.edu.tr</div>
          </div>
        </div>
      )}
      <Tip>
        Talebi gönderince "Onay bekliyor" yazar; onaylanınca büyüteçle açıp PDF olarak indirirsin. Kurumlar belgeni
        Belge Doğrulama Sistemi'nden kontrol edebilir.
      </Tip>
    </ObsShell>
  );
}

function Cikis({ nav }: { nav: SimNav }) {
  const [out, setOut] = useState(false);
  return (
    <div className="mx-auto max-w-sm space-y-3 p-5">
      {out ? (
        <>
          <Tip tone="ok">Oturum kapatıldı. Özellikle okul veya kafe gibi ortak bilgisayarlarda işin bitince mutlaka çıkış yap.</Tip>
          <button onClick={() => nav.go("bys-giris")} className="w-full rounded-md border border-slate-300 bg-white py-2 text-sm font-semibold">
            Giriş ekranına dön
          </button>
        </>
      ) : (
        <div className="rounded-lg border border-slate-200 bg-white p-4 text-sm">
          <div className="mb-3 font-semibold">Çıkış yapmak istediğine emin misin?</div>
          <div className="flex gap-2">
            <button onClick={() => setOut(true)} className="rounded-md bg-red-600 px-4 py-2 font-semibold text-white">Evet, çıkış yap</button>
            <button onClick={() => nav.go("bys-portal")} className="rounded-md border border-slate-300 px-4 py-2">Vazgeç</button>
          </div>
        </div>
      )}
    </div>
  );
}

/* ================================================================ LMS */

function LmsShell({ nav, active, children }: { nav: SimNav; active: string; children: ReactNode }) {
  const [hint, setHint] = useState<string | null>(null);
  const items: [string, string, ReactNode][] = [
    ["lms-anasayfa", "Anasayfa", <Home key="h" className="h-5 w-5" />],
    ["", "Eğitimlerim", <BookOpen key="e" className="h-5 w-5" />],
    ["", "Duyurular", <Megaphone key="d" className="h-5 w-5" />],
    ["", "Takvim", <CalendarDays key="t" className="h-5 w-5" />],
    ["lms-cikis", "Çıkış", <LogOut key="c" className="h-5 w-5" />],
  ];
  return (
    <div className="flex min-h-[420px] bg-slate-100">
      <nav className="flex w-16 shrink-0 flex-col items-center gap-3 bg-white py-3 sm:w-20">
        {items.map(([id, label, icon]) => (
          <button
            key={label}
            onClick={() => (id ? nav.go(id) : setHint(label))}
            className={cn("flex flex-col items-center gap-0.5 text-[10px]", active === id ? "text-blue-700" : "text-slate-500 hover:text-slate-800")}
          >
            {icon}
            {label}
          </button>
        ))}
      </nav>
      <div className="min-w-0 flex-1 space-y-3 p-3 sm:p-4">
        {hint && (
          <Tip>
            "{hint}" bu simülasyonda açılmıyor. Gerçek sistemde {hint === "Takvim" ? "derslerin ve sınavların takvim üzerinde" : hint === "Duyurular" ? "tüm duyurular liste hâlinde" : "kayıtlı olduğun derslerin listesi ve ilerleme durumun"} görünür.
          </Tip>
        )}
        {children}
      </div>
    </div>
  );
}

function LmsGiris({ nav }: { nav: SimNav }) {
  const [user, setUser] = useState("");
  const [pass, setPass] = useState("");
  const [msg, setMsg] = useState<{ tone: "warn" | "ok"; text: string } | null>(null);
  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!user) return setMsg({ tone: "warn", text: "Kullanıcı Adı boş. Öğrenci numaranı yaz." });
    if (user.includes("@")) return setMsg({ tone: "warn", text: "Kullanıcı adına e-posta değil, sadece öğrenci numaranı yaz." });
    if (!pass) return setMsg({ tone: "warn", text: "Parola boş. İlk girişte parolan T.C. kimlik numarandır." });
    setMsg({ tone: "ok", text: "Doğru! Gerçek sistemde şimdi LMS ana sayfası açılırdı." });
  }
  return (
    <div className="grid gap-4 bg-indigo-900/90 p-4 sm:grid-cols-2 sm:p-6">
      <div className="space-y-2 rounded-lg bg-white p-4 text-sm leading-relaxed text-slate-700">
        <div className="text-base font-semibold text-purple-700">Uzaktan Eğitim Platformuna Hoş geldiniz.</div>
        <p>BYS'de derse yazılma ve danışman onayı tamamlandığında bilgilerin en geç <b>24 saat</b> içinde LMS'ye aktarılır.</p>
        <p>İlk kez giriş yapacaksan kullanıcı adı yerine <b>öğrenci numaranı</b>, şifre yerine <b>T.C. kimlik numaranı</b> yaz.</p>
        <p>Destek: <b>uzem@subu.edu.tr</b></p>
      </div>
      <form onSubmit={submit} className="space-y-3 rounded-lg bg-white p-4 text-sm">
        <label className="block font-semibold">Kullanıcı Adı
          <input value={user} onChange={(e) => setUser(e.target.value.trim())} placeholder="Kullanıcı Adı" autoComplete="off"
            className="mt-1 w-full rounded border border-slate-300 px-3 py-2 font-normal outline-none focus:ring-2 focus:ring-purple-300" />
        </label>
        <label className="block font-semibold">Parola
          <input type="password" value={pass} onChange={(e) => setPass(e.target.value)} placeholder="Parola" autoComplete="off"
            className="mt-1 w-full rounded border border-slate-300 px-3 py-2 font-normal outline-none focus:ring-2 focus:ring-purple-300" />
        </label>
        <div className="flex flex-wrap gap-2">
          <button type="button" onClick={() => nav.go("bys-edevlet")} className="rounded bg-red-600 px-3 py-2 font-semibold text-white">e-Devlet ile Giriş Yap</button>
          <button className="ml-auto rounded border border-teal-400 px-3 py-2 font-semibold text-teal-600">Giriş Yap</button>
        </div>
        <button type="button" onClick={() => nav.go("lms-sifre")} className="font-semibold text-blue-700 hover:underline">Parolamı Unuttum</button>
        {msg && <Tip tone={msg.tone}>{msg.text}</Tip>}
        {msg?.tone === "ok" && (
          <button type="button" onClick={() => nav.go("lms-anasayfa")} className="w-full rounded border border-slate-300 py-2 font-semibold">LMS ana sayfasını gör →</button>
        )}
        <Tip tone="warn">Gerçek şifreni yazma; deneme için herhangi bir şey yaz.</Tip>
      </form>
    </div>
  );
}

function LmsSifre({ nav }: { nav: SimNav }) {
  const [sent, setSent] = useState(false);
  return (
    <div className="mx-auto max-w-sm space-y-3 p-5">
      <div className="font-bold text-purple-800">Parolamı Unuttum</div>
      <Field placeholder="Kullanıcı adı (öğrenci numaran)" aria-label="Kullanıcı adı" />
      <button onClick={() => setSent(true)} className="w-full rounded bg-purple-700 py-2 text-sm font-semibold text-white">Gönder</button>
      {sent && <Tip tone="ok">Gerçek sistemde kayıtlı e-postana parola yenileme bağlantısı gelirdi. Sorun sürerse uzem@subu.edu.tr adresine öğrenci numaranla yaz.</Tip>}
      <button onClick={() => nav.go("lms-giris")} className="text-sm text-slate-600 hover:underline">← Giriş ekranına dön</button>
    </div>
  );
}

const LMS_COURSES: [string, string][] = [
  ["BİL101", "BİLGİSAYAR OKURYAZARLIĞI"],
  ["MUH103", "TEMEL MUHASEBE"],
  ["ATA101", "ATATÜRK İLKELERİ VE İNKILAP TARİHİ (ÖNLİSANS)"],
];

function LmsAnasayfa({ nav }: { nav: SimNav }) {
  return (
    <LmsShell nav={nav} active="lms-anasayfa">
      <div className="grid grid-cols-3 gap-2 text-sm">
        {[["Sanal Sınıf", "9", "bg-blue-100"], ["İçerik", "51", "bg-green-100"], ["Sınav", "3", "bg-red-100"]].map(([l, n, c]) => (
          <div key={l} className="flex items-center gap-2 rounded-lg bg-white p-2">
            <span className={cn("h-7 w-7 rounded", c)} />
            <span>{l}<br /><b>{n}</b></span>
          </div>
        ))}
      </div>
      <div className="rounded-lg bg-white p-3">
        <div className="mb-2 font-semibold text-blue-700">Eğitimlerim</div>
        <div className="divide-y divide-slate-100 text-sm">
          {LMS_COURSES.map(([k, n]) => (
            <button key={k} onClick={() => nav.go("lms-ders")} className="flex w-full gap-3 py-2 text-left hover:bg-slate-50">
              <span className="w-16 shrink-0 text-slate-500">{k}</span>
              <span className="text-blue-600 hover:underline">{n}</span>
            </button>
          ))}
        </div>
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        <button onClick={() => nav.go("lms-sinav-yeri")} className="rounded-lg bg-white p-3 text-left text-sm hover:ring-2 hover:ring-red-200">
          <div className="mb-1 font-semibold text-red-600">Sınav Yerleri</div>
          <div className="text-slate-600">Sınavının binası, salonu ve sıra numaran →</div>
        </button>
        <div className="rounded-lg bg-amber-50 p-3 text-sm">
          <div className="mb-1 flex items-center gap-1 font-semibold text-amber-700"><Bell className="h-4 w-4" /> Duyurular</div>
          <div>Vize Sınavı Hk. <span className="text-xs text-purple-700">ATATÜRK İLKELERİ</span></div>
          <div>Dersin Telafiye Kalması Hk.</div>
        </div>
      </div>
      <Tip>Bir derse tıklayarak ders sayfasına gir. Duyuruları haftada birkaç kez kontrol et.</Tip>
    </LmsShell>
  );
}

function LmsDers({ nav }: { nav: SimNav }) {
  const [msg, setMsg] = useState<string | null>(null);
  const item = (icon: ReactNode, title: string, sub: string | null, onClick: () => void, badge?: ReactNode) => (
    <button onClick={onClick} className="flex w-full items-center gap-3 border-t border-slate-100 px-3 py-2 text-left text-sm hover:bg-slate-50">
      {icon}
      <span className="flex-1">{title}{sub && <span className="block text-xs text-slate-500">{sub}</span>}</span>
      {badge}
    </button>
  );
  return (
    <LmsShell nav={nav} active="lms-ders">
      <div className="rounded-lg bg-white px-3 py-2 text-sm font-semibold text-blue-700">BİLGİSAYAR OKURYAZARLIĞI</div>
      <div className="grid gap-3 lg:grid-cols-[1fr_220px]">
        <div className="space-y-3">
          {[8, 7].map((w) => (
            <div key={w} className="overflow-hidden rounded-lg bg-white">
              <div className="px-3 py-2 font-semibold">{w}. Hafta</div>
              {item(<MonitorPlay className="h-5 w-5 text-blue-600" />, `${w}. Hafta Sanal Sınıf`, "120 dk", () => nav.go("lms-sanal-sinif"),
                w === 7 ? <span className="rounded bg-red-50 px-1.5 text-[11px] text-red-600">✕ Katılmadınız</span> : null)}
              {item(<FileText className="h-5 w-5 text-red-600" />, `${w}. Hafta Ders Notu`, null, () => setMsg("PDF açılır; indirip bilgisayarına kaydedebilirsin."))}
              {item(<Video className="h-5 w-5 text-sky-500" />, `Hafta ${w} Ders Videosu`, "~ 12 dk", () => setMsg("Video oynatıcı açılır. Canlı derse katılamadıysan kayıtları buradan izle."))}
            </div>
          ))}
        </div>
        <div className="space-y-3 text-sm">
          <div className="rounded-lg bg-white p-3">
            <div className="mb-1 font-semibold">Devam Durumu</div>
            <div>Canlı Katılım <span className="rounded bg-green-100 px-1 text-xs">50 %</span></div>
            <div>Genel Katılım <span className="rounded bg-red-100 px-1 text-xs">50 %</span></div>
          </div>
          <button onClick={() => setMsg("Kısa sınav açılır. Süreye dikkat et; sınav başlayınca süre işlemeye başlar.")} className="w-full rounded-lg bg-white p-3 text-left">
            <div className="mb-1 font-semibold">Aktiviteler</div>
            <div className="flex justify-between"><span>1. Kısa Sınav</span><span className="text-xs text-green-700">Tamamlandı</span></div>
          </button>
        </div>
      </div>
      {msg && <Tip tone="ok">{msg}</Tip>}
      <Tip>Her hafta: sanal sınıf (canlı ders), ders notu (PDF) ve ders videosu. Devam durumunu sağdaki kutudan takip et.</Tip>
    </LmsShell>
  );
}

function LmsSanalSinif({ nav }: { nav: SimNav }) {
  const [joined, setJoined] = useState(false);
  return (
    <LmsShell nav={nav} active="lms-ders">
      <div className="space-y-3 rounded-lg bg-white p-4 text-sm">
        <div className="font-semibold">7. Hafta Sanal Sınıf · 120 dk</div>
        <div className="text-slate-600">Program: Salı 09:00</div>
        <button onClick={() => setJoined(true)} className="rounded bg-blue-700 px-4 py-2 font-semibold text-white">Derse Katıl</button>
        {joined && <Tip tone="ok">Gerçek sistemde canlı ders ekranı açılır. Mikrofonun ve kameran kapalı başlar; söz almak için el kaldır. Ders saatinde katılırsan devamın sayılır.</Tip>}
      </div>
      <Tip>Ders saatinde katılmazsan satırda "Katılmadınız" yazar. Kaçırdığın dersin kaydını daha sonra izleyebilirsin.</Tip>
      <button onClick={() => nav.go("lms-ders")} className="text-sm text-slate-600 hover:underline">← Ders sayfasına dön</button>
    </LmsShell>
  );
}

function LmsSinavYeri({ nav }: { nav: SimNav }) {
  return (
    <LmsShell nav={nav} active="lms-anasayfa">
      <div className="font-semibold text-red-600">Sınav Yerleri</div>
      <Table head={["Sınav", "Tarih", "Bina", "Salon No", "Sıra No"]} rows={[
        ["BİLGİSAYAR OKURYAZARLIĞI", "10.11.2026 15:30", "Hendek MYO", "B211-Amfi", "57"],
        ["TEMEL MUHASEBE", "14.11.2026 11:00", "Hendek MYO", "B015-Amfi", "48"],
      ]} />
      <Tip>Sınav günü bu bilgilerle salonuna git ve <b>sıra numarandaki</b> yere otur. Bilgiler görünmüyorsa "Yenile"ye bas. Yanında öğrenci kimliğin olsun.</Tip>
    </LmsShell>
  );
}

function LmsCikis({ nav }: { nav: SimNav }) {
  return (
    <div className="mx-auto max-w-sm space-y-3 p-5">
      <Tip tone="ok">LMS'den çıkış yaptın. Ortak bilgisayarlarda "Beni Hatırla" kutusunu işaretleme ve işin bitince çıkış yap.</Tip>
      <button onClick={() => nav.go("lms-giris")} className="w-full rounded-md border border-slate-300 bg-white py-2 text-sm font-semibold">Giriş ekranına dön</button>
    </div>
  );
}

/* ================================================================ kayıt */

export const SIM_SCREENS: Record<string, SimScreen> = {
  "bys-giris": { title: "BYS Giriş", url: "bys.subu.edu.tr", render: (nav) => <BysLogin nav={nav} /> },
  "bys-edevlet": { title: "e-Devlet ile Giriş", url: "giris.turkiye.gov.tr", render: (nav) => <EDevlet nav={nav} /> },
  "bys-sifre": { title: "Şifremi Unuttum", url: "bys.subu.edu.tr", render: (nav) => <SifreUnuttum nav={nav} /> },
  "bys-numara": { title: "Numara Sorgulama", url: "ogrencisorgula.bys.subu.edu.tr", render: (nav) => <NumaraSorgula nav={nav} /> },
  "bys-portal": { title: "BYS", url: "main.bys.subu.edu.tr", render: (nav) => <Portal nav={nav} /> },
  "bys-anasayfa": { title: "Öğrenci Bilgi Sistemi", url: "ogrenci.bys.subu.edu.tr", render: (nav) => <ObsHome nav={nav} /> },
  "bys-ders-programi": { title: "Ders Programı", url: "ogrenci.bys.subu.edu.tr/DersProgrami", render: (nav) => <DersProgrami nav={nav} /> },
  "bys-sinav": { title: "Sınav Programı", url: "ogrenci.bys.subu.edu.tr/SinavProgrami", render: (nav) => <SinavProgrami nav={nav} /> },
  "bys-secilen": { title: "Seçilen Dersler", url: "ogrenci.bys.subu.edu.tr/SecilenDersler", render: (nav) => <SecilenDersler nav={nav} /> },
  "bys-not": { title: "Not Dökümü", url: "ogrenci.bys.subu.edu.tr/NotDokumu", render: (nav) => <NotDokumu nav={nav} /> },
  "bys-ders-kaydi": { title: "Derse Yazılma", url: "ogrenci.bys.subu.edu.tr/DerseYazilma", render: (nav) => <DersKaydi nav={nav} /> },
  "bys-belge": { title: "Belge İşlemi", url: "ogrenci.bys.subu.edu.tr/BelgeIslemi", render: (nav) => <Belge nav={nav} /> },
  "bys-cikis": { title: "Çıkış", url: "bys.subu.edu.tr", render: (nav) => <Cikis nav={nav} /> },
  "lms-giris": { title: "LMS Giriş", url: "lms.subu.edu.tr", render: (nav) => <LmsGiris nav={nav} /> },
  "lms-sifre": { title: "Parolamı Unuttum", url: "lms.subu.edu.tr", render: (nav) => <LmsSifre nav={nav} /> },
  "lms-anasayfa": { title: "LMS Anasayfa", url: "student.lms.subu.edu.tr", render: (nav) => <LmsAnasayfa nav={nav} /> },
  "lms-ders": { title: "Ders Sayfası", url: "student.lms.subu.edu.tr/Course/Details", render: (nav) => <LmsDers nav={nav} /> },
  "lms-sanal-sinif": { title: "Sanal Sınıf", url: "student.lms.subu.edu.tr", render: (nav) => <LmsSanalSinif nav={nav} /> },
  "lms-sinav-yeri": { title: "Sınav Yerleri", url: "student.lms.subu.edu.tr", render: (nav) => <LmsSinavYeri nav={nav} /> },
  "lms-cikis": { title: "Çıkış", url: "lms.subu.edu.tr", render: (nav) => <LmsCikis nav={nav} /> },
};
