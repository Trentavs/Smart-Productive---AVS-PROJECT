import { Router } from "express";
import { requireSupabaseUser } from "../middleware/authMiddleware.js";

const router = Router();

router.get("/me", requireSupabaseUser, (req, res) => {
  res.json({ user: req.user });
});

export default router;
