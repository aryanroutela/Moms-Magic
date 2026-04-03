import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { AlertCircle, ChevronRight, Activity } from "lucide-react";
import { useState, useEffect } from "react";
import api from "../services/api";

export default function DoctorDashboard() {
  const [patients, setPatients] = useState([]);
  const [stats, setStats] = useState({ highRisk: 0, mediumRisk: 0, totalAlerts: 0 });

  useEffect(() => {
    // DEV: Commented out API call for demo mode
    /*
    const fetchDashboard = async () => {
      try {
        const res = await api.get("/dashboard/doctor");
        setPatients(res.data.patients);
        setStats(res.data.stats);
      } catch (err) {
        console.error("Failed to load doctor dashboard:", err);
      }
    };
    fetchDashboard();
    */

    setPatients([
      { id: "1", name: "Sita Devi", complications: "High Blood Pressure", riskLevel: "HIGH", lastVisitDate: "2024-03-12" },
      { id: "3", name: "Kajal Patel", complications: "Gestational Diabetes", riskLevel: "MEDIUM", lastVisitDate: "2024-03-01" },
      { id: "5", name: "Bhavna Mishra", complications: "Severe Anemia", riskLevel: "HIGH", lastVisitDate: "2024-02-28" }
    ]);
    setStats({ highRisk: 2, mediumRisk: 1, totalAlerts: 3 });
  }, []);

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      
      <div>
        <h1 className="text-3xl font-bold text-slate-800">Critical Cases Overview</h1>
        <p className="text-slate-500 mt-1">Immediate attention required for the following high-risk patients</p>
      </div>

      <div className="bg-white rounded-3xl shadow-sm border border-red-100 overflow-hidden mt-8">
        <div className="p-6 border-b border-red-100 flex justify-between items-center bg-red-50/30">
          <div className="flex items-center gap-3 text-red-600">
            <AlertCircle size={24} />
            <h3 className="text-lg font-bold">High Priority Patients</h3>
          </div>
          <span className="bg-red-100 text-red-700 px-3 py-1 rounded-full text-sm font-bold">
            {stats.totalAlerts} Actions Required
          </span>
        </div>
        
        <div className="divide-y divide-slate-100">
          {patients.map((patient, idx) => (
            <motion.div 
              initial={{ opacity: 0, x: -10 }} 
              animate={{ opacity: 1, x: 0 }} 
              transition={{ delay: idx * 0.1 }}
              key={patient.id} 
              className="p-4 hover:bg-slate-50 transition-colors flex items-center justify-between"
            >
              <div className="flex items-center gap-5">
                <div className="w-14 h-14 rounded-full bg-red-100 flex items-center justify-center text-red-600">
                  <Activity size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-slate-800 text-lg">{patient.name}</h4>
                  <p className="text-slate-500 text-sm">
                    <span className="font-semibold text-slate-700">Complication:</span> {patient.complications || "None Documented"} • 
                    <span className="ml-2 font-semibold text-slate-700">Risk:</span> {patient.riskLevel}
                  </p>
                </div>
              </div>
              
              <div className="flex items-center gap-4">
                <div className="text-right hidden sm:block">
                  <p className="text-xs text-slate-400 font-medium">Last Visit</p>
                  <p className="text-sm font-semibold text-slate-700">{patient.lastVisitDate ? patient.lastVisitDate.substring(0,10) : "N/A"}</p>
                </div>
                
                <Link to={`/patient/${patient.id}`} className="px-4 py-2 bg-pink-50 text-pink-600 hover:bg-pink-600 hover:text-white font-medium rounded-lg transition-colors flex items-center gap-2 border border-pink-100">
                  View Case
                  <ChevronRight size={16} />
                </Link>
              </div>
            </motion.div>
          ))}
          
          {patients.length === 0 && (
            <div className="p-8 text-center text-slate-500">
              No high-risk patients currently require attention. Excellent!
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}
