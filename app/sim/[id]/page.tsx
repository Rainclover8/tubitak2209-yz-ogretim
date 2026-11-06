import { notFound } from "next/navigation";
import { SIM_IDS } from "@/components/sim/ids";
import { SimWindow } from "@/components/sim/hotspot-image";

export const metadata = { title: "Simülasyon" };

export default async function SimPage({ params }: { params: Promise<{ id: string }> | { id: string } }) {
  const { id } = await params;
  if (!(SIM_IDS as readonly string[]).includes(id)) notFound();
  return (
    <main className="mx-auto min-h-screen max-w-4xl p-3 sm:p-6">
      <SimWindow start={id} standalone />
    </main>
  );
}
