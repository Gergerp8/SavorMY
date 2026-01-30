import "dotenv/config";
import { env } from "./env.js";
import { createServer } from "./server.js";
import { createClient } from "@supabase/supabase-js";

console.log("LOADED INDEX:", import.meta.url);
const app = createServer();

console.log("ROUTES LOADED: health + health/supabase");

app.listen(env.PORT, () => {
  console.log(`[backend] listening on http://localhost:${env.PORT}`);
});


const supabase = createClient(
  process.env.SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY! // backend only
);

app.get("/health/supabase", async (req, res) => {
  try {
    const { data, error } = await supabase.from("profiles").select("id").limit(1);
    if (error) return res.status(500).json({ ok: false, where: "query", error: error.message });
    return res.json({ ok: true, connected: true, sampleCount: data?.length ?? 0 });
  } catch (e: any) {
    return res.status(500).json({ ok: false, where: "exception", error: e?.message ?? String(e) });
  }
});



