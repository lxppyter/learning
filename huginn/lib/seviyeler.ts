import type { Seviye } from "./mufredat.ts";

// Labels stay English (they are interview levels); hints say what each level means here.
export const SEVIYE_ADI: Record<Seviye, string> = { junior: "Junior", mid: "Mid", senior: "Senior" };
export const SEVIYE_IPUCU: Record<Seviye, string> = {
  junior: "Junior: kavramları tanır, tek sunucudan milyonlarca kullanıcıya büyümeyi anlatır",
  mid: "Mid: yapı taşlarını seçer ve takasları gerekçelendirir",
  senior: "Senior: dağıtık sistemlerin hatalarını, tutarlılığı ve consensus'u bilir",
};
