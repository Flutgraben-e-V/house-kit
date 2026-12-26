# house-kit

The house kit: what every house web project installs, so that a fix made once
reaches every project at its next update. It carries the practice, never the look:
each project keeps its own design system, names and colours. The rules for *how* to write code live
in the `house-code` skill in Flutgraben's connector; this kit carries the code that applies them.

| | |
|---|---|
| `house.json` | the house pins: Node, pnpm and the stack versions every project runs |
| `next.mjs` | `withHouse()`: the Next.js settings learned on Hostinger |
| `eslint.config.mjs`, `postcss.config.mjs`, `tsconfig.base.json` | the shared settings, each extended by a one-line file in the project |
| `src/utils.ts` | the shared helpers (`cn`) |
| `sentry-scrub.mjs` | the Sentry scrubber every house Sentry setup runs (`beforeSend`, `beforeBreadcrumb`); plain JavaScript so Deno edge functions load it too |
| `approval-card.mjs` | the card a Claude app shows for a step that waits for a person's click, for every house connector; built in the house app, taken in with `scripts/take-approval-card.mjs` |
| `bin/house-kit.mjs` | `init` starts a project, `check` tests the contract |
| `template/` | what `init` writes |

## Start a project

```bash
pnpm dlx @flutgraben/house-kit init my-project
```

Then `cd my-project`, `git init`, `pnpm install`, `pnpm gates`, `pnpm dev`.

## Colours: one home, never a shared look

`house-kit check` keeps raw colour values in the project's own colour files and
nowhere else. The project names them in its `package.json`; `init` writes the
starter's:

```json
"house-kit": { "colours": ["src/app/globals.css"] }
```

A project with its own colour lint rule names that rule instead, and the check
confirms the rule is switched on: `"house-kit": { "colourLint": "my-rule" }`.
The starter's tokens (`src/app/globals.css`, `src/lib/tokens.ts`) belong to the
new project from the first day: rename or replace them as its design asks.

## Update a project

```bash
pnpm update @flutgraben/house-kit
```

Then `pnpm gates`. `house-kit check` (inside `pnpm gates`) says when a newer kit
exists and when a project has drifted from a house pin.

## Release a change

1. Make the change on a branch, with a changeset: `pnpm changeset`.
2. Merge the pull request.
3. On `main`, on your machine: `pnpm changeset version`, commit the raised
   version and changelog, then `pnpm release` (publishes to npm, needs your npm
   sign-in with two-factor) and `git push --follow-tags`.

There is no CI and no publish job: a release is run by hand on one machine.
Projects pick the new version up by range; their Dependabot opens the update.

## Hostinger

A project builds with `pnpm build:hostinger` and starts with
`pnpm start:hostinger`. The kit is a public npm package, so the build box
installs it with no key on the site. A raised Next.js pin must
pass the glibc check in house-code's `platform.md` (H1) before it is released.
