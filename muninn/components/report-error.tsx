"use client";

import { usePathname } from "next/navigation";

/** Opens a new GitHub issue that already names the page the reader came from. */
export function ReportError() {
  const page = `https://lxppyter.github.io/learning/muninn${usePathname()}`;
  const params = new URLSearchParams({
    title: "Hata bildirimi: Muninn",
    body: `Sayfa: ${page}\n\nYanlış olan ne, doğrusu ne olmalı?\n\n`,
  });
  return (
    <a
      href={`https://github.com/lxppyter/learning/issues/new?${params}`}
      target="_blank"
      rel="noreferrer"
      lang="tr"
      className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.12em] text-muted uppercase hover:text-signal"
    >
      <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M4 22V4a1 1 0 0 1 .4-.8A6 6 0 0 1 8 2c3 0 5 2 7.333 2q2 0 3.067-.8A1 1 0 0 1 20 4v10a1 1 0 0 1-.4.8A6 6 0 0 1 16 16c-3 0-5-2-8-2a6 6 0 0 0-4 1.528" />
      </svg>
      Hata bildir
    </a>
  );
}

/** The link at the end of every page; the home page has it in its own footer. */
export function ReportErrorLine() {
  if (usePathname() === "/") return null;
  return (
    <div className="mx-auto flex max-w-4xl justify-end px-6 pb-14 md:px-10 xl:px-12">
      <ReportError />
    </div>
  );
}
