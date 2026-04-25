import { Router } from "express";
import { requireSupabaseUser } from "../middleware/authMiddleware.js";
import { createTask, listTasks, getAiSuggestions } from "../controllers/taskController.js";

const router = Router();

router.get("/", requireSupabaseUser, listTasks);
router.post("/", requireSupabaseUser, createTask);
router.post("/ai/suggest", requireSupabaseUser, getAiSuggestions);

export default router;
