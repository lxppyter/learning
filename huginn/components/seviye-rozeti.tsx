import type { Seviye } from "@/lib/mufredat";
import { SEVIYE_ADI, SEVIYE_IPUCU } from "@/lib/seviyeler";

/** Level pill (Junior / Mid / Senior); colours in globals.css (.level-*). */
export function SeviyeRozeti({ seviye, size = "md" }: { seviye: Seviye; size?: "sm" | "md" }) {
  return (
    <span lang="en" data-pagefind-ignore title={SEVIYE_IPUCU[seviye]} className={`level-badge level-${seviye} level-${size}`}>
      {SEVIYE_ADI[seviye]}
    </span>
  );
}

/** A small coloured dot for tight lists like the sidebar. */
export function SeviyeNoktasi({ seviye }: { seviye: Seviye }) {
  return <span title={SEVIYE_IPUCU[seviye]} aria-label={SEVIYE_ADI[seviye]} className={`level-dot level-${seviye}`} />;
}
