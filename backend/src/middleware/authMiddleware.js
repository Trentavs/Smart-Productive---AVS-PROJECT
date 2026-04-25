import { supabase } from "../config/supabase.js";

export async function requireSupabaseUser(req, res, next) {
  const auth = req.headers.authorization || "";
  const token = auth.startsWith("Bearer ") ? auth.slice(7) : null;

  if (!token) return res.status(401).json({ error: "Missing Bearer token" });

  const { data, error } = await supabase.auth.getUser(token);

  if (error || !data?.user) {
    return res.status(401).json({ error: "Invalid Supabase token" });
  }

  req.user = data.user; // contains id, email, etc.
  next();
}