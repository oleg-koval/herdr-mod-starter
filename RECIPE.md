# Herdr mod recipe

## Purpose

Build a generic native Herdr mod from an empty folder. Keep the screen
quiet, label real data directly, preserve theme colors and leave terminals
primary. This is a starting point, not the owner's personal configuration.

## Files and behavior

`mods/starter-panel/main.js` is the thin UI edge. `domain/summary.js` is pure: Herdr agents become four labelled counts.

Create `mods/starter-panel/` with `main.js`, `mod.json` and
`domain/summary.js`. The pure function receives the Herdr agents array and
returns labelled counts in order: Needs input, Working, Done, Idle. Keep zero
counts visible. A stateless View reads `agents()` and `theme()` each render,
then shows a heading and four rows using native flex elements, 12px padding,
8px gaps and semantic status colors. Let Herdr refresh live data; do not poll.
The manifest docks nowhere; its optional window is 280 × 220px. It changes no
keys. The mod makes no network calls, runs no programs and reads no files.

## Development and proof

Keep the runtime independent of Node; Node is only for lint/test/install tools.
Copy the current canonical starter and Charter rules unchanged. Install Git
pre-commit quality gates and run them in CI. Test actual installation into
isolated homes, collision refusal, and the quality rules' positive/negative
fixtures. Never overwrite an existing name, generated app file or personal key.

Read the installed Herdr guide and type declarations for the target version.
Check custom mods with `herdr-app check`, inspect `herdr-app status`, and look
at a real screenshot. A layout must also be switched to and visually inspected.
Capture baseline before editing, record exact SHAs, and publish matched desktop
and mobile comparison pairs on the same PR. Report unavailable targets honestly.
Add a real `preview.png` only after native QA. Publish the finished project with
`herdr-layout` or `herdr-mod` as appropriate; the gallery requires those files.
