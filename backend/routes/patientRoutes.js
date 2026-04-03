import express from "express";
import { addPatient, getPatients, getHighRiskPatients } from "../controllers/patientController.js";
import { requireAuth, requireRole } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/", requireAuth, requireRole(["ASHA"]), addPatient);
router.get("/", requireAuth, getPatients); // Generic get route, filtered by role internally
router.get("/high-risk", requireAuth, requireRole(["Doctor", "Admin"]), getHighRiskPatients);

export default router;
