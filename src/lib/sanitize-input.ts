/** Merchant names are short. A longer query cannot match anything real. */
export const SEARCH_QUERY_MAX_LENGTH = 80;

/**
 * Characters that do not belong in a name search: ASCII controls, DEL,
 * zero-width characters, and bidi overrides used to disguise text.
 */
const HIDDEN_OR_CONTROL =
  /[\u0000-\u001F\u007F\u200B-\u200D\uFEFF\u202A-\u202E\u2066-\u2069]/g;

/**
 * Keep a search string as literal text. The directory compares it with
 * String.includes, so characters such as <, quotes, and regex symbols
 * stay ordinary characters and are never treated as HTML or a pattern.
 */
export function sanitizeSearchQuery(value: string): string {
  return value
    .normalize("NFKC")
    .replace(HIDDEN_OR_CONTROL, "")
    .slice(0, SEARCH_QUERY_MAX_LENGTH);
}
