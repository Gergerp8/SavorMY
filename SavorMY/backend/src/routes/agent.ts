import { Router } from "express";
import { z } from "zod";
import { generateStrictJson } from "../lib/jsonStrict.js";
import { AgentResponseSchema } from "../lib/actionSchema.js";

export const agentRouter = Router();

const CoachInput = z.object({
  locale: z.string().default("ms-MY"),
  halal_default: z.boolean().default(true),
  message: z.string().min(1),
  profile_id: z.string().optional(),
});

agentRouter.post("/coach", async (req, res, next) => {
  try {
    const input = CoachInput.parse(req.body);

    const system = `
You are SavorMY, a Malaysia-localized food coach & agent.
Rules:
- Currency is MYR (RM)
- Halal is default unless halal_default is false
- Output STRICT JSON only using this shape:
{
 "reply": string,
 "suggested_actions": [{"type":"swap_meal|add_grocery|log_meal|open_recipe|mark_cooked","label":"string","payload":{}}],
 "reasoning_bullets": [string],
 "confidence": "low|medium|high"
}
No partnerships claims. Suggest deep-links only.
Use bilingual reply: English first, then Malay.
`.trim();

    const user = `
User locale: ${input.locale}
Halal default: ${String(input.halal_default)}
User says: ${input.message}

Return helpful coaching. If action is relevant, include suggested_actions.
`.trim();

    const out = await generateStrictJson({
      system,
      user,
      schema: AgentResponseSchema,
      schemaHint: `{
        "reply": "string (English then Malay)",
        "suggested_actions": [{"type":"swap_meal|add_grocery|log_meal|open_recipe|mark_cooked","label":"string","payload":{}}],
        "reasoning_bullets": ["string"],
        "confidence": "low|medium|high"
      }`,
      temperature: 0.3,
    });

    res.json(out.data);
  } catch (e) {
    next(e);
  }
});
