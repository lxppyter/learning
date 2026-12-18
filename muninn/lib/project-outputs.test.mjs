import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, mkdirSync, writeFileSync, utimesSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { projectStep } from "./project-outputs.ts";

const dir = mkdtempSync(join(tmpdir(), "muninn-outputs-"));
mkdirSync(join(dir, "generated", "projects"), { recursive: true });
const file = join(dir, "generated", "projects", "deneme.json");
const save = (steps, time) => {
  writeFileSync(file, JSON.stringify({ steps }));
  utimesSync(file, time, time);
};
const step = (output) => ({ kind: "kontrol", command: "x", output, exitCode: 0 });

test("projectStep sees outputs saved again while the site is running", () => {
  process.chdir(dir);
  save({ "g/a": step("ilk") }, 1000);
  assert.equal(projectStep("deneme", "g/a").output, "ilk");
  save({ "g/a": step("ikinci"), "g/b": step("yeni") }, 2000);
  assert.equal(projectStep("deneme", "g/a").output, "ikinci");
  assert.equal(projectStep("deneme", "g/b").output, "yeni");
});

test("projectStep reports a corrupt output file as corrupt", () => {
  process.chdir(dir);
  writeFileSync(file, "{ bozuk");
  utimesSync(file, 3000, 3000);
  assert.throws(() => projectStep("deneme", "g/a"), /okunamadı/);
});
