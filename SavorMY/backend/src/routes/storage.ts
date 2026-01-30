import { Router } from "express";

export const storageRouter = Router();

// Placeholder – you’ll replace with signed upload URL flow later
storageRouter.post("/sign", (_req, res) => {
  res.json({ ok: true, todo: "signed upload not implemented yet" });
});
