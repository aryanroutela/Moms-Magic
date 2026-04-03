import { tgQuery } from "../utils/tigergraph.js";

export const getAshaDashboard = async (req, res) => {
  try {
    const ashaId = req.user.id;
    const results = await tgQuery("GetAssignedPatients", { ashaId });
    const patients = results[0]?.Patients || [];
    
    // Compute quick stats
    const totalPatients = patients.length;
    const highRiskAlerts = patients.filter(p => p.attributes.riskLevel === "HIGH").length;
    
    res.json({
      stats: { totalPatients, highRiskAlerts },
      patients: patients.map(p => ({ id: p.v_id, ...p.attributes }))
    });
  } catch (error) {
    res.status(500).json({ message: "Dashboard failed to load", error: error.message });
  }
};

export const getDoctorDashboard = async (req, res) => {
  try {
    const results = await tgQuery("GetAllHighRiskPatients");
    const patients = results[0]?.HighRisk || [];
    
    const highRisk = patients.filter(p => p.attributes.riskLevel === "HIGH").length;
    const mediumRisk = patients.filter(p => p.attributes.riskLevel === "MEDIUM").length;

    res.json({
      stats: { highRisk, mediumRisk, totalAlerts: highRisk + mediumRisk },
      patients: patients.map(p => ({ id: p.v_id, ...p.attributes }))
    });
  } catch (error) {
    res.status(500).json({ message: "Dashboard failed to load", error: error.message });
  }
};
