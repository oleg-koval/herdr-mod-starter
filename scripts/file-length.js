import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import process from "node:process";

const ignored = [".git", "node_modules", "evidence"];
const files = (directory) =>
  readdirSync(directory, { withFileTypes: true }).flatMap((entry) =>
    ignored.includes(entry.name)
      ? []
      : entry.isDirectory()
        ? files(join(directory, entry.name))
        : entry.isFile()
          ? [join(directory, entry.name)]
          : [],
  );
const violations = files(".")
  .filter((file) => !/(package-lock\.json|\.d\.ts|jsconfig\.json)$/.test(file))
  .filter((file) => !/\.(png|jpg|webp)$/.test(file))
  .map((file) => {
    const text = readFileSync(file, "utf8");
    return {
      file,
      lines: text.split(/\r?\n/).length - Number(text.endsWith("\n")),
    };
  })
  .filter(({ lines }) => lines > 300);
if (violations.length) {
  process.stderr.write(
    `${JSON.stringify({ event: "file_length_exceeded", violations })}\n`,
  );
  process.exitCode = 1;
}
