import type { ReactNode } from "react";
import { yerlesim, type DiyagramGirdisi, type KutuTuru, type YerlesikKutu } from "@/lib/diyagram";

// Box-and-arrow diagrams for lessons. Colours come from the theme variables,
// so a diagram follows the light and dark themes without its own palette.

const RENK: Record<KutuTuru, string> = {
  istemci: "var(--muted)",
  sunucu: "var(--signal)",
  veri: "var(--sea)",
  cache: "var(--tk-string)",
  kuyruk: "var(--tk-operator)",
  dis: "var(--rule-strong)",
};

/** A short, stable id for SVG markers, so two diagrams on a page never share one. */
// Diagram titles and hints are uppercased under lang="tr", which turns an English
// "i" into "İ". Write English terms in square brackets ("[Sharding]"): they render
// inside lang="en" (SHARDING) and the brackets are dropped.
function ingilizce(s: string): ReactNode {
  return s.split(/\[([^\]]+)\]/).map((parca, i) => (i % 2 ? <span key={i} lang="en">{parca}</span> : parca));
}

function duz(s: string): string {
  return s.replace(/\[([^\]]+)\]/g, "$1");
}

function kimlik(s: string): string {
  let h = 0;
  for (const c of s) h = (h * 31 + c.charCodeAt(0)) | 0;
  return "d" + (h >>> 0).toString(36);
}

function Sekil({ k, vurgulu }: { k: YerlesikKutu; vurgulu: boolean }) {
  const tur = k.tur ?? "sunucu";
  const renk = vurgulu ? "var(--signal)" : RENK[tur];
  const x = k.cx - k.w / 2;
  const y = k.cy - k.h / 2;
  const fill = vurgulu ? "var(--tint)" : "var(--ground)";
  const stroke = { stroke: renk, strokeWidth: vurgulu ? 1.8 : 1.2, fill };
  if (tur === "veri") {
    // A cylinder: the usual picture of a database.
    const ry = 7;
    return (
      <g>
        <path
          d={`M${x},${y + ry} a${k.w / 2},${ry} 0 0 1 ${k.w},0 v${k.h - 2 * ry} a${k.w / 2},${ry} 0 0 1 ${-k.w},0 z`}
          style={stroke}
        />
        <path d={`M${x},${y + ry} a${k.w / 2},${ry} 0 0 0 ${k.w},0`} style={{ ...stroke, fill: "none" }} />
      </g>
    );
  }
  return (
    <g>
      <rect
        x={x}
        y={y}
        width={k.w}
        height={k.h}
        rx={tur === "istemci" ? 18 : 6}
        style={{ ...stroke, strokeDasharray: tur === "dis" ? "5 4" : undefined }}
      />
      {tur === "kuyruk" &&
        [1, 2, 3].map((i) => (
          <line key={i} x1={x + k.w - i * 9} y1={y + 6} x2={x + k.w - i * 9} y2={y + k.h - 6} style={{ stroke: renk, strokeWidth: 1 }} />
        ))}
    </g>
  );
}

export function Diyagram({
  baslik,
  ipucu,
  aciklama,
  kutular,
  oklar,
  gruplar,
  vurgu = [],
}: DiyagramGirdisi & { baslik: string; ipucu?: string; aciklama?: string; vurgu?: string[] }) {
  const y = yerlesim({ kutular, oklar, gruplar });
  const ok = kimlik(duz(baslik));
  const pay = 8;
  return (
    <figure className="not-prose bg-grid my-8 rounded-lg border border-rule bg-raised p-5">
      <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
        <div className="font-mono text-[11px] tracking-[0.18em] text-signal uppercase">▣ {ingilizce(baslik)}</div>
        {ipucu && <div className="font-mono text-[10.5px] tracking-[0.12em] text-muted uppercase">{ingilizce(ipucu)}</div>}
      </div>
      <svg
        data-pagefind-ignore
        role="img"
        aria-label={duz(baslik)}
        viewBox={`${-pay} ${-pay} ${y.genislik + 2 * pay} ${y.yukseklik + 2 * pay}`}
        className="mx-auto block h-auto w-full"
        style={{ maxWidth: y.genislik + 2 * pay }}
      >
        <defs>
          <marker id={ok} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M0,0 L10,5 L0,10 z" style={{ fill: "var(--muted)" }} />
          </marker>
        </defs>

        {y.gruplar.map((g) => (
          <g key={g.ad}>
            <rect x={g.x} y={g.y} width={g.w} height={g.h} rx={10} style={{ fill: "none", stroke: "var(--rule-strong)", strokeDasharray: "4 4" }} />
            <text x={g.x + 10} y={g.y + 16} className="font-mono" style={{ fill: "var(--muted)", fontSize: 10.5, letterSpacing: "0.08em" }}>
              {g.ad}
            </text>
          </g>
        ))}

        {y.oklar.map((o) => (
          <g key={`${o.den}-${o.e}`}>
            <line
              x1={o.x1}
              y1={o.y1}
              x2={o.x2}
              y2={o.y2}
              markerEnd={`url(#${ok})`}
              markerStart={o.cift ? `url(#${ok})` : undefined}
              style={{ stroke: "var(--muted)", strokeWidth: 1.3, strokeDasharray: o.kesikli ? "5 4" : undefined }}
            />
            {o.etiket && (
              <text
                x={(o.x1 + o.x2) / 2}
                y={(o.y1 + o.y2) / 2 - 6}
                textAnchor="middle"
                className="font-mono"
                paintOrder="stroke"
                style={{ fill: "var(--pale)", stroke: "var(--raised)", strokeWidth: 5, fontSize: 11 }}
              >
                {o.etiket}
              </text>
            )}
          </g>
        ))}

        {y.kutular.map((k) => (
          <g key={k.id}>
            <Sekil k={k} vurgulu={vurgu.includes(k.id)} />
            <text x={k.cx} y={k.alt ? k.cy - 2 : k.cy + 5} textAnchor="middle" style={{ fill: "var(--pale)", fontSize: 14 }}>
              {k.ad}
            </text>
            {k.alt && (
              <text x={k.cx} y={k.cy + 15} textAnchor="middle" className="font-mono" style={{ fill: "var(--muted)", fontSize: 10.5 }}>
                {k.alt}
              </text>
            )}
          </g>
        ))}
      </svg>
      {aciklama && <figcaption className="mt-4 text-[13.5px] leading-relaxed text-muted">{aciklama}</figcaption>}
    </figure>
  );
}
