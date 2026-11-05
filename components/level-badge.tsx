import { Award } from "lucide-react";
import { Badge } from "@/components/ui/misc";
import { LEVEL_LABELS, type Level } from "@/lib/levels";
import { cn } from "@/lib/utils";

const STYLES: Record<Level, string> = {
  beginner: "bg-sky-100 text-sky-800",
  intermediate: "bg-amber-100 text-amber-800",
  advanced: "bg-emerald-100 text-emerald-800",
};

export function LevelBadge({ level, className }: { level: Level | null; className?: string }) {
  if (!level) return <Badge className={cn("bg-slate-100 text-slate-600", className)}>Seviye belirlenmedi</Badge>;
  return (
    <Badge className={cn(STYLES[level], className)}>
      <Award className="h-3.5 w-3.5" aria-hidden />
      {LEVEL_LABELS[level]}
    </Badge>
  );
}
