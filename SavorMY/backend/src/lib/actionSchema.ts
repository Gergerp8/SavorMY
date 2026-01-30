import { z } from "zod";

export const SuggestedActionSchema = z.object({
  type: z.enum(["swap_meal", "add_grocery", "log_meal", "open_recipe", "mark_cooked"]),
  label: z.string().min(1),
  payload: z.record(z.any()).default({}),
});

export const AgentResponseSchema = z.object({
  reply: z.string().min(1),
  suggested_actions: z.array(SuggestedActionSchema).default([]),
  reasoning_bullets: z.array(z.string()).default([]),
  confidence: z.enum(["low", "medium", "high"]).default("medium"),
});

export type AgentResponse = z.infer<typeof AgentResponseSchema>;
