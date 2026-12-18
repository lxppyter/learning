import Link from "next/link";
import { readdirSync, statSync, existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { PROJECTS, checkFileIds, checkProjects, levelCounts, projectHref } from "@/lib/projects";
import { LevelBadge } from "@/components/level-badge";
import { ProjeIlerleme } from "@/components/project-nav";

export const metadata = {
  title: "Projeler",
  description:
    "Muninn'de öğrendiklerini gerçek bir sistemde birleştiren uygulamalı projeler: Docker kurulumundan sonuca kadar, ipucu, tam çözüm ve gerçek çıktılarla.",
};

// "atlas-commerce/kurulum" for every app/projeler/<project>/<task>/page.mdx.
function taskPagesOnDisk(): string[] {
  const root = join(process.cwd(), "app", "projeler");
  const dirs = (d: string) => readdirSync(d).filter((n) => statSync(join(d, n)).isDirectory());
  return dirs(root).flatMap((p) =>
    dirs(join(root, p))
      .filter((t) => existsSync(join(root, p, t, "page.mdx")))
      .map((t) => `${p}/${t}`),
  );
}

export default function ProjectsPage() {
  // Fails the build when a task has no page, a page has no task, or a page shows a file twice.
  const pages = taskPagesOnDisk();
  checkProjects(pages);
  checkFileIds(pages.map((page) => ({ page, source: readFileSync(join(process.cwd(), "app", "projeler", page, "page.mdx"), "utf8") })));
  return (
    <div className="mx-auto max-w-5xl px-6 py-14 md:px-10 xl:px-12">
      <div className="font-mono text-[11px] tracking-[0.2em] text-signal uppercase">Projeler</div>
      <h1 className="mt-5 font-serif text-5xl leading-[1.05] text-pale md:text-6xl">
        Okuduğunu kur, <span className="font-accent text-muted">kırılınca düzelt.</span>
      </h1>
      <p className="mt-6 max-w-2xl text-[1.08rem] leading-relaxed text-prose">
        Her proje gerçek bir sistemi adım adım kurar. Her görevde önce kendin dene: takılırsan ipucunu aç, yine
        olmazsa tam çözüme bak. Sonucunu, Muninn&apos;in aynı komutlarla gerçek bir PostgreSQL 19 sunucusunda aldığı
        çıktıyla karşılaştır. Gereken tek şey Docker Desktop ve PowerShell.
      </p>
      <ul className="mt-10 grid gap-5">
        {PROJECTS.map((p) => {
          const counts = levelCounts(p);
          return (
            <li key={p.slug}>
              <Link href={projectHref(p.slug)} className="block rounded-lg border border-rule bg-raised p-6 no-underline hover:border-signal">
                <div className="flex flex-wrap items-baseline justify-between gap-3">
                  <h2 className="font-serif text-3xl text-pale">{p.title}</h2>
                  <ProjeIlerleme proje={p.slug} />
                </div>
                <p className="mt-3 max-w-3xl text-prose">{p.summary}</p>
                <div className="mt-4 flex flex-wrap items-center gap-3 font-mono text-[11px] text-muted">
                  <span>{p.tasks.length} görev</span>
                  {(["junior", "mid", "senior"] as const).filter((l) => counts[l]).map((l) => (
                    <span key={l} className="flex items-center gap-1.5">
                      {counts[l]} <LevelBadge level={l} size="sm" />
                    </span>
                  ))}
                  <span>· {p.duration}</span>
                </div>
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
