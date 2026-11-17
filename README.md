# Herdr mod starter

A small, generic template for a Herdr desktop mod. Use GitHub's **Use this
template** to create your project, then rename the sample in `package.json`
and its runtime path. There are no runtime dependencies.

## Problem and data design

Herdr community examples are useful starting points but are not generic project
scaffolds. This template adds the owner's starter rules, actual quality hooks,
Charter mappings and caller-level installation tests without personal config.
`mods/starter-panel/main.js` is the thin UI edge. `domain/summary.js` is pure: Herdr agents become four labelled counts.
The package's `herdr` entry names the single installable runtime bundle. The
installer validates that entry, stages real files next to their destination and
refuses collisions, dangling links and destination directories outside app home.

## Develop

Requirements: Node 24+, Git, [Gitleaks 8.30.1](https://github.com/gitleaks/gitleaks/releases/tag/v8.30.1),
[Charter 0.2.46](https://github.com/oleg-koval/charter/releases/tag/v0.2.46),
and Herdr desktop (API baseline: 0.1.16). On macOS, `brew install gitleaks`.
Read the installed `~/.config/herdr-app/AGENTS.md` before editing runtime files.

```sh
npm ci
npm run check
charter doctor
charter check
```

`npm ci` installs the Git pre-commit hook. It runs lint, formatting, file limits,
tests and a staged Gitleaks scan. `npm run format` formats; `npm run lint:fix`
fixes lint. CI runs the same quality checks plus Charter and the PR-size gate.
The JavaScript runtime needs no compilation; native checking still requires Herdr.

## Install and try

```sh
npm run install:herdr
herdr-app do mod.open --name starter-panel
```

Set `HERDR_APP_HOME` to install into a test home. The installer copies only the
runtime bundle, never keys, settings, credentials or session data. It refuses an
existing name; rename the sample before installing alongside someone else's copy.
It does not activate anything automatically. Switch/open only when ready.
Run `npm run check:herdr`, inspect `herdr-app status`, then capture `herdr-app shot preview.png`.
Run the same mod.open command again to close the preview.
Remove only the installed bundle to uninstall. This scaffold has no updater,
keybinding merge or remote execution.

## Quality and sharing

[Starter rules](RULES.md) and the full unchanged Charter contract are included.
Charter mappings cover native JavaScript parsing, pure-domain restrictions,
file/nesting limits, tests and secret scanning; review obligations still require
independent evidence. The quality tests include deliberate violations. Use the
PR template, stay within 200 changed lines, and raise conflicts before publishing.
A generated lockfile is explicitly exempt from the source file-length cap.

Before gallery publication, customize the sample, validate it in the installed
Herdr version and add a real `preview.png`. Follow [RECIPE.md](RECIPE.md).
Capture and upload matched desktop/mobile before/after evidence using the shared
PR visual evidence tool; report missing native or mobile evidence as blocked.
Offline tests do not prove native layout, painting, accessibility or interaction.
This template does not ship a fabricated preview or install into your live home.

## Sources and ownership

Patterns were selected for small scope, native APIs and explicit side effects:
[Herdr examples](https://github.com/herdrdev/herdr-layout-examples/tree/0ec967640bf854ffb839e9af06c1e0c328bc9815)
for folder/recipe packaging; [Munza's mods](https://github.com/munza/herdr-mods/tree/860626068cb7e32a1db96b2f66baadc271d5667a)
for separated data logic and theme-aware views. No community runtime code is
vendored. The layout composes Herdr's shipped modules; the mod is original.
[Starters rules](https://github.com/oleg-koval/starters/tree/cd3b037ca0041c738ba4ea77699f7dcb422399d9)
and [Charter policy](https://github.com/oleg-koval/charter/tree/1cc78f9b034d76549ee8dc0cd4a4141d770f65b9)
are copied unchanged; canonical PR-size tooling is retained. The development
workflow follows the existing Node/Kitty starters without release boilerplate.

Fleet owns managed shared files after opt-in. Add the new repository to Fleet's
`clients.yml` and its `managed` topic together. Mark it as a GitHub template;
the starters index discovers it automatically. Do not hand-edit that index.
MIT-licensed; upstream Charter policy/tooling keeps its original license below.
