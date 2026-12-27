# @flutgraben/house-kit

## 0.4.1

### Patch Changes

- The approval card tells Claude by itself after a click: it posts its sentence into the chat once, beside the quiet note. "Tell Claude" stays as the fallback where the message was refused or the Claude app takes none. 0.4.0 held a quiet version that Flutgraben tried for one day and took back.

## 0.4.0

### Minor Changes

- fe09099: The approval card: the page a Claude app shows for a step that waits for a person's click, for every house connector (`@flutgraben/house-kit/approval-card`).

## 0.3.1

### Patch Changes

- 614afad: The next-intl pin rises from 4.13.4 to 4.17.3 (2026-12-15). It closes a bypass of path checks in the proxy (GHSA-xccw-x2vr-f6qm) and the denial-of-service and open-redirect findings fixed in 4.16.3. Build-host check: it brings `@swc/core` 1.16 and `@parcel/watcher` 2.6, whose Linux binaries need glibc 2.14, below Hostinger's 2.28; flutgraben-app builds and starts with it on AlmaLinux 8. A project on this kit raises its own next-intl in the same change.

  `house-kit check` reads the pre-push hook from the repository's root, not from the folder it runs in, so an app inside a workspace (`pnpm --filter <app> check:kit`) is no longer reported as having no hook.

## 0.3.0

### Minor Changes

- ae19514: The house Sentry scrubber moves into the kit (`@flutgraben/house-kit/sentry-scrub`): `scrubEvent` and `scrubBreadcrumb` for `beforeSend`, `beforeSendTransaction` and `beforeBreadcrumb`, with `scrubString`, `scrubCredentials` and `scrubDeep`. It masks credentials, tokens in paths and query parameters, emails and IBANs before an event leaves for Sentry. Plain JavaScript with type declarations, so a Supabase (Deno) edge function can import it from npm, which it cannot do with TypeScript. Moved unchanged from flutgraben-app's `supabase/functions/_shared/sentry-scrub.ts`.

## 0.2.1

### Patch Changes

- be44870: The pre-push hook runs again (2026-11-14). The published package lost the hook's executable bit (pnpm pack writes every file that is not a bin as 0644), so `init` wrote `.githooks/pre-push` as 0644 and git skipped it without a word: `pnpm gates` never ran on push. `init` now makes the hook executable itself, and `house-kit check` fails on `hook` in each case where git would skip the hook silently: the hook is missing, it is not executable, git looks for hooks somewhere other than `.githooks` (`core.hooksPath` unset), or git records it without the executable bit, so other clones get it broken. Each failure names its fix. Outside a git repository the wiring is not checked.

## 0.2.0

### Minor Changes

- Practice only, never the look (Sina, 2026-11-10). The shared token contract leaves the kit: `theme.css` and the `tokens` export are gone, and `house-kit check` no longer requires the `--house-*` names. The starter's tokens move into the template, owned by each new project. The colour check keeps the practice: raw colours only in the files a project names in `package.json` (`"house-kit": { "colours": [...] }`), or judged by the project's own lint rule (`colourLint`).
