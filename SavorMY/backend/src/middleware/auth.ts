import type { Request, Response, NextFunction } from "express";
import { supabaseAdmin } from "../lib/supabaseAdmin.js";

export type AuthedContext = {
  kind: "demo" | "real";
  profileId: string;
  authUserId?: string;
};

declare global {
  namespace Express {
    interface Request {
      ctx?: AuthedContext;
    }
  }
}

export async function authMiddleware(req: Request, res: Response, next: NextFunction) {
  try {
    const auth = req.header("Authorization") || "";

    if (auth.startsWith("Demo ")) {
      const token = auth.slice("Demo ".length).trim();
      if (!token) return res.status(401).json({ error: "Missing demo token" });

      const { data, error } = await supabaseAdmin
        .from("demo_sessions")
        .select("profile_id, expires_at")
        .eq("token", token)
        .maybeSingle();

      if (error) throw error;
      if (!data) return res.status(401).json({ error: "Invalid demo token" });
      if (data.expires_at && new Date(data.expires_at).getTime() < Date.now()) {
        return res.status(401).json({ error: "Demo token expired" });
      }

      req.ctx = { kind: "demo", profileId: data.profile_id };
      return next();
    }

    if (auth.startsWith("Bearer ")) {
      const accessToken = auth.slice("Bearer ".length).trim();
      if (!accessToken) return res.status(401).json({ error: "Missing bearer token" });

      const { data, error } = await supabaseAdmin.auth.getUser(accessToken);
      if (error) return res.status(401).json({ error: "Invalid auth token" });

      const authUserId = data.user.id;

      // Look up profile
      const { data: prof, error: pErr } = await supabaseAdmin
        .from("profiles")
        .select("id")
        .eq("auth_user_id", authUserId)
        .maybeSingle();

      if (pErr) throw pErr;
      if (!prof) return res.status(403).json({ error: "No profile for user" });

      req.ctx = { kind: "real", profileId: prof.id, authUserId };
      return next();
    }

    return res.status(401).json({ error: "Unauthorized" });
  } catch (e: any) {
    return res.status(500).json({ error: e?.message || "Auth error" });
  }
}
