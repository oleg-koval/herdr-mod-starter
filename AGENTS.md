# Agent instructions

Read [RULES.md](RULES.md), `.charter/rules.toml` and `.charter/checks.toml`
before changing this template. Canonical starter rules win over this guide.

## Scope and architecture

This is a generic Herdr desktop mod starter, not a SaaS application.
Use cohesive modules; the vertical-slice application rule does not apply.
`mods/starter-panel/main.js` is the thin UI edge. `domain/summary.js` is pure: Herdr agents become four labelled counts.
Scripts and tests are development edges and may use Node. Herdr runtime files
use native JavaScript, `gpui-kit`, `gpui-base` and the installed Herdr API;
no DOM, Node imports, TypeScript build step or browser runtime.

Before changing runtime code, read `~/.config/herdr-app/AGENTS.md` and the
installed `herdr.d.ts` / `gpui-kit.d.ts`. Never edit those generated files.
Do not add network, process execution, external file reads or default shortcuts
without a concrete requirement. Preserve themes, keys, sessions and other mods.

## Checks and hooks

Use Node 24+, Gitleaks 8.30.1 and Charter 0.2.46. `npm ci` installs the local
pre-commit hook; it blocks lint, format, tests and staged secret failures.
Run `npm run check`, `charter doctor` and `charter check` before a commit.
Never use `--no-verify`. No new runtime dependencies are needed.
The ESLint fixtures prove both compliant and violating domain snippets.
All JavaScript parses without TypeScript casts or `any` annotations.

No source file exceeds 300 lines. Generated npm `package-lock.json` is the
explicit exemption: its JSON format cannot contain a generated-file comment;
`.gitattributes` marks it generated. Never edit it manually. Herdr-generated
types and editor metadata stay untracked and are excluded from source checks.

Run `bash scripts/preflight-pr-size.sh <base> HEAD` before creating a PR.
Raise a C7 conflict when over 200 lines; do not silently waive it. Keep the
canonical Charter rules unchanged and use the PR template's required sections.
No merge without independent review of the exact diff and current-head CI.
Agent output hooks must remain advisory; Git quality hooks deliberately block.

## Native and visual proof

Run `npm run check:herdr`, inspect `herdr-app status`, then capture `herdr-app shot preview.png`.
A live screenshot and an isolated check prove different things. Record failures;
never substitute offline tests for native acceptance. Visual changes need real
matched desktop/mobile before/after evidence on the same PR. Herdr is a native
desktop app; if no mobile target is available, report that evidence blocked.
Never fabricate previews, resize desktop images into mobile proof, or capture
private terminals for public evidence. Do not change the user's active layout
or overwrite an existing install just to make a test pass.

## Ownership

Fleet owns files it marks as managed; update Fleet rather than those copies.
Project checks and runtime code stay here. Keep personal paths, credentials,
provider hooks and laptop settings out of every generated project.
