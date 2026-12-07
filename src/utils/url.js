const ALLOWED_PROTOCOLS = new Set(["http:", "https:"]);
const HAS_SCHEME_RE = /^[a-zA-Z][a-zA-Z\d+\-.]*:/;

/**
 * Normalizes and validates an external URL so unsafe schemes like
 * `javascript:` or `data:` are never rendered into `<a href>`.
 * Returns a safe `http:`/`https:` URL string, or `null` if invalid/unsafe.
 */
export function safeExternalUrl(raw) {
  if (typeof raw !== "string") return null;
  const trimmed = raw.trim();
  if (!trimmed) return null;

  const candidate = HAS_SCHEME_RE.test(trimmed)
    ? trimmed
    : `https://${trimmed}`;

  try {
    const parsed = new URL(candidate);
    if (!ALLOWED_PROTOCOLS.has(parsed.protocol)) return null;
    if (!parsed.hostname || !parsed.hostname.includes(".")) return null;
    return parsed.href;
  } catch {
    return null;
  }
}

/**
 * Validator helper for optional URL form fields.
 * Allows empty strings while rejecting malformed or unsafe schemes.
 */
export function isValidOptionalHttpUrl(raw) {
  if (!raw || !raw.trim()) return true;
  return safeExternalUrl(raw) !== null;
}
