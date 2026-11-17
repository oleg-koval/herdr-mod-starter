import assert from "node:assert/strict";
import {
  cpSync,
  existsSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  symlinkSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { spawnSync } from "node:child_process";
import process from "node:process";
import { test } from "node:test";

const source = resolve(import.meta.dirname, "..");
const pkg = JSON.parse(readFileSync(join(source, "package.json"), "utf8"));
const bundle =
  pkg.herdr.kind === "layout"
    ? `layouts/${pkg.herdr.name}.json`
    : `mods/${pkg.herdr.name}`;
const fixture = (t) => {
  const directory = mkdtempSync(join(tmpdir(), "herdr-starter-test-"));
  t.after(() => rmSync(directory, { recursive: true, force: true }));
  const home = join(directory, "app");
  const run = (root = source) =>
    spawnSync(process.execPath, [join(root, "scripts/install.js")], {
      encoding: "utf8",
      env: { HERDR_APP_HOME: home },
    });
  return { directory, home, run, target: join(home, bundle) };
};

test("the real installer copies only the runtime bundle into an isolated home", (t) => {
  const { home, target, run } = fixture(t);
  assert.equal(run().status, 0);
  const file = pkg.herdr.kind === "layout" ? "" : "main.js";
  assert.equal(
    readFileSync(join(target, file), "utf8"),
    readFileSync(join(source, bundle, file), "utf8"),
  );
  for (const name of [
    "settings.json",
    "keys.json",
    "RECIPE.md",
    "view.json",
    "AGENTS.md",
  ])
    assert.equal(existsSync(join(home, name)), false);
});

test("a second install refuses the existing bundle and preserves its bytes", (t) => {
  const { target, run } = fixture(t);
  assert.equal(run().status, 0);
  const file = pkg.herdr.kind === "layout" ? target : join(target, "main.js");
  writeFileSync(file, "personal changes");
  const result = run();
  assert.equal(result.status, 1);
  assert.match(result.stderr, /Refusing to replace/);
  assert.equal(readFileSync(file, "utf8"), "personal changes");
});

test("a dangling destination link is a collision, never overwritten", (t) => {
  const { directory, target, run } = fixture(t);
  assert.equal(run().status, 0);
  rmSync(target, { recursive: true });
  symlinkSync(join(directory, "missing"), target);
  assert.equal(run().status, 1);
});

test("an escaping destination directory is rejected", (t) => {
  const { directory, target, run, home } = fixture(t);
  assert.equal(run().status, 0);
  rmSync(join(home, pkg.herdr.kind === "layout" ? "layouts" : "mods"), {
    recursive: true,
  });
  symlinkSync(
    directory,
    join(home, pkg.herdr.kind === "layout" ? "layouts" : "mods"),
  );
  assert.equal(run().status, 1);
  assert.equal(existsSync(join(directory, target.split("/").at(-1))), false);
});

test("invalid names are rejected before creating the app home", (t) => {
  const { directory, home, run } = fixture(t);
  const root = join(directory, "source");
  cpSync(join(source, "scripts"), join(root, "scripts"), { recursive: true });
  writeFileSync(
    join(root, "package.json"),
    JSON.stringify({
      type: "module",
      herdr: { kind: "mod", name: "../escape" },
    }),
  );
  assert.equal(run(root).status, 1);
  assert.equal(existsSync(home), false);
});
