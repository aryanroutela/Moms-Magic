import { v4 as uuidv4 } from "uuid";
import { tgUpsertVertex, tgUpsertEdge, tgQuery } from "../utils/tigergraph.js";

export const addVisit = async (req, res) => {
  try {
    const { patientId, hospitalId, notes } = req.body;
    const visitId = uuidv4();
    const today = new Date().toISOString().replace('T', ' ').substring(0, 19);

    await tgUpsertVertex("Visit", visitId, {
      id: { value: visitId },
      visitDate: { value: today },
      notes: { value: notes || "" }
    });

    await tgUpsertEdge("Patient", patientId, "HAS_VISIT", "Visit", visitId);
    
    if (hospitalId) {
      await tgUpsertEdge("Patient", patientId, "VISITS_HOSPITAL", "Hospital", hospitalId);
      await tgUpsertEdge("Hospital", hospitalId, "HANDLES", "Patient", patientId);
    }
    
    // Update patient's last visit date
    await tgUpsertVertex("Patient", patientId, {
      lastVisitDate: { value: today }
    });

    // Run risk detection update
    await tgQuery("DetectHighRisk");

    res.status(201).json({ message: "Visit added successfully", id: visitId });
  } catch (error) {
    res.status(500).json({ message: "Failed to add visit", error: error.message });
  }
};

export const getVisits = async (req, res) => {
  try {
    const { patientId } = req.params;
    
    const results = await tgQuery("GetPatientVisits", { pId: patientId });
    res.json(results[0]?.Visits || []);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch visits", error: error.message });
  }
};
