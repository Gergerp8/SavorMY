import { z } from "zod";
import { env } from "../env.js";
import { genai, extractText } from "./gemini.js";
import { safeJsonParse } from "./jsonRepair.js";


async function sleep(ms: number) {
  return new Promise((r) => setTimeout(r, ms));
}

function isOverloaded(err: any) {
  const msg = String(err?.message ?? err);
  return msg.includes("503") || msg.includes("UNAVAILABLE") || msg.toLowerCase().includes("overloaded");
}

async function generateWithRetry(args: any, maxAttempts = 4) {
  let lastErr: any;
  const delays = [300, 900, 1800, 3000];

  for (let i = 0; i < maxAttempts; i++) {
    try {
      return await genai.models.generateContent(args);
    } catch (e) {
      lastErr = e;
      if (!isOverloaded(e) || i === maxAttempts - 1) throw e;
      await sleep(delays[Math.min(i, delays.length - 1)]);
    }
  }
  throw lastErr;
}

/**
 * Generates STRICT JSON from Gemini and validates it with Zod.
 * If invalid JSON or schema mismatch occurs, performs a repair pass.
 */
export async function generateStrictJson<T>(opts: {
  system: string;
  user: string;
  schema: z.ZodType<T>;
  schemaHint: string;
  maxRetries?: number;
  model?: string;
  temperature?: number;
}): Promise<{ data: T; raw: string; repaired: boolean }> {
  const maxRetries = opts.maxRetries ?? 2;
  const model = opts.model ?? env.GEMINI_MODEL;

  const basePrompt = [
    "You MUST output ONLY valid JSON. No markdown. No code fences.",
    "Return JSON only. Do not wrap in ```.",
    "If unsure, still output valid JSON with best guess + low confidence.",
    `JSON schema hint:\n${opts.schemaHint}`,
  ].join("\n\n");

  let lastRaw = "";

  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    // 1) Primary generation
    const res = await generateWithRetry({ 
      model,
      config: { temperature: opts.temperature ?? 0.2 },
      contents: [
        {
          role: "user",
          parts: [{ text: `${opts.system}\n\n${basePrompt}\n\nUSER:\n${opts.user}` }],
        },
      ],
    });

    const raw = extractText(res).trim();
    lastRaw = raw;

    // Parse -> Validate
    const parsed = safeJsonParse<unknown>(raw);
    if (parsed.ok) {
      const validated = opts.schema.safeParse(parsed.value);
      if (validated.success) return { data: validated.data, raw, repaired: attempt > 0 };
    }

    // 2) Repair pass (JSON only)
    const repairRes = await generateWithRetry({
      model,
      config: { temperature: 0 },
      contents: [
        {
          role: "user",
          parts: [{ text: `Repair into VALID JSON ONLY. Output JSON only.\n\n${raw}` }],
        },
      ],
    });

    const repairRaw = extractText(repairRes).trim();
    lastRaw = repairRaw;

    const repaired = safeJsonParse<unknown>(repairRaw);
    if (repaired.ok) {
      const validated = opts.schema.safeParse(repaired.value);
      if (validated.success) return { data: validated.data, raw: repairRaw, repaired: true };
    }
  }

  throw new Error(
    `Gemini returned invalid/incorrect JSON after retries. Last: ${lastRaw.slice(0, 200)}...`
  );
}
