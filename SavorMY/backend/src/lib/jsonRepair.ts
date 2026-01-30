export type SafeParseOk<T> = { ok: true; value: T };
export type SafeParseErr = { ok: false; error: string };
export type SafeParseResult<T> = SafeParseOk<T> | SafeParseErr;

function extractJsonSubstring(text: string): string | null {
  const s = String(text ?? "");
  const objStart = s.indexOf("{");
  const arrStart = s.indexOf("[");
  const startCandidates = [objStart, arrStart].filter((x) => x >= 0);
  if (startCandidates.length === 0) return null;

  const start = Math.min(...startCandidates);

  // Try object-first extraction: last matching brace/bracket
  // We'll attempt progressively to find a parseable prefix.
  const trimmed = s.slice(start).trim();

  // Fast path: if entire trimmed parses, return it
  try {
    JSON.parse(trimmed);
    return trimmed;
  } catch {}

  // Progressive prefix scan: find the shortest prefix that parses
  // (good enough for model outputs with trailing text)
  for (let i = trimmed.length; i > 1; i--) {
    const candidate = trimmed.slice(0, i).trim();
    try {
      JSON.parse(candidate);
      return candidate;
    } catch {}
  }

  return null;
}

export function safeJsonParse<T = unknown>(text: string): SafeParseResult<T> {
  try {
    const raw = String(text ?? "").trim();
    if (!raw) return { ok: false, error: "empty" };

    // direct parse
    try {
      return { ok: true, value: JSON.parse(raw) as T };
    } catch {}

    const extracted = extractJsonSubstring(raw);
    if (!extracted) return { ok: false, error: "no_json_found" };

    return { ok: true, value: JSON.parse(extracted) as T };
  } catch (e: any) {
    return { ok: false, error: e?.message || "Invalid JSON" };
  }
}
