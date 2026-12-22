import Link from "next/link";
import { BookMarked, Github } from "lucide-react";
import { HoverCard, HoverCardContent, HoverCardTrigger } from "@/components/ui/hover-card";
import {
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";
import { MobileMenu, TopicMenu } from "@/components/topic-menus";
import { CATEGORIES, topics } from "@/lib/content";

const GROUPS = CATEGORIES.map((c) => ({
  name: c.plural,
  topics: topics.filter((t) => t.category === c.name).map(({ id, title }) => ({ id, title })),
}));

const PLANS = [
  { href: "https://leetcode.com/studyplan/leetcode-75/", label: "LeetCode 75" },
  { href: "https://leetcode.com/studyplan/top-interview-150/", label: "Top Interview 150" },
  { href: "https://leetcode.com/studyplan/top-100-liked/", label: "Top 100 Liked" },
];

function Eye() {
  return (
    <svg viewBox="0 0 64 64" className="h-7 w-7" aria-hidden>
      <path d="M6 32C14 19 22 13 32 13s18 6 26 19C50 45 42 51 32 51S14 45 6 32Z" fill="none" stroke="#d8a37b" strokeWidth="4.5" />
      <circle cx="32" cy="32" r="9" fill="#d8a37b" />
      <circle cx="32" cy="32" r="3.5" fill="#160a13" />
    </svg>
  );
}

export function Navbar() {
  return (
    <nav className="sticky top-0 z-50 border-b border-border bg-background/90 backdrop-blur">
      <div className="mx-auto max-w-6xl xl:max-w-[92rem] px-5 xl:px-8 relative flex h-16 items-center justify-between">
        <Link href="/" className="flex items-center gap-2.5">
          <Eye />
          <span className="font-heading text-lg sm:text-xl font-semibold tracking-tight">Argus Panoptes</span>
        </Link>

        <div className="hidden md:flex items-center gap-6 text-sm">
          <TopicMenu groups={GROUPS} />
          <Link href="/rehber/" className="text-muted-foreground hover:text-foreground">
            Hangi yöntem?
          </Link>
          <HoverCard openDelay={150}>
            <HoverCardTrigger asChild>
              <button className="text-muted-foreground hover:text-foreground">Çalışma planları</button>
            </HoverCardTrigger>
            <HoverCardContent className="w-64">
              <p className="text-xs text-muted-foreground mb-3">Konuları bitirince LeetCode&apos;un planlarıyla pekiştir.</p>
              <div className="flex flex-col gap-2">
                {PLANS.map((p) => (
                  <a key={p.href} href={p.href} target="_blank" rel="noreferrer" className="flex items-center gap-2 text-sm hover:text-salmon">
                    <BookMarked className="w-4 h-4 text-salmon" /> {p.label}
                  </a>
                ))}
              </div>
            </HoverCardContent>
          </HoverCard>
          <a href="https://github.com/lxppyter/learning/tree/main/argus-panoptes" target="_blank" rel="noreferrer" aria-label="GitHub" className="text-muted-foreground hover:text-foreground">
            <Github className="w-5 h-5" />
          </a>
        </div>

        <div className="md:hidden">
          <MobileMenu groups={GROUPS}>
              <DropdownMenuItem asChild>
                <Link href="/rehber/" className="py-2.5 font-medium">
                  Hangi yöntem?
                </Link>
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuLabel>Çalışma planları</DropdownMenuLabel>
              {PLANS.map((p) => (
                <DropdownMenuItem key={p.href} asChild>
                  <a href={p.href} target="_blank" rel="noreferrer" className="flex items-center gap-2">
                    <BookMarked className="w-4 h-4 text-salmon" /> {p.label}
                  </a>
                </DropdownMenuItem>
              ))}
              <DropdownMenuSeparator />
              <DropdownMenuItem asChild>
                <a href="https://github.com/lxppyter/learning/tree/main/argus-panoptes" target="_blank" rel="noreferrer" className="flex items-center gap-2">
                  <Github className="w-4 h-4" /> GitHub
                </a>
              </DropdownMenuItem>
          </MobileMenu>
        </div>
      </div>
    </nav>
  );
}
