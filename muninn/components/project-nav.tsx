"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";
import { PROJECTS, findTask, projectHref } from "@/lib/projects";
import { LevelBadge } from "./level-badge";
import { parseProgress, taskProgress } from "@/lib/progress";

/** The ticked tasks, live; empty on the server. */
export function useTaskProgress(): Set<string> {
  const raw = useSyncExternalStore(taskProgress.on, taskProgress.snapshot, () => "[]");
  return parseProgress(raw);
}

/** "I finished this task" box plus previous / next task links. */
export function GorevGezinti({ proje, gorev }: { proje: string; gorev: string }) {
  const { project, index } = findTask(proje, gorev);
  const id = `${proje}/${gorev}`;
  const done = useTaskProgress().has(id);
  const prev = project.tasks[index - 1];
  const next = project.tasks[index + 1];
  const card = (t: typeof prev, dir: "←" | "→") =>
    t ? (
      <Link href={projectHref(proje, t.slug)} className="block rounded-lg border border-rule bg-raised p-4 no-underline hover:border-signal">
        <div className="font-mono text-[10.5px] tracking-[0.16em] text-muted uppercase">{dir === "←" ? "← Önceki görev" : "Sonraki görev →"}</div>
        <div className="mt-1 font-serif text-lg text-pale">{t.title}</div>
      </Link>
    ) : (
      <Link href={projectHref(proje)} className="block rounded-lg border border-dashed border-rule p-4 no-underline hover:border-signal">
        <div className="font-mono text-[10.5px] tracking-[0.16em] text-muted uppercase">{dir === "←" ? "← Proje" : "Proje →"}</div>
        <div className="mt-1 font-serif text-lg text-pale">{project.title}</div>
      </Link>
    );
  return (
    <nav data-pagefind-ignore className="not-prose mt-16 border-t border-rule pt-8">
      <label className="mb-6 flex cursor-pointer items-center gap-3 rounded-lg border border-rule bg-raised p-4 text-pale hover:border-signal">
        <input type="checkbox" checked={done} onChange={(e) => taskProgress.mark(id, e.target.checked)} className="size-4 accent-current" />
        <span>Bu görevi bitirdim</span>
        <span className="ml-auto font-mono text-[11px] text-muted">yalnızca bu tarayıcıda saklanır</span>
      </label>
      <div className="grid gap-3 sm:grid-cols-2">
        {card(prev, "←")}
        <div className="sm:text-right">{card(next, "→")}</div>
      </div>
    </nav>
  );
}

/** The task list of a project page, with the reader's ticks. */
export function GorevListesi({ proje }: { proje: string }) {
  const project = PROJECTS.find((p) => p.slug === proje)!;
  const done = useTaskProgress();
  return (
    <ol className="not-prose my-6 space-y-2">
      {project.tasks.map((t, i) => {
        const ok = done.has(`${proje}/${t.slug}`);
        return (
          <li key={t.slug}>
            <Link href={projectHref(proje, t.slug)} className="flex items-center gap-4 rounded-lg border border-rule bg-raised px-4 py-3 no-underline hover:border-signal">
              <span className="w-6 font-mono text-[13px] text-signal">{i + 1}</span>
              <span className="flex-1 font-serif text-lg text-pale">{t.title}</span>
              <LevelBadge level={t.level} size="sm" />
              <span className={`w-5 text-center ${ok ? "text-tk-string" : "text-muted/40"}`} title={ok ? "Bitirdin" : "Henüz bitmedi"}>
                {ok ? "✓" : "○"}
              </span>
            </Link>
          </li>
        );
      })}
    </ol>
  );
}

/** "2 / 7 görev bitti" on a project card. */
export function ProjeIlerleme({ proje }: { proje: string }) {
  const project = PROJECTS.find((p) => p.slug === proje)!;
  const done = useTaskProgress();
  const n = project.tasks.filter((t) => done.has(`${proje}/${t.slug}`)).length;
  return (
    <span className="font-mono text-[11px] text-muted">
      {n} / {project.tasks.length} görev bitti
    </span>
  );
}
