import { z } from "zod";

const EnvSchema = z.object({
  PORT: z.coerce.number().default(8080),
  NODE_ENV: z.string().default("development"),
  CORS_ORIGIN: z.string().default("*"),

  SUPABASE_URL: z.string().min(1),
  SUPABASE_SERVICE_ROLE_KEY: z.string().min(1),

  GEMINI_API_KEY: z.string().min(1),
  GEMINI_MODEL: z.string().default("gemini-3-flash-preview"),

  DEMO_TOKEN_TTL_HOURS: z.coerce.number().default(72),
});

export const env = EnvSchema.parse(process.env);
