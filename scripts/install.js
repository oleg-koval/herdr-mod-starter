import {
  cpSync,
  lstatSync,
  linkSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  realpathSync,
  renameSync,
  rmSync,
} from "node:fs";
import { homedir } from "node:os";
import { dirname, join, relative, resolve } from "node:path";
import process from "node:process";

const source = resolve(import.meta.dirname, "..");
const home = resolve(
  process.env.HERDR_APP_HOME ?? join(homedir(), ".config/herdr-app"),
);
const { herdr } = JSON.parse(
  readFileSync(join(source, "package.json"), "utf8"),
);
if (
  !["layout", "mod"].includes(herdr?.kind) ||
  !/^[a-z][a-z0-9-]{0,79}$/.test(herdr?.name ?? "")
)
  throw new Error(
    "herdr.kind must be layout/mod and herdr.name a lowercase slug.",
  );
const bundle =
  herdr.kind === "layout" ? `layouts/${herdr.name}.json` : `mods/${herdr.name}`;
const target = join(home, bundle);
if (lstatSync(target, { throwIfNoEntry: false }))
  throw new Error(`Refusing to replace ${target}; rename the starter first.`);
mkdirSync(dirname(target), { recursive: true });
if (
  relative(realpathSync(home), realpathSync(dirname(target))).startsWith("..")
)
  throw new Error("Refusing a destination directory outside Herdr home.");
const stage = mkdtempSync(join(dirname(target), ".herdr-starter-"));
try {
  cpSync(join(source, bundle), join(stage, "bundle"), { recursive: true });
  if (herdr.kind === "layout") linkSync(join(stage, "bundle"), target);
  else renameSync(join(stage, "bundle"), target);
} finally {
  rmSync(stage, { recursive: true, force: true });
}
process.stdout.write(`${target}\n`);
