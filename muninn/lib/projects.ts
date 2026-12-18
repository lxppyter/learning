// The hands-on projects: each one builds a real system step by step, in
// tasks the reader solves before opening the hints or the solution. Every
// command and output on a task page comes from projects/<project>/tasks.ps1,
// run for real by `npm run projects -- <project>`.
// The build fails (checkProjects, called by app/projeler) if a task has no
// page or a page has no task here.
import type { Level } from "./levels";

export interface ProjectTask {
  slug: string; // "kurulum"
  title: string; // "Kurulum"
  level: Level;
  given: string[]; // ready files shown openly, paths relative to projects/<project>/
  write: string[]; // files the reader writes; the full version is in the solution
}

export interface Project {
  slug: string;
  title: string;
  summary: string;
  outcome: string;
  duration: string;
  lessons: string[]; // Muninn lesson ids to read first
  tasks: ProjectTask[];
}

export const PROJECTS: Project[] = [
  {
    slug: "atlas-commerce",
    title: "Atlas Commerce",
    summary:
      "Üç mağazanın aynı veritabanını paylaştığı bir e-ticaret platformu kur; güvenliğini, yedeğini, hızını ve replikasyonunu ölçerek kanıtla.",
    outcome:
      "Tek komutla kurulan, kiracıları satır güvenliğiyle ayrılmış, geri dönüşü kanıtlanmış, indeksi ölçülerek eklenmiş ve replikasyonu tatbik edilmiş bir PostgreSQL 19 sistemi.",
    duration: "yaklaşık 8 saat",
    lessons: ["18.2", "18.3", "5.5", "5.13", "21.1", "5.10", "25.1", "25.3.1", "25.3.5", "14.1", "11.9", "26.2.5", "26.3", "27.3", "24.1.2"],
    tasks: [
      {
        slug: "kurulum",
        title: "Kurulum",
        level: "junior",
        given: [".env.example", "initdb/10-replication.sh"],
        write: ["compose.yaml"],
      },
      {
        slug: "sema-ve-veri",
        title: "Şema ve veri",
        level: "junior",
        given: [],
        write: ["sql/01_schema.sql", "sql/02_seed.sql"],
      },
      {
        slug: "guvenlik",
        title: "Güvenlik",
        level: "mid",
        given: [],
        write: ["sql/03_roles.sql"],
      },
      {
        slug: "yedekleme-ve-pitr",
        title: "Yedekleme ve PITR",
        level: "mid",
        given: [],
        write: [],
      },
      {
        slug: "performans",
        title: "Performans: önce ölç",
        level: "mid",
        given: ["sql/p95.sh", "sql/q1.sql"],
        write: ["sql/q2.sql", "sql/q3.sql", "sql/q4.sql", "sql/q5.sql", "sql/w1.sql"],
      },
      {
        slug: "replika-ve-failover",
        title: "Replika ve failover",
        level: "senior",
        given: [],
        write: [],
      },
      {
        slug: "uc-ariza",
        title: "Üç arıza, üç postmortem",
        level: "senior",
        given: [],
        write: [],
      },
      {
        slug: "bitti-mi",
        title: "Bitti mi?",
        level: "mid",
        given: [],
        write: [],
      },
    ],
  },
  {
    slug: "migrationguard",
    title: "MigrationGuard",
    summary:
      "Sistem yük altındayken şemayı değiştir: kolon, NOT NULL, indeks, yabancı anahtar, tip ve ad değişikliği; hiçbir işlem düşmesin ve her değişikliğin etkisi ölçülsün.",
    outcome:
      "Kendi yazdığın bir migration aracı, yük altında denenmiş altı güvenli şema değişikliği, kaldığı yerden devam eden bir backfill, denenmiş geri alma betikleri ve hatalı migration'ları yakalayan bir inceleme listesi.",
    duration: "yaklaşık 6 saat",
    lessons: ["13.3", "19.11", "5.8", "5.5", "11.1", "36.4", "37.1", "39.2", "pgbench"],
    tasks: [
      { slug: "kurulum", title: "Kurulum ve temel ölçüm", level: "junior", given: [".env.example", "sql/load.sql"], write: ["compose.yaml", "sql/00_seed.sql"] },
      { slug: "kilit-kuyrugu", title: "Kilit kuyruğu", level: "mid", given: [], write: [] },
      { slug: "migration-araci", title: "Migration aracı", level: "mid", given: [], write: ["migrate.sh", "migrations/000_test.up.sql"] },
      { slug: "kolon-ve-not-null", title: "Kolon ve NOT NULL", level: "mid", given: [], write: ["migrations/001_add_column.up.sql", "migrations/002_not_null.up.sql"] },
      { slug: "indeks-ve-yabanci-anahtar", title: "İndeks ve yabancı anahtar", level: "mid", given: [], write: ["migrations/003_index_concurrently.up.sql", "migrations/004_foreign_key.up.sql"] },
      { slug: "tip-degistirme", title: "Tip değiştirme ve backfill", level: "senior", given: [], write: ["migrations/005a_expand.up.sql", "sql/backfill.sql", "migrations/005b_contract.up.sql"] },
      {
        slug: "ad-ve-geri-alma",
        title: "Ad değiştirme ve geri alma",
        level: "senior",
        given: [],
        write: [
          "migrations/006_rename_via_view.up.sql",
          "migrations/006_rename_via_view.down.sql",
          "migrations/004_foreign_key.down.sql",
          "migrations/003_index_concurrently.down.sql",
          "migrations/001_add_column.down.sql",
        ],
      },
      { slug: "inceleme-listesi", title: "İnceleme listesi", level: "mid", given: ["review.sh"], write: ["evidence/007_kilitsiz.up.sql", "evidence/008_islemde_concurrently.up.sql", "evidence/009_volatile_default.up.sql"] },
      { slug: "bitti-mi", title: "Bitti mi?", level: "mid", given: [], write: [] },
    ],
  },
  {
    slug: "pgpulse",
    title: "pgPulse",
    summary:
      "\"Veritabanı yavaş\" dendiğinde nedenini dakikalar içinde bulan bir teşhis kiti kur: sağlık kontrolleri, geçmiş, teşhis sorguları ve beş arıza tatbikatı.",
    outcome:
      "Gerekçeli eşikleri olan 12 sağlık kontrolü, kendiliğinden biriken bir geçmiş, sırası belli bir teşhis yolu, beş arızanın üretilip bulunduğu tatbikatlar ve bir kapasite tahmini.",
    duration: "yaklaşık 6 saat, ardından 24 saatlik gözlem",
    lessons: ["27.2.2", "27.2.3", "27.3", "F.34", "F.35", "24.1.2", "19.3", "9.18"],
    tasks: [
      { slug: "kurulum", title: "Kurulum", level: "junior", given: [".env.example", "sql/00_seed.sql", "sql/load.sql"], write: ["compose.yaml"] },
      { slug: "saglik-kontrolleri", title: "12 sağlık kontrolü", level: "mid", given: [], write: ["sql/10_health.sql"] },
      { slug: "gecmis", title: "Geçmişi biriktir", level: "mid", given: [], write: ["sql/20_snapshots.sql"] },
      { slug: "teshis-sorgulari", title: "Teşhis sorguları", level: "mid", given: [], write: ["sql/30_diag.sql"] },
      { slug: "baglanti-ve-kilit", title: "Bağlantı tükenmesi ve kilit fırtınası", level: "senior", given: [], write: [] },
      { slug: "sisme-ve-idle", title: "Şişme ve açık bırakılan işlem", level: "senior", given: [], write: [] },
      { slug: "sequence-ve-kapasite", title: "Sequence tükenmesi ve kapasite", level: "mid", given: [], write: [] },
      { slug: "gunluk-rapor", title: "Günlük rapor", level: "mid", given: [], write: [] },
      { slug: "bitti-mi", title: "Bitti mi?", level: "mid", given: [], write: [] },
    ],
  },
  {
    slug: "upgrade-lab",
    title: "Upgrade Lab",
    summary:
      "Yük altındaki bir PostgreSQL 16'yı üç yolla 19'a taşı: pg_dump, pg_upgrade ve logical replication. Her yolda kesintiyi ölç, veriyi doğrula, geri dönüşü prova et.",
    outcome:
      "Üç yükseltme yolunun ölçülmüş kesinti süreleri, her yolda birebir eşleşen doğrulama çıktıları, gerçekten prova edilmiş bir geri dönüş ve kendi ölçümlerinle doldurulmuş bir karar tablosu.",
    duration: "yaklaşık 7 saat",
    lessons: ["18.6", "25.1", "pg_dump", "pg_upgrade", "29.1", "29.2", "29.7", "26.3"],
    tasks: [
      { slug: "kurulum", title: "Kurulum", level: "junior", given: [".env.example", "sql/00_seed.sql", "sql/load.sql"], write: ["compose.yaml", "sql/verify.sql"] },
      { slug: "on-kontrol", title: "Ön kontrol ve yedek", level: "mid", given: [], write: [] },
      { slug: "pg-dump", title: "1. yol: pg_dump", level: "mid", given: [], write: [] },
      { slug: "pg-upgrade-hazirlik", title: "pg_upgrade hazırlığı", level: "mid", given: [], write: ["upgrade/Dockerfile"] },
      { slug: "pg-upgrade", title: "2. yol: pg_upgrade", level: "senior", given: [], write: [] },
      { slug: "geri-donus", title: "Geri dönüş provası", level: "senior", given: [], write: [] },
      { slug: "logical-replication", title: "3. yol: logical replication", level: "senior", given: [], write: [] },
      { slug: "surum-15", title: "15'ten 19'a: --check yükseltmeyi durdurursa", level: "mid", given: ["sql/15_erisim.sql", "sql/15_dogrula.sql"], write: ["sql/15_duzelt.sql"] },
      { slug: "bitti-mi", title: "Bitti mi?", level: "mid", given: [], write: [] },
    ],
  },
  {
    slug: "atlas-hardening",
    title: "Atlas Sertleştirme",
    summary:
      "Atlas Commerce'in veritabanını üretime bir adım daha yaklaştır: bağlantı havuzu, pgBackRest ile yedek ve zamanda geri dönüş, veritabanında iş kuralları ve container içinde süreç, disk ve CPU teşhisi.",
    outcome:
      "Önce ve sonra ölçülmüş bir bağlantı havuzu, pgBackRest ile baştan sona yapılmış bir zamanda geri dönüş, bir trigger ve iki prosedürle korunan iş kuralları ve yük altında bir sorguyu işletim sisteminden bulma becerisi.",
    duration: "yaklaşık 5 saat",
    lessons: ["19.3", "19.4", "25.3.1", "25.3.5", "41.2", "41.9", "41.10", "37.1", "27.2.3"],
    tasks: [
      { slug: "kurulum", title: "Kurulum", level: "junior", given: [".env.example", "sql/01_schema.sql", "sql/02_seed.sql", "sql/03_roles.sql", "sql/q1.sql"], write: ["db/Dockerfile", "compose.yaml"] },
      { slug: "pgbouncer", title: "Bağlantı havuzu: PgBouncer", level: "senior", given: [], write: [] },
      { slug: "pgbackrest", title: "pgBackRest ile yedek ve PITR", level: "senior", given: [], write: ["pgbackrest/pgbackrest.conf"] },
      { slug: "plpgsql", title: "İş kuralı veritabanında", level: "mid", given: [], write: ["sql/10_rules.sql"] },
      { slug: "linux-teshis", title: "Container içinde teşhis", level: "mid", given: [], write: [] },
      { slug: "bitti-mi", title: "Bitti mi?", level: "mid", given: [], write: [] },
    ],
  },
];

export function projectHref(project: string, task?: string): string {
  return task ? `/projeler/${project}/${task}/` : `/projeler/${project}/`;
}

export function findTask(project: string, task: string): { project: Project; task: ProjectTask; index: number } {
  const p = PROJECTS.find((x) => x.slug === project);
  const index = p ? p.tasks.findIndex((t) => t.slug === task) : -1;
  if (!p || index < 0) throw new Error(`Bilinmeyen proje görevi: ${project}/${task}`);
  return { project: p, task: p.tasks[index], index };
}

/** The task's own ready files plus every file an earlier task had the reader write. */
export function givenFiles(project: Project, index: number): string[] {
  const files = new Set(project.tasks[index].given);
  for (const t of project.tasks.slice(0, index)) for (const f of t.write) files.add(f);
  return [...files].sort();
}

/**
 * Every file a project page shows gets the id dosya-<yol>, so a page must not show
 * the same file twice: Dosyalar shows the task's given files, Dosya shows one more.
 */
export function checkFileIds(pages: { page: string; source: string }[]): void {
  const problems: string[] = [];
  for (const { page, source } of pages) {
    const shown: string[] = [];
    for (const m of source.matchAll(/<Dosyalar\s+proje="([^"]+)"\s+gorev="([^"]+)"/g)) {
      const { project, index } = findTask(m[1], m[2]);
      shown.push(...givenFiles(project, index));
    }
    for (const m of source.matchAll(/<Dosya\s+proje="[^"]+"\s+yol="([^"]+)"/g)) shown.push(m[1]);
    const twice = shown.filter((f, i) => shown.indexOf(f) !== i);
    for (const f of new Set(twice)) problems.push(`${page}: ${f} iki kez gösteriliyor`);
  }
  if (problems.length) throw new Error(`Projeler kontrolü:\n${problems.join("\n")}`);
}

export function levelCounts(project: Project): Record<Level, number> {
  const counts: Record<Level, number> = { junior: 0, mid: 0, senior: 0 };
  for (const t of project.tasks) counts[t.level]++;
  return counts;
}

/** pagesOnDisk: "atlas-commerce/kurulum" for every app/projeler/<p>/<t>/page.mdx. */
export function checkProjects(pagesOnDisk: string[]): void {
  const expected = new Set(PROJECTS.flatMap((p) => p.tasks.map((t) => `${p.slug}/${t.slug}`)));
  const found = new Set(pagesOnDisk);
  const problems = [
    ...[...expected].filter((x) => !found.has(x)).map((x) => `sayfası yok: ${x}`),
    ...[...found].filter((x) => !expected.has(x)).map((x) => `lib/projects.ts içinde yok: ${x}`),
  ];
  if (problems.length) throw new Error(`Projeler kontrolü:\n${problems.join("\n")}`);
}
