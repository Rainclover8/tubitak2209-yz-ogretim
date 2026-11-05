import Link from "next/link";
import { ArrowLeft, ShieldCheck } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { KvkkText } from "@/components/kvkk-text";

export const metadata = { title: "KVKK Aydınlatma Metni | Hendek MYO" };

export default function KvkkPage() {
  return (
    <div className="min-h-screen bg-slate-50 px-4 py-8">
      <div className="mx-auto max-w-3xl space-y-4">
        <Link href="/login" className="inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline">
          <ArrowLeft className="h-4 w-4" /> Girişe dön
        </Link>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-2xl text-primary">
              <ShieldCheck className="h-6 w-6" /> KVKK Aydınlatma ve Açık Rıza Metni
            </CardTitle>
          </CardHeader>
          <CardContent className="text-sm text-slate-700">
            <KvkkText />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
