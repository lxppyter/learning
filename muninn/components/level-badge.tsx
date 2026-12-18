import { LEVEL_HINT, LEVEL_LABEL, levelOf, type Level } from "@/lib/levels";

/** Level pill (Junior / Mid / Senior); colors in globals.css (.level-*). */
// Lessons pass their id; project tasks pass their level directly.
export function LevelBadge({ id, level: given, size = "md" }: { id?: string; level?: Level; size?: "sm" | "md" }) {
  const level = given ?? (id ? levelOf(id) : undefined);
  if (!level) return null;
  return (
    <span data-pagefind-ignore title={LEVEL_HINT[level]} className={`level-badge level-${level} level-${size}`}>
      {LEVEL_LABEL[level]}
    </span>
  );
}

/** A small colored dot for tight lists like the sidebar. */
export function LevelDot({ id, level: given }: { id?: string; level?: Level }) {
  const level = given ?? (id ? levelOf(id) : undefined);
  if (!level) return null;
  return <span title={LEVEL_HINT[level]} aria-label={LEVEL_LABEL[level]} className={`level-dot level-${level}`} />;
}
