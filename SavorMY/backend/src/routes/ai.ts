import { Router } from "express";
import { z } from "zod";
import { env } from "../env.js";
import { genai, extractText } from "../lib/gemini.js";
import { generateStrictJson } from "../lib/jsonStrict.js";

export const aiRouter = Router();

aiRouter.post("/ping", async (_req, res, next) => {
  try {
    const t0 = Date.now();

    const result = await genai.models.generateContent({
      model: env.GEMINI_MODEL,
      contents: [{ role: "user", parts: [{ text: "Reply with exactly: ok" }] }],
    });

    const text = extractText(result).trim();

    res.json({
      status: "alive",
      model: env.GEMINI_MODEL,
      ts: new Date().toISOString(),
      ai_ok: text.toLowerCase().includes("ok"),
      latency_ms: Date.now() - t0,
    });
  } catch (e) {
    next(e);
  }
});

aiRouter.post("/json-test", async (_req, res, next) => {
  try {
    const schema = z.object({ ok: z.boolean() });

    const out = await generateStrictJson({
      system: "Return JSON only.",
      user: 'Return {"ok": true} and nothing else.',
      schema,
      schemaHint: `{ "ok": boolean }`,
      maxRetries: 1,
    });

    // out includes: { data, raw, repaired }
    res.json(out);
  } catch (e) {
    next(e);
  }
});
