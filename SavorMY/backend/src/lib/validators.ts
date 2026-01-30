import { z } from "zod";

export const LocaleSchema = z.enum(["en", "ms"]).default("ms");

export const AgentActionSchema = z.object({
  type: z.enum(["swap_meal", "add_grocery", "log_meal", "open_recipe", "mark_cooked"]),
  label: z.string().min(1),
  payload: z.record(z.any()).default({})
});

export const AgentReplySchema = z.object({
  reply: z.string().min(1),
  suggested_actions: z.array(AgentActionSchema).default([]),
  reasoning_bullets: z.array(z.string()).default([]),
  confidence: z.enum(["low", "medium", "high"]).default("medium")
});

export const PlanRequestSchema = z.object({
  profile_id: z.string().uuid(),
  start_date: z.string(), // YYYY-MM-DD
  days: z.number().int().min(1).max(14).default(3),
  locale: LocaleSchema.optional(),
  halal_default: z.boolean().optional(),
  budget_weekly_rm: z.number().int().optional(),
  calorie_target: z.number().int().optional(),
  allergies: z.array(z.string()).optional(),
  diet_type: z.string().optional()
});

export const SwapRequestSchema = z.object({
  profile_id: z.string().uuid(),
  meal_plan_item_id: z.string().uuid(),
  constraints: z.record(z.any()).default({})
});

export const RecipeDetailRequestSchema = z.object({
  profile_id: z.string().uuid().optional(),
  recipe_id: z.string().uuid(),
  locale: LocaleSchema.optional()
});

export const InterpretImageRequestSchema = z.object({
  profile_id: z.string().uuid(),
  mode: z.enum(["fridge", "receipt", "calorie"]),
  image_path: z.string().min(1),
  locale: LocaleSchema.optional()
});

export const CoachRequestSchema = z.object({
  profile_id: z.string().uuid(),
  thread_id: z.string().uuid().optional(),
  locale: LocaleSchema.optional(),
  text: z.string().min(1),
  context: z.record(z.any()).default({})
});

export const RescueRequestSchema = z.object({
  profile_id: z.string().uuid(),
  locale: LocaleSchema.optional()
});

export const CheapestBasketRequestSchema = z.object({
  profile_id: z.string().uuid(),
  locale: LocaleSchema.optional(),
  items: z.array(z.object({
    name: z.string(),
    quantity_text: z.string().optional()
  })).min(1)
});
