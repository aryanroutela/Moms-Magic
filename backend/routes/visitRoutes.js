import express from "express";
import { addVisit, getVisits } from "../controllers/visitController.js";
import { requireAuth, requireRole } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/", requireAuth, requireRole(["ASHA", "Doctor"]), addVisit);
router.get("/:patientId", requireAuth, getVisits);

export default router;
