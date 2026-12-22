import type { ReactNode } from "react";

// Labels are uppercased by CSS with lang="tr", which turns an English "i" into "İ".
// So English words in a label are written in capitals in the source (JUNIOR),
// and a free-form title is shown as written.
function Box({
  label,
  title,
  icon,
  tone,
  children,
}: {
  label: ReactNode;
  title?: string;
  icon: string;
  tone: "signal" | "pale" | "red" | "blue" | "green" | "purple";
  children: ReactNode;
}) {
  const tones = {
    signal: "border-signal/45 bg-tint",
    pale: "border-rule bg-raised",
    red: "border-danger/40 bg-danger/5",
    blue: "border-kutu-mavi/45 bg-kutu-mavi/6",
    green: "border-tk-string/33 bg-tk-string/4",
    purple: "border-kutu-mor/45 bg-kutu-mor/6",
  } as const;
  const labelTone = {
    signal: "text-signal",
    pale: "text-muted",
    red: "text-danger",
    blue: "text-kutu-mavi",
    green: "text-tk-string",
    purple: "text-kutu-mor",
  } as const;
  return (
    <aside className={`my-8 rounded-lg border p-5 ${tones[tone]}`}>
      <div className={`mb-2 font-mono text-[11px] ${labelTone[tone]}`}>
        <span className="tracking-[0.18em] uppercase">
          {icon} {label}
        </span>
        {title && <span className="ml-2 text-[12.5px] text-pale">{title}</span>}
      </div>
      <div className="prose-lesson text-[1rem] [&>*+*]:mt-3">{children}</div>
    </aside>
  );
}

/** A real-life situation that opens a topic. */
export const Senaryo = ({ children }: { children: ReactNode }) => (
  <Box label="Senaryo" icon="◆" tone="pale">
    {children}
  </Box>
);

/** An analogy or picture to hold in your head. */
export const Zihin = ({ children, title }: { children: ReactNode; title?: string }) => (
  <Box label="Zihnindeki resim" title={title} icon="◎" tone="purple">
    {children}
  </Box>
);

/** Where the idea matters in a real system. */
export const NedenOnemli = ({ children }: { children: ReactNode }) => (
  <Box label="Neden önemli" icon="↯" tone="pale">
    {children}
  </Box>
);

/** A trade-off: what you gain, what you give, when you choose it (usually a table). */
export const Takas = ({ children, title }: { children: ReactNode; title?: string }) => (
  <Box label="Takas" title={title} icon="⇄" tone="blue">
    {children}
  </Box>
);

/** A back-of-the-envelope estimate, step by step. */
export const Hesap = ({ children, title }: { children: ReactNode; title?: string }) => (
  <Box label="Kabaca hesap" title={title} icon="∑" tone="green">
    {children}
  </Box>
);

/** A common mistake. */
export const Tuzak = ({ children }: { children: ReactNode }) => (
  <Box label="Tuzak" icon="⚠" tone="red">
    {children}
  </Box>
);

/** What to remember. */
export const Ozet = ({ children }: { children: ReactNode }) => (
  <Box label="Akılda kalsın" icon="✱" tone="signal">
    {children}
  </Box>
);

/** A sentence you can say in an interview, by level. */
const SEVIYE = { junior: "JUNIOR", mid: "MID", senior: "SENIOR" } as const;
export const Mulakat = ({ seviye, children }: { seviye?: keyof typeof SEVIYE; children: ReactNode }) => (
  <Box label={seviye ? <>Mülakatta · {SEVIYE[seviye]}</> : "Mülakatta"} icon="🎤" tone="pale">
    {children}
  </Box>
);

/** A question with a hidden answer. */
export function KendiniSina({ soru, children }: { soru: string; children: ReactNode }) {
  return (
    <aside className="my-8 rounded-lg border border-rule bg-raised p-5">
      <div className="mb-2 font-mono text-[11px] text-signal">
        <span className="tracking-[0.18em] uppercase">? Kendini sına</span>
      </div>
      <p className="text-[1.02rem] leading-relaxed text-pale">{soru}</p>
      <details className="group mt-3">
        <summary className="cursor-pointer list-none font-mono text-[11px] tracking-[0.14em] text-muted uppercase select-none hover:text-pale">
          <span className="mr-1.5 inline-block transition-transform group-open:rotate-90">▸</span>Cevabı göster
        </summary>
        <div className="prose-lesson mt-3 border-t border-rule pt-3 text-[1rem] [&>*+*]:mt-3">{children}</div>
      </details>
    </aside>
  );
}

/** A deep-dive block: goes one step beyond the main explanation. */
export function Derin({ title, children }: { title?: string; children: ReactNode }) {
  return (
    <aside className="my-8 rounded-lg border border-dashed border-rule bg-raised/60 p-5">
      <div className="mb-2 font-mono text-[11px] text-signal">
        <span className="tracking-[0.18em] uppercase">⌁ Derine in</span>
        {title && <span className="ml-2 text-[12.5px] text-pale">{title}</span>}
      </div>
      <div className="prose-lesson text-[0.98rem] [&>*+*]:mt-3">{children}</div>
    </aside>
  );
}
