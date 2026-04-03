import { v4 as uuidv4 } from "uuid";
import { tgUpsertVertex, tgUpsertEdge, tgQuery } from "../utils/tigergraph.js";

export const addPatient = async (req, res) => {
  try {
    const { name, age, village, pregnancyMonth, complications, distanceToHospital } = req.body;
    const ashaId = req.user.id;
    
    const patientId = uuidv4();
    
    const today = new Date().toISOString().replace('T', ' ').substring(0, 19);

    await tgUpsertVertex("Patient", patientId, {
      id: { value: patientId },
      name: { value: name },
      age: { value: age },
      village: { value: village },
      pregnancyMonth: { value: pregnancyMonth },
      riskLevel: { value: "LOW" }, // Default
      lastVisitDate: { value: today },
      complications: { value: complications || "" },
      distanceToHospital: { value: distanceToHospital || 0 }
    });

    // Link patient to ASHA
    await tgUpsertEdge("User", ashaId, "MANAGES", "Patient", patientId);
    
    // Call Risk Detection Query
    await tgQuery("DetectHighRisk");

    res.status(201).json({ message: "Patient added successfully", id: patientId });
  } catch (error) {
    res.status(500).json({ message: "Failed to add patient", error: error.message });
  }
};

export const getPatients = async (req, res) => {
  try {
    // If Admin/Doctor -> all patients could be queried, but typically
    // we fetch by ASHA. So this generic endpoint fetches the calling ASHA's patients.
    if (req.user.role === "ASHA") {
      const results = await tgQuery("GetAssignedPatients", { ashaId: req.user.id });
      res.json(results[0]?.Patients || []);
    } else {
      res.status(403).json({ message: "Only ASHA can fetch their patients" });
    }
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch patients", error: error.message });
  }
};

export const getHighRiskPatients = async (req, res) => {
  try {
    const results = await tgQuery("GetAllHighRiskPatients");
    res.json(results[0]?.HighRisk || []);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch high risk patients", error: error.message });
  }
};
