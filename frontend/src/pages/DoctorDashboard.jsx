import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { AlertCircle, ChevronRight, Activity } from "lucide-react";
import { useState } from "react";

export default function DoctorDashboard() {
  const [highRiskPatients, setHighRiskPatients] = useState([
    { id: "p1", name: "Sunita Devi", village: "Rampur", ashaName: "Geeta", complications: "High BP", riskLevel: "HIGH", lastVisit: "2023-10-01" },
    { id: "p4", name: "Pooja Singh", village: "Laxmanpur", ashaName: "Sita", complications: "Anemia", riskLevel: "HIGH", lastVisit: "2023-09-15" }
  ]);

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
            {highRiskPatients.length} Actions Required
          </span>
        </div>
        
        <div className="divide-y divide-slate-100">
          {highRiskPatients.map((patient, idx) => (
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
                    <span className="font-semibold text-slate-700">Complication:</span> {patient.complications} • 
                    <span className="ml-2 font-semibold text-slate-700">ASHA:</span> {patient.ashaName}
                  </p>
                </div>
              </div>
              
              <div className="flex items-center gap-4">
                <div className="text-right hidden sm:block">
                  <p className="text-xs text-slate-400 font-medium">Last Visit</p>
                  <p className="text-sm font-semibold text-slate-700">{patient.lastVisit}</p>
                </div>
                
                <Link to={`/patient/${patient.id}`} className="px-4 py-2 bg-pink-50 text-pink-600 hover:bg-pink-600 hover:text-white font-medium rounded-lg transition-colors flex items-center gap-2 border border-pink-100">
                  View Case
                  <ChevronRight size={16} />
                </Link>
              </div>
            </motion.div>
          ))}
          
          {highRiskPatients.length === 0 && (
            <div className="p-8 text-center text-slate-500">
              No high-risk patients currently require attention.
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}
