import { Router } from "express";

export const demoRouter = Router();

demoRouter.post("/session", (_req, res) => {
  // placeholder; you’ll replace with real token issuing later
  res.json({
    demo_token: "demo_token_placeholder",
    profile_id: "00000000-0000-0000-0000-000000000000",
  });
});

demoRouter.post("/reset", (_req, res) => {
  res.json({ ok: true });
});
