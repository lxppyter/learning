"use client";

import { usePathname } from "next/navigation";
import { Flag } from "lucide-react";

/** Opens a new GitHub issue that already names the page the reader came from. */
export function ReportError() {
  const page = `https://lxppyter.github.io/learning/argus-panoptes${usePathname()}`;
  const params = new URLSearchParams({
    title: "Hata bildirimi: Argus Panoptes",
    body: `Sayfa: ${page}\n\nYanlış olan ne, doğrusu ne olmalı?\n\n`,
  });
  return (
    <a
      href={`https://github.com/lxppyter/learning/issues/new?${params}`}
      target="_blank"
      rel="noreferrer"
      className="inline-flex items-center gap-2 hover:text-salmon"
    >
      <Flag className="w-4 h-4" aria-hidden="true" /> Hata bildir
    </a>
  );
}
