// Layout for box-and-arrow diagrams. A lesson places boxes on a grid
// (x = column, y = row); this file turns that into SVG coordinates and
// clips every arrow to the borders of the two boxes it joins.

/** What a box stands for; it decides the box's shape and colour. */
export type KutuTuru = "istemci" | "sunucu" | "veri" | "cache" | "kuyruk" | "dis";

export type Kutu = { id: string; ad: string; alt?: string; tur?: KutuTuru; x: number; y: number };
export type Ok = { den: string; e: string; etiket?: string; kesikli?: boolean; cift?: boolean };
/** A dashed frame around boxes that belong together (one machine, one region). */
export type Grup = { ad: string; kutular: string[] };
export type DiyagramGirdisi = { kutular: Kutu[]; oklar: Ok[]; gruplar?: Grup[] };

/** Size of one grid cell and of the box drawn in it, in SVG units (g = width, y = height). */
export const HUCRE = { g: 200, y: 120 } as const;
export const KUTU = { g: 156, y: 62 } as const;

export type YerlesikKutu = Kutu & { cx: number; cy: number; w: number; h: number };
export type YerlesikOk = Ok & { x1: number; y1: number; x2: number; y2: number };
export type YerlesikGrup = Grup & { x: number; y: number; w: number; h: number };

// Space between a group frame and its boxes; the top leaves room for the label.
const PAY = { yan: 14, ust: 26, alt: 12 } as const;

/** Where a line from the centre of box `k` towards (tx, ty) leaves the box. */
function kenar(k: YerlesikKutu, tx: number, ty: number): [number, number] {
  const dx = tx - k.cx;
  const dy = ty - k.cy;
  const t = Math.min(dx ? k.w / 2 / Math.abs(dx) : Infinity, dy ? k.h / 2 / Math.abs(dy) : Infinity);
  return [k.cx + dx * t, k.cy + dy * t];
}

export function yerlesim({ kutular, oklar, gruplar = [] }: DiyagramGirdisi) {
  const dolu = new Map<string, string>();
  for (const k of kutular) {
    const hucre = `${k.x},${k.y}`;
    if (dolu.has(hucre)) throw new Error(`Diyagram: "${dolu.get(hucre)}" ve "${k.id}" aynı hücrede (${hucre})`);
    dolu.set(hucre, k.id);
  }
  const yk: YerlesikKutu[] = kutular.map((k) => ({
    ...k,
    cx: k.x * HUCRE.g + HUCRE.g / 2,
    cy: k.y * HUCRE.y + HUCRE.y / 2,
    w: KUTU.g,
    h: KUTU.y,
  }));
  const bul = (id: string) => {
    const k = yk.find((b) => b.id === id);
    if (!k) throw new Error(`Diyagram: "${id}" adında bir kutu yok`);
    return k;
  };
  const yo: YerlesikOk[] = oklar.map((o) => {
    const a = bul(o.den);
    const b = bul(o.e);
    const [x1, y1] = kenar(a, b.cx, b.cy);
    const [x2, y2] = kenar(b, a.cx, a.cy);
    return { ...o, x1, y1, x2, y2 };
  });
  const yg: YerlesikGrup[] = gruplar.map((g) => {
    const ks = g.kutular.map(bul);
    const x = Math.min(...ks.map((k) => k.cx - k.w / 2)) - PAY.yan;
    const y = Math.min(...ks.map((k) => k.cy - k.h / 2)) - PAY.ust;
    const r = Math.max(...ks.map((k) => k.cx + k.w / 2)) + PAY.yan;
    const b = Math.max(...ks.map((k) => k.cy + k.h / 2)) + PAY.alt;
    return { ...g, x, y, w: r - x, h: b - y };
  });
  const sutun = Math.max(...kutular.map((k) => k.x)) + 1;
  const satir = Math.max(...kutular.map((k) => k.y)) + 1;
  return { kutular: yk, oklar: yo, gruplar: yg, genislik: sutun * HUCRE.g, yukseklik: satir * HUCRE.y };
}
