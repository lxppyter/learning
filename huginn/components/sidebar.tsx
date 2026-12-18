"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ASAMALAR, dersAdresi } from "@/lib/mufredat";
import { SeviyeNoktasi } from "./seviye-rozeti";

// "/temeller/dns/" → "temeller": the stage holding the page.
const stageOf = (path: string) => {
  const slug = path.split("/").filter(Boolean)[0];
  return ASAMALAR.some((a) => a.slug === slug) ? slug : null;
};

// Scrolls the menu's own scroll box so the current page sits in the middle.
function centerActive(nav: HTMLElement | null) {
  const link = nav?.querySelector<HTMLElement>("[data-active]");
  if (!nav || !link) return;
  let box: HTMLElement | null = nav.parentElement;
  while (box && getComputedStyle(box).overflowY !== "auto") box = box.parentElement;
  if (!box || box.clientHeight === 0) return;
  const b = box.getBoundingClientRect();
  const l = link.getBoundingClientRect();
  if (l.top >= b.top + 40 && l.bottom <= b.bottom - 40) return; // already in view
  box.scrollTop += l.top - b.top - (b.height - l.height) / 2;
}

/**
 * The stage menu. Each stage folds open to show its lessons; the stage of the
 * current page starts open, and the menu scrolls to the current page whenever
 * it is shown. Lessons not written yet are listed, dimmed and without a link.
 * written: "temeller/dns" for every lesson page that exists.
 */
export function Sidebar({ written }: { written: string[] }) {
  const path = usePathname();
  const current = stageOf(path);
  const done = new Set(written);
  const [open, setOpen] = useState<Set<string>>(() => new Set(current ? [current] : []));
  const nav = useRef<HTMLElement>(null);

  // Moving to a page in another stage opens that stage too.
  const [lastCurrent, setLastCurrent] = useState(current);
  if (current !== lastCurrent) {
    setLastCurrent(current);
    if (current && !open.has(current)) setOpen(new Set(open).add(current));
  }
  useEffect(() => {
    setTimeout(() => centerActive(nav.current), 0);
  }, [current, path]);

  // The wide-screen sidebar is hidden and shown with <html data-sidebar>;
  // a hidden box loses its scroll position, so center again when it returns.
  useEffect(() => {
    const html = document.documentElement;
    const obs = new MutationObserver(() => {
      if (html.dataset.sidebar !== "closed") setTimeout(() => centerActive(nav.current), 0);
    });
    obs.observe(html, { attributes: true, attributeFilter: ["data-sidebar"] });
    return () => obs.disconnect();
  }, []);

  const toggle = (slug: string) =>
    setOpen((s) => {
      const next = new Set(s);
      if (next.has(slug)) next.delete(slug);
      else next.add(slug);
      return next;
    });

  return (
    <nav ref={nav} className="space-y-4 text-sm">
      <div className="flex items-center gap-3 pt-5 font-mono text-[10px] tracking-[0.12em] text-muted uppercase" title="Her dersin seviyesi">
        <span lang="en" className="flex items-center gap-1.5"><span className="level-dot level-junior" /> Junior</span>
        <span lang="en" className="flex items-center gap-1.5"><span className="level-dot level-mid" /> Mid</span>
        <span lang="en" className="flex items-center gap-1.5"><span className="level-dot level-senior" /> Senior</span>
      </div>
      <div>
        {/* The heading stays at the top while the stages scroll under it. */}
        <div className="sticky top-0 z-10 mb-1 bg-ground pt-5 pb-2 font-mono text-[10.5px] tracking-[0.2em] uppercase text-muted">
          Yol · {ASAMALAR.length} aşama
        </div>
        <ul className="space-y-0.5">
          {ASAMALAR.map((asama, i) => {
            const isOpen = open.has(asama.slug);
            return (
              <li key={asama.slug}>
                <button
                  type="button"
                  onClick={() => toggle(asama.slug)}
                  aria-expanded={isOpen}
                  title={asama.ozet}
                  className={`flex w-full gap-2 py-1 text-left hover:text-bright ${
                    current === asama.slug ? "-mx-2 rounded bg-raised-2 px-2 text-bright" : "text-pale"
                  }`}
                >
                  <span className="w-6 shrink-0 text-right font-mono text-[12px] text-signal/80">{i + 1}</span>
                  <span className="flex-1">{asama.baslik}</span>
                  <span aria-hidden className={`mr-1 font-mono text-[11px] text-muted transition-transform ${isOpen ? "rotate-90" : ""}`}>
                    ›
                  </span>
                </button>
                {isOpen && (
                  <ul className="mb-2 ml-8 border-l border-rule">
                    {asama.dersler.map((ders, j) => {
                      const href = dersAdresi(asama.slug, ders.slug);
                      const active = path === href || path === href.slice(0, -1);
                      const no = `${i + 1}.${j + 1}`;
                      return (
                        <li key={ders.slug}>
                          {done.has(`${asama.slug}/${ders.slug}`) ? (
                            <Link
                              href={href}
                              data-active={active || undefined}
                              aria-current={active ? "page" : undefined}
                              className={`-ml-px flex items-baseline gap-2 border-l py-1 pl-3 ${
                                active ? "border-rose text-pale" : "border-transparent text-muted hover:text-pale"
                              }`}
                            >
                              <span className="flex-1">
                                <span className="font-mono text-[11px] text-muted">{no}</span> {ders.baslik}
                              </span>
                              <span className="mr-1 self-center leading-none">
                                <SeviyeNoktasi seviye={ders.seviye} />
                              </span>
                            </Link>
                          ) : (
                            <span className="block py-1 pl-3 text-muted/50">
                              <span className="font-mono text-[11px]">{no}</span> {ders.baslik}
                            </span>
                          )}
                        </li>
                      );
                    })}
                  </ul>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );
}
