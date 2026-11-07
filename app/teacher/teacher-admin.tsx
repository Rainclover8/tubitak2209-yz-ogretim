"use client";

import { useFormState } from "react-dom";
import { ShieldCheck, UserMinus, UserPlus } from "lucide-react";
import { addTeacher, removeTeacher, type TeacherFormState } from "./actions";
import { SubmitButton } from "@/components/form-bits";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, Badge } from "@/components/ui/misc";

export type TeacherRow = { email: string; registered: boolean; admin: boolean };

export function TeacherAdmin({ rows, me }: { rows: TeacherRow[]; me: string }) {
  const [state, action] = useFormState<TeacherFormState, FormData>(addTeacher, null);
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <ShieldCheck className="h-5 w-5 text-primary" /> Öğretmen yetkileri <Badge className="bg-amber-100 text-amber-800">Admin</Badge>
        </CardTitle>
        <CardDescription>
          Sistem rolü e-postadan otomatik anlar: <b>numara@subu.edu.tr</b> öğrenci, <b>isim@subu.edu.tr</b> (personel adresi)
          öğretmen olarak kaydolur. Başka bir adresi öğretmen yapmak için buraya ekleyin (kayıtlıysa hemen, değilse kayıt
          olduğunda geçerli olur). Yanlış tanınan bir hesabın yetkisini buradan kaldırabilirsiniz.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <form action={action} className="flex flex-col gap-2 sm:flex-row">
          <input
            name="email"
            required
            placeholder="ogretmen@subu.edu.tr"
            className="h-10 flex-1 rounded-lg border border-slate-300 px-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary-200"
          />
          <SubmitButton pendingText="Ekleniyor..." className="w-full sm:w-auto">
            <UserPlus /> Öğretmen ekle
          </SubmitButton>
        </form>
        {state?.error && <Alert variant="error">{state.error}</Alert>}
        {state?.success && <Alert variant="success">{state.success}</Alert>}

        <ul className="divide-y divide-slate-100 rounded-lg border border-slate-200">
          {rows.map((r) => (
            <li key={r.email} className="flex items-center justify-between gap-2 px-3 py-2 text-sm">
              <span className="min-w-0 truncate font-semibold">{r.email}</span>
              <span className="flex shrink-0 items-center gap-2">
                {r.admin ? (
                  <Badge className="bg-amber-100 text-amber-800">Admin</Badge>
                ) : r.registered ? (
                  <Badge className="bg-emerald-100 text-emerald-800">Öğretmen</Badge>
                ) : (
                  <Badge>Kayıt bekleniyor</Badge>
                )}
                {r.email !== me && !r.admin && (
                  <form action={removeTeacher}>
                    <input type="hidden" name="email" value={r.email} />
                    <button className="rounded p-1 text-slate-400 hover:bg-red-50 hover:text-red-600" title="Yetkiyi kaldır" aria-label={`${r.email} yetkisini kaldır`}>
                      <UserMinus className="h-4 w-4" />
                    </button>
                  </form>
                )}
              </span>
            </li>
          ))}
          {rows.length === 0 && <li className="px-3 py-3 text-sm text-slate-500">Liste boş.</li>}
        </ul>
      </CardContent>
    </Card>
  );
}
