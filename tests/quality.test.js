import assert from "node:assert/strict";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { spawnSync } from "node:child_process";
import process from "node:process";
import { test } from "node:test";
import { ESLint } from "eslint";

const lint = new ESLint();
const filePath = "mods/sample/domain/model.js";
for (const code of [
  "let value = 1; export { value };",
  "export const change = (items) => items.push(1);",
  "import { readFileSync } from 'node:fs'; export { readFileSync };",
  "export const now = () => Date.now();",
  "export const cast = (value) => value as string;",
  "export const unsafe = (value: any) => value;",
]) {
  test(`domain lint rejects ${code}`, async () => {
    const results = await lint.lintText(code, { filePath });
    assert.ok(results.some(({ errorCount }) => errorCount > 0));
  });
}

test("domain lint accepts immutable local data transformations", async () => {
  const results = await lint.lintText(
    "export const count = (items) => items.filter(Boolean).length;",
    { filePath },
  );
  assert.equal(results[0].errorCount, 0);
});

test("the all-file limit rejects 301 lines without a trailing newline", (t) => {
  const directory = mkdtempSync(join(tmpdir(), "herdr-length-test-"));
  t.after(() => rmSync(directory, { recursive: true, force: true }));
  writeFileSync(
    join(directory, "too-long.md"),
    Array(301).fill("line").join("\n"),
  );
  const result = spawnSync(
    process.execPath,
    [resolve("scripts/file-length.js")],
    { cwd: directory },
  );
  assert.equal(result.status, 1);
});
