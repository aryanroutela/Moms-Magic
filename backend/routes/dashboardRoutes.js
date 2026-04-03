import express from "express";
import { getAshaDashboard, getDoctorDashboard } from "../controllers/dashboardController.js";
import { requireAuth, requireRole } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/asha", requireAuth, requireRole(["ASHA"]), getAshaDashboard);
router.get("/doctor", requireAuth, requireRole(["Doctor", "Admin"]), getDoctorDashboard);

export default router;
