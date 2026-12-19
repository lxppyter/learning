import type { Level } from "@/lib/content/meta";
import { cn } from "@/lib/utils";

const STYLE: Record<Level, string> = {
  Junior: "text-warm-gray border-warm-gray/40",
  Mid: "text-salmon border-salmon/45",
  Senior: "text-orchid border-orchid/45",
};

export function LevelBadge({ level, className }: { level: Level; className?: string }) {
  return (
    <span className={cn("inline-flex items-center rounded-full border px-2 py-0.5 font-mono text-[11px] tracking-wide", STYLE[level], className)}>
      {level}
    </span>
  );
}
