---
"@flutgraben/house-kit": minor
---

The house Sentry scrubber moves into the kit (`@flutgraben/house-kit/sentry-scrub`): `scrubEvent` and `scrubBreadcrumb` for `beforeSend`, `beforeSendTransaction` and `beforeBreadcrumb`, with `scrubString`, `scrubCredentials` and `scrubDeep`. It masks credentials, tokens in paths and query parameters, emails and IBANs before an event leaves for Sentry. Plain JavaScript with type declarations, so a Supabase (Deno) edge function can import it from npm, which it cannot do with TypeScript. Moved unchanged from flutgraben-app's `supabase/functions/_shared/sentry-scrub.ts`.
