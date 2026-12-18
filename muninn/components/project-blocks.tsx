import Link from "next/link";
import type { ReactNode } from "react";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { PROJECTS, findTask, givenFiles, levelCounts, projectHref } from "@/lib/projects";
import { findSection, sectionHref } from "@/lib/toc";
import { projectStep } from "@/lib/project-outputs";
import { CommandFigure } from "./command-example";
import { CopyButton } from "./copy-button";
import { LevelBadge } from "./level-badge";

// Blocks of a project task page, in the order a page uses them:
// GorevBaslik, Gorev, Dosyalar, Ipucu…, Cozum (Dosya, Adim), Kontrol, Kirilirsa.

/** Title block of a task page. */
export function GorevBaslik({ proje, gorev, lead }: { proje: string; gorev: string; lead?: string }) {
  const { project, task, index } = findTask(proje, gorev);
  return (
    <header className="not-prose mb-10 border-b border-rule pb-8">
      <div data-pagefind-ignore className="font-mono text-[11px] tracking-[0.18em] text-muted uppercase">
        <Link href="/projeler/" className="hover:text-pale">Projeler</Link> <span className="text-signal">/</span>{" "}
        <Link href={projectHref(project.slug)} className="hover:text-pale">{project.title}</Link>{" "}
        <span className="text-signal">/</span> Görev {index + 1} / {project.tasks.length}
      </div>
      <h1 className="mt-5 font-serif text-5xl leading-[1.05] text-pale">{task.title}</h1>
      {lead && <p className="mt-6 max-w-2xl text-[1.12rem] leading-relaxed text-prose">{lead}</p>}
      <div className="mt-6 flex flex-wrap items-center gap-3">
        <LevelBadge level={task.level} />
      </div>
    </header>
  );
}

/** What to do, and how the reader knows it is done. */
export function Gorev({ olcut, children }: { olcut: string; children: ReactNode }) {
  return (
    <section className="my-8 rounded-lg border border-signal/45 bg-tint p-5">
      <div className="mb-2 font-mono text-[11px] tracking-[0.18em] text-signal uppercase">◆ Görev</div>
      <div className="prose-lesson text-[1rem] [&>*+*]:mt-3">{children}</div>
      <p className="mt-4 border-t border-rule pt-3 text-[0.98rem] text-pale">
        <span className="font-mono text-[11px] tracking-[0.18em] text-muted uppercase">Kabul ölçütü · </span>
        {olcut}
      </p>
    </section>
  );
}

/** Ready files (open, copyable) and the files the reader writes (names only). */
export function Dosyalar({ proje, gorev }: { proje: string; gorev: string }) {
  const { project, task, index } = findTask(proje, gorev);
  const given = givenFiles(project, index);
  return (
    <section className="not-prose my-8 grid gap-4 md:grid-cols-2">
      <div className="rounded-lg border border-rule bg-raised p-4">
        <div className="mb-2 font-mono text-[11px] tracking-[0.18em] text-muted uppercase">Verilen dosyalar</div>
        {given.length ? (
          <ul className="space-y-1 font-mono text-[13px] text-pale">
            {given.map((f) => (
              <li key={f}>
                <a href={`#dosya-${f}`} className="hover:text-signal">{f}</a>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-[0.95rem] text-muted">Bu görevde hazır dosya yok.</p>
        )}
      </div>
      <div className="rounded-lg border border-signal/45 p-4">
        <div className="mb-2 font-mono text-[11px] tracking-[0.18em] text-signal uppercase">Yazacağın dosyalar</div>
        {task.write.length ? (
          <ul className="space-y-1 font-mono text-[13px] text-pale">
            {task.write.map((f) => <li key={f}>{f}</li>)}
          </ul>
        ) : (
          <p className="text-[0.95rem] text-muted">Bu görevde dosya yazmayacaksın; komutları çalıştıracaksın.</p>
        )}
      </div>
      {given.length > 0 && (
        <div className="md:col-span-2">
          {given.map((f) => <Dosya key={f} proje={proje} yol={f} />)}
        </div>
      )}
    </section>
  );
}

function Fold({ label, tone, children }: { label: string; tone: "pale" | "signal"; children: ReactNode }) {
  return (
    <details className={`group my-4 rounded-lg border ${tone === "signal" ? "border-signal/45" : "border-rule"} bg-raised`}>
      <summary className="cursor-pointer list-none px-5 py-3 font-mono text-[11px] tracking-[0.18em] text-muted uppercase select-none hover:text-pale">
        <span className="mr-2 inline-block transition-transform group-open:rotate-90">▸</span>
        {label} <span className="ml-2 tracking-normal normal-case group-open:hidden">(açmak için tıkla)</span>
      </summary>
      <div className="prose-lesson border-t border-rule px-5 py-4 text-[1rem] [&>*+*]:mt-3">{children}</div>
    </details>
  );
}

/** A closed hint. */
export function Ipucu({ no, children }: { no: number; children: ReactNode }) {
  return <Fold label={`İpucu ${no}`} tone="pale">{children}</Fold>;
}

/** The closed full solution. */
export function Cozum({ children }: { children: ReactNode }) {
  return <Fold label="Çözüm" tone="signal">{children}</Fold>;
}

/** A project file, read from projects/<proje>/<yol> at build time. */
export function Dosya({ proje, yol }: { proje: string; yol: string }) {
  const text = readFileSync(join(process.cwd(), "projects", proje, yol), "utf8").replace(/\r\n/g, "\n").trimEnd();
  return (
    <figure id={`dosya-${yol}`} className="not-prose my-5 overflow-hidden rounded-lg border border-rule bg-raised">
      <div className="flex items-center justify-between border-b border-rule px-4 py-2.5 font-mono text-[12px] text-pale">
        <span>
          <span className="text-signal">▤</span> {yol}
        </span>
        <CopyButton text={text + "\n"} />
      </div>
      <pre className="overflow-x-auto bg-code px-4 py-3 font-mono text-[12.5px] leading-relaxed text-pale">{text}</pre>
    </figure>
  );
}

/** A solution step: the command and its real output. */
export function Adim({ proje, id, title, caption }: { proje: string; id: string; title?: string; caption?: string }) {
  const s = projectStep(proje, id);
  return <CommandFigure command={s.command} output={s.output} exitCode={s.exitCode} title={title} caption={caption} />;
}

/** The check the reader runs, next to the output Muninn really got. */
export function Kontrol({ proje, id, title, caption }: { proje: string; id: string; title?: string; caption?: string }) {
  const s = projectStep(proje, id);
  return (
    <CommandFigure
      label="Kontrol et"
      title={title ?? "Muninn'in gerçek çıktısı; seninki de böyle görünmeli"}
      command={s.command}
      output={s.output}
      exitCode={s.exitCode}
      caption={caption}
    />
  );
}

/** Common errors and what causes them. */
export function Kirilirsa({ children }: { children: ReactNode }) {
  return (
    <aside className="my-8 rounded-lg border border-tk-qident/33 bg-tk-qident/4 p-5">
      <div className="mb-2 font-mono text-[11px] tracking-[0.18em] text-tk-qident uppercase">⚠ Kırılırsa</div>
      <div className="prose-lesson text-[1rem] [&>*+*]:mt-3">{children}</div>
    </aside>
  );
}

/** Title block of a project page. */
export function ProjeBaslik({ proje }: { proje: string }) {
  const project = PROJECTS.find((p) => p.slug === proje);
  if (!project) throw new Error(`Bilinmeyen proje: ${proje}`);
  const counts = levelCounts(project);
  return (
    <header className="not-prose mb-10 border-b border-rule pb-8">
      <div data-pagefind-ignore className="font-mono text-[11px] tracking-[0.18em] text-muted uppercase">
        <Link href="/projeler/" className="hover:text-pale">Projeler</Link> <span className="text-signal">/</span> Uygulamalı proje
      </div>
      <h1 className="mt-5 font-serif text-5xl leading-[1.05] text-pale md:text-6xl">{project.title}</h1>
      <p className="mt-6 max-w-2xl text-[1.12rem] leading-relaxed text-prose">{project.summary}</p>
      <div data-pagefind-ignore className="mt-6 flex flex-wrap items-center gap-3 font-mono text-[11px] tracking-[0.14em] text-muted uppercase">
        <span className="rounded border border-rule px-3 py-1.5">{project.tasks.length} görev</span>
        {(["junior", "mid", "senior"] as const).filter((l) => counts[l]).map((l) => (
          <span key={l} className="flex items-center gap-2 rounded border border-rule px-3 py-1.5">
            {counts[l]} <LevelBadge level={l} size="sm" />
          </span>
        ))}
        <span className="rounded border border-rule px-3 py-1.5 tracking-normal normal-case">{project.duration}</span>
      </div>
    </header>
  );
}

/** Muninn lessons to read before starting the project. */
export function OnceOku({ proje }: { proje: string }) {
  const project = PROJECTS.find((p) => p.slug === proje)!;
  return (
    <ul className="not-prose my-6 grid gap-2 sm:grid-cols-2">
      {project.lessons.map((id) => {
        const f = findSection(id);
        if (!f) throw new Error(`${proje}: bilinmeyen ders ${id}`);
        return (
          <li key={id}>
            <Link href={sectionHref(id)} className="flex items-center gap-3 rounded border border-rule bg-raised px-3 py-2 text-pale no-underline hover:border-signal">
              <span className="font-mono text-[12px] text-rose">{id}</span>
              <span className="flex-1">{f.section.tr}</span>
              <LevelBadge id={id} size="sm" />
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
