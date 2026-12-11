/** Credential shapes only, each replaced by a marker. */
export function scrubCredentials(value: string): string;
/** Credentials, token paths and parameters, emails and IBANs, masked: what may leave for Sentry. */
export function scrubString(value: string): string;
/** Depth-limited deep scrub for `extra`-style JSON-ish values. */
export function scrubDeep(value: unknown, depth?: number): unknown;

/** Where a Sentry event carries free text. Structural, so it serves every Sentry SDK. */
export interface ScrubbableEvent {
  message?: unknown;
  exception?: { values?: Array<{ value?: unknown }> };
  extra?: Record<string, unknown>;
  breadcrumbs?: Array<{ message?: unknown; data?: Record<string, unknown> }>;
  request?: { url?: unknown; query_string?: unknown };
}
export interface ScrubbableBreadcrumb {
  message?: unknown;
  data?: Record<string, unknown>;
}

/** `beforeSend` and `beforeSendTransaction`. */
export function scrubEvent<E extends ScrubbableEvent>(event: E): E;
/** `beforeBreadcrumb`. */
export function scrubBreadcrumb<B extends ScrubbableBreadcrumb>(crumb: B): B;
