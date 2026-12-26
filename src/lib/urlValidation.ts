const EXPLICIT_SCHEME_RE = /^[a-zA-Z][a-zA-Z0-9+.-]*:\/\//;
const DANGEROUS_SCHEME_RE = /^(javascript|data|vbscript|file):/i;

export function normalizeHttpUrl(raw: unknown): string | null {
  if (typeof raw !== "string") return null;
  const trimmed = raw.trim();
  if (!trimmed) return null;

  if (
    DANGEROUS_SCHEME_RE.test(trimmed) ||
    (EXPLICIT_SCHEME_RE.test(trimmed) && !/^https?:\/\//i.test(trimmed))
  ) {
    return null;
  }

  const candidate = /^https?:\/\//i.test(trimmed)
    ? trimmed
    : `https://${trimmed}`;

  try {
    const parsed = new URL(candidate);
    if (
      (parsed.protocol !== "http:" && parsed.protocol !== "https:") ||
      !parsed.hostname.includes(".")
    ) {
      return null;
    }
    return parsed.toString();
  } catch {
    return null;
  }
}

export function isValidDestinationUrl(raw: string): boolean {
  return normalizeHttpUrl(raw) !== null;
}
