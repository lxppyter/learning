import { test } from "node:test";
import assert from "node:assert/strict";
import { PROJECTS, findTask, givenFiles, levelCounts, checkProjects, projectHref } from "./projects.ts";

const atlas = () => PROJECTS.find((p) => p.slug === "atlas-commerce");
const allPages = () => PROJECTS.flatMap((p) => p.tasks.map((t) => `${p.slug}/${t.slug}`));
const migrationguard = () => PROJECTS.find((p) => p.slug === "migrationguard");

test("givenFiles adds earlier written files", () => {
  assert.ok(givenFiles(atlas(), 1).includes("compose.yaml"));
});

test("givenFiles of the first task is only its own given list", () => {
  assert.deepEqual(givenFiles(atlas(), 0), [...atlas().tasks[0].given].sort());
});

test("checkProjects passes when every task has a page", () => {
  assert.doesNotThrow(() => checkProjects(allPages()));
});

test("checkProjects reports a missing page", () => {
  assert.throws(
    () => checkProjects(allPages().filter((p) => p !== "atlas-commerce/kurulum")),
    /atlas-commerce\/kurulum/,
  );
});

test("checkProjects reports a page with no task", () => {
  assert.throws(() => checkProjects([...allPages(), "atlas-commerce/yok"]), /atlas-commerce\/yok/);
});

test("levelCounts counts each level", () => {
  assert.deepEqual(levelCounts(atlas()), { junior: 2, mid: 4, senior: 2 });
});

test("levelCounts counts MigrationGuard's levels", () => {
  assert.deepEqual(levelCounts(migrationguard()), { junior: 1, mid: 6, senior: 2 });
});

test("migrationguard's later tasks get migrate.sh as a given file", () => {
  assert.ok(givenFiles(migrationguard(), 3).includes("migrate.sh"));
});

test("levelCounts counts pgPulse's levels", () => {
  assert.deepEqual(levelCounts(PROJECTS.find((p) => p.slug === "pgpulse")), { junior: 1, mid: 6, senior: 2 });
});

test("levelCounts counts Upgrade Lab's levels", () => {
  assert.deepEqual(levelCounts(PROJECTS.find((p) => p.slug === "upgrade-lab")), { junior: 1, mid: 4, senior: 3 });
});

test("levelCounts counts Atlas Sertleştirme's levels", () => {
  assert.deepEqual(levelCounts(PROJECTS.find((p) => p.slug === "atlas-hardening")), { junior: 1, mid: 3, senior: 2 });
});

test("findTask throws for unknown task", () => {
  assert.throws(() => findTask("atlas-commerce", "yok"), /yok/);
});

test("findTask returns the task and its index", () => {
  const { task, index } = findTask("atlas-commerce", "sema-ve-veri");
  assert.equal(task.slug, "sema-ve-veri");
  assert.equal(index, 1);
});

test("projectHref builds trailing-slash paths", () => {
  assert.equal(projectHref("atlas-commerce"), "/projeler/atlas-commerce/");
  assert.equal(projectHref("atlas-commerce", "kurulum"), "/projeler/atlas-commerce/kurulum/");
});
