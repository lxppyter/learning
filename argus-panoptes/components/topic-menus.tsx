"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu } from "lucide-react";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";

/** The topics of one category, in learning order. */
export interface TopicGroup {
  name: string;
  topics: { id: string; title: string }[];
}

const href = (id: string) => `/topics/${id}/`;
const useIsCurrent = () => {
  const path = usePathname();
  return (id: string) => path.replace(/\/$/, "") === `/topics/${id}`;
};

/** Desktop: every topic in a panel under the navbar, opened by hover, click or keyboard. */
export function TopicMenu({ groups }: { groups: TopicGroup[] }) {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const isCurrent = useIsCurrent();

  // A short delay keeps the panel from flickering when the mouse passes by.
  const later = (value: boolean, ms: number) => {
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setOpen(value), ms);
  };

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      button.current?.focus();
    };
    const onPointer = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [open]);

  return (
    <div
      ref={root}
      className="flex h-16 items-center"
      onPointerEnter={(e) => e.pointerType === "mouse" && later(true, 100)}
      onPointerLeave={(e) => e.pointerType === "mouse" && later(false, 200)}
      onBlur={(e) => e.relatedTarget && !e.currentTarget.contains(e.relatedTarget) && setOpen(false)}
    >
      <button
        ref={button}
        aria-expanded={open}
        aria-controls="konu-menusu"
        onClick={() => {
          clearTimeout(timer.current);
          setOpen((o) => !o);
        }}
        className={cn("flex items-center gap-1 hover:text-foreground", open ? "text-foreground" : "text-muted-foreground")}
      >
        Konular <ChevronDown className={cn("w-3.5 h-3.5 transition-transform", open && "rotate-180")} />
      </button>
      {open && (
        <div
          id="konu-menusu"
          className="absolute inset-x-5 xl:inset-x-8 top-full max-h-[calc(100vh-5rem)] overflow-y-auto rounded-b-xl border border-t-0 border-border bg-popover p-6 shadow-xl grid grid-cols-4 gap-6 lg:grid-cols-[1fr_2fr_2fr_2fr]"
        >
          {groups.map((g) => (
            <section key={g.name}>
              <h2 className="mb-3 font-heading text-base font-semibold text-salmon">{g.name}</h2>
              <ul className={cn("gap-4", g.topics.length > 10 && "lg:columns-2")}>
                {g.topics.map((t) => (
                  <li key={t.id} className="break-inside-avoid">
                    <Link
                      href={href(t.id)}
                      aria-current={isCurrent(t.id) ? "page" : undefined}
                      onClick={() => setOpen(false)}
                      className={cn(
                        "block rounded-md px-2 py-1.5 -mx-2 leading-snug hover:bg-secondary hover:text-foreground",
                        isCurrent(t.id) ? "text-salmon" : "text-muted-foreground",
                      )}
                    >
                      {t.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      )}
    </div>
  );
}

/** Mobile: the same topics in the hamburger menu, one open category at a time. */
export function MobileMenu({ groups, children }: { groups: TopicGroup[]; children: React.ReactNode }) {
  const [shown, setShown] = useState<string | null>(null);
  const isCurrent = useIsCurrent();
  return (
    <DropdownMenu onOpenChange={(o) => o && setShown(groups.find((g) => g.topics.some((t) => isCurrent(t.id)))?.name ?? null)}>
      <DropdownMenuTrigger asChild>
        <button aria-label="Menü" className="p-2 rounded-md hover:bg-secondary">
          <Menu className="w-5 h-5" />
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-72 max-h-[calc(100svh-5rem)] overflow-y-auto">
        {groups.map((g) => (
          <div key={g.name} role="group" aria-label={g.name}>
            <DropdownMenuItem
              aria-expanded={shown === g.name}
              onSelect={(e) => {
                e.preventDefault(); // keep the menu open
                setShown(shown === g.name ? null : g.name);
              }}
              className="justify-between py-2.5 font-medium"
            >
              {g.name} <ChevronDown className={cn("w-4 h-4 transition-transform", shown === g.name && "rotate-180")} />
            </DropdownMenuItem>
            {shown === g.name &&
              g.topics.map((t) => (
                <DropdownMenuItem key={t.id} asChild>
                  <Link
                    href={href(t.id)}
                    aria-current={isCurrent(t.id) ? "page" : undefined}
                    className={cn("py-2 pl-5", isCurrent(t.id) ? "text-salmon" : "text-muted-foreground")}
                  >
                    {t.title}
                  </Link>
                </DropdownMenuItem>
              ))}
          </div>
        ))}
        {children}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
