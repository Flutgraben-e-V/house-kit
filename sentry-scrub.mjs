// The house's Sentry scrubber: the one choke point between "an error happened"
// and "data left the building". Sentry is a third-party processor, and
// `sendDefaultPii: false` stops only what the SDK adds by itself, never what we
// hand it: an error text with an email, a token in a URL, a database row value.
//
// Wire it as `beforeSend`, `beforeSendTransaction` and `beforeBreadcrumb` in every
// Sentry setup of a house project, in Node, Next.js and Deno alike. Plain
// JavaScript with no imports, so Deno loads it from npm (Deno will not strip
// TypeScript under node_modules). Moved here from flutgraben-app's
// `supabase/functions/_shared/sentry-scrub.ts` (2026-12-11) so every repo has one home.
//
// Deliberately not scrubbed: `event.user`, a deliberate attach so an issue names
// the staff member who acted (their workspace address, not a client's data).

/** Keep at most three leading characters and the domain. */
function maskEmailMatch(_m, local, domain) {
  return `${local.slice(0, 3)}***@${domain}`;
}

const EMAIL_RE = /([A-Za-z0-9._%+-]+)@([A-Za-z0-9.-]+\.[A-Za-z]{2,})/g;

// IBAN: country and check digits plus the last four stay, so a masked value still matches a statement.
const IBAN_RE = /\b([A-Z]{2}\d{2})([A-Z0-9]{7,26})([A-Z0-9]{4})\b/g;

// Credential shapes: house MCP tokens, Google OAuth and API tokens, JWTs, a Bearer
// header, a database URL, and long hex (session ids, HMACs).
const TOKEN_RES = [
  /\bfltg_[A-Za-z0-9_-]{8,}\b/g,
  /\bfltg_[a-f0-9]+/g,
  /\bya29\.[A-Za-z0-9\-._~+/]+/g,
  /\bAIza[A-Za-z0-9\-._~+/]+/g,
  /\beyJ[\w-]{10,}\.[\w-]{10,}\.[\w-]{5,}\b/g,
  /\beyJ[A-Za-z0-9_-]{20,}\.[A-Za-z0-9_-]{20,}/g,
  /\b[a-fA-F0-9]{40,}\b/g,
];
const BEARER_RE = /Bearer\s+[A-Za-z0-9\-._~+/]+=*/g;
const DB_URL_RE = /postgres(ql)?:\/\/[^\s]+/gi;

/** Credential shapes only, each replaced by a marker: what an error text shown to a person must never carry. */
export function scrubCredentials(value) {
  // The database URL first: it holds a password and an `@host` the later shapes would only half-mask.
  let out = value.replace(DB_URL_RE, '[token]').replace(BEARER_RE, 'Bearer [token]');
  for (const re of TOKEN_RES) out = out.replace(re, '[token]');
  return out;
}

// Public token-in-path routes (/sign/<token>, /rsvp/<token>, /form/<id>).
const TOKEN_PATH_RE = /(\/(?:sign|rsvp|form)\/)[A-Za-z0-9._~-]{8,}/g;

// Secret-bearing query parameters, by name. `^` covers a bare query string with no leading `?`.
const TOKEN_QUERY_RE = /((?:^|[?&])(?:token|access_token|refresh_token|key|code|secret|sig|signature)=)[^&#\s"']+/gi;

/** Credentials, token paths and parameters, emails and IBANs, masked: what may leave for Sentry. */
export function scrubString(value) {
  let out = value.replace(TOKEN_PATH_RE, '$1[token]');
  out = out.replace(TOKEN_QUERY_RE, '$1[token]');
  out = scrubCredentials(out);
  out = out.replace(EMAIL_RE, maskEmailMatch);
  out = out.replace(IBAN_RE, '$1…$3');
  return out;
}

/** Depth-limited deep scrub for `extra`-style JSON-ish values. */
export function scrubDeep(value, depth = 4) {
  if (typeof value === 'string') return scrubString(value);
  if (depth <= 0 || value === null || typeof value !== 'object') return value;
  if (Array.isArray(value)) return value.map((v) => scrubDeep(v, depth - 1));
  const out = {};
  for (const [k, v] of Object.entries(value)) out[k] = scrubDeep(v, depth - 1);
  return out;
}

/** `beforeSend` and `beforeSendTransaction`: every place an event carries free text. */
export function scrubEvent(event) {
  if (typeof event.message === 'string') event.message = scrubString(event.message);
  for (const ex of event.exception?.values ?? []) {
    if (typeof ex.value === 'string') ex.value = scrubString(ex.value);
  }
  if (event.extra) event.extra = scrubDeep(event.extra);
  for (const crumb of event.breadcrumbs ?? []) {
    if (typeof crumb.message === 'string') crumb.message = scrubString(crumb.message);
    if (crumb.data) crumb.data = scrubDeep(crumb.data, 2);
  }
  if (event.request) {
    if (typeof event.request.url === 'string') event.request.url = scrubString(event.request.url);
    if (typeof event.request.query_string === 'string') event.request.query_string = scrubString(event.request.query_string);
  }
  return event;
}

/** `beforeBreadcrumb`: scrubs at capture time, before the ring buffer. */
export function scrubBreadcrumb(crumb) {
  if (typeof crumb.message === 'string') crumb.message = scrubString(crumb.message);
  if (crumb.data) crumb.data = scrubDeep(crumb.data, 2);
  return crumb;
}
