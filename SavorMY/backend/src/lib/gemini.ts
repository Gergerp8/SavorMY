import { GoogleGenAI } from "@google/genai";
import { env } from "../env.js";

/**
 * Shared Gemini client (server-side only; never ship key to mobile)
 */
export const genai = new GoogleGenAI({ apiKey: env.GEMINI_API_KEY });

export function extractText(res: any): string {
  // Different @google/genai versions expose text differently
  const direct = (res as any)?.text;
  if (typeof direct === "string" && direct.trim().length > 0) return direct;

  const parts =
    res?.candidates?.[0]?.content?.parts ??
    res?.response?.candidates?.[0]?.content?.parts ??
    [];

  const text = Array.isArray(parts)
    ? parts.map((p: any) => (typeof p?.text === "string" ? p.text : "")).join("")
    : "";

  return text ?? "";
}
