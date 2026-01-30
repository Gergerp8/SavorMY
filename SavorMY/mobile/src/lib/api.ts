const DEFAULT =
  // If you set app.json extra EXPO_PUBLIC_API_BASE_URL, this will exist
  (process.env.EXPO_PUBLIC_API_BASE_URL as string | undefined) ||
  // fallback (works on iOS simulator, not on phone)
  "http://localhost:8080";

async function req<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${DEFAULT}${path}`, {
    headers: { "Content-Type": "application/json", ...(init?.headers ?? {}) },
    ...init,
  });

  const text = await res.text();
  const json = text ? safeJson(text) : null;

  if (!res.ok) {
    const msg =
      (typeof json === "object" && json && ("error" in json) && (json as any).error) ||
      text ||
      `HTTP ${res.status}`;
    throw new Error(typeof msg === "string" ? msg : JSON.stringify(msg));
  }

  return json as T;
}

function safeJson(text: string) {
  try {
    return JSON.parse(text);
  } catch {
    return text;
  }
}

export const api = {
  health: () => req<{ ok: true }>("/health"),
  aiPing: () => req<any>("/ai/ping", { method: "POST", body: "{}" }),
  jsonTest: () => req<any>("/ai/json-test", { method: "POST", body: "{}" }),

  demoSession: () => req<{ demo_token: string; profile_id: string }>("/demo/session", { method: "POST", body: "{}" }),

  agentCoach: (body: any) => req<any>("/agent/coach", { method: "POST", body: JSON.stringify(body) }),
  agentPlan: (body: any) => req<any>("/agent/plan", { method: "POST", body: JSON.stringify(body) }),
  agentSwapMeal: (body: any) => req<any>("/agent/swapMeal", { method: "POST", body: JSON.stringify(body) }),
  agentRescue: (body: any) => req<any>("/agent/rescue", { method: "POST", body: JSON.stringify(body) }),
  agentCheapestBasket: (body: any) => req<any>("/agent/cheapestBasket", { method: "POST", body: JSON.stringify(body) }),
};
