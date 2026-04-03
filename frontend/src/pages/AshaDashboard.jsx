import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Users, AlertTriangle, ChevronRight } from "lucide-react";
import { useState, useEffect } from "react";

export default function AshaDashboard() {
  const [patients, setPatients] = useState([
    { id: "p1", name: "Sunita Devi", village: "Rampur", pregnancyMonth: 8, riskLevel: "HIGH" },
    { id: "p2", name: "Anjali Kumari", village: "Rampur", pregnancyMonth: 4, riskLevel: "LOW" },
    { id: "p3", name: "Rekha Sharma", village: "Sitapur", pregnancyMonth: 6, riskLevel: "MEDIUM" }
  ]);

  const highRiskCount = patients.filter(p => p.riskLevel === "HIGH").length;

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      
      <div>
        <h1 className="text-3xl font-bold text-slate-800">My Patients</h1>
        <p className="text-slate-500 mt-1">Overview of pregnant women in your assigned villages</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <motion.div whileHover={{ y: -5 }} className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 flex items-center justify-between">
          <div>
            <p className="text-slate-500 font-medium">Total Assigned</p>
            <h2 className="text-4xl font-bold text-slate-800 mt-2">{patients.length}</h2>
          </div>
          <div className="w-16 h-16 bg-pink-100 text-pink-600 rounded-2xl flex items-center justify-center">
            <Users size={32} />
          </div>
        </motion.div>

        <motion.div whileHover={{ y: -5 }} className="bg-gradient-to-br from-pink-500 to-pink-600 p-6 rounded-3xl shadow-lg shadow-pink-200 flex items-center justify-between text-white">
          <div>
            <p className="text-pink-100 font-medium">High Risk Alerts</p>
            <h2 className="text-4xl font-bold mt-2">{highRiskCount}</h2>
          </div>
          <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center">
            <AlertTriangle size={32} />
          </div>
        </motion.div>
      </div>

      <div className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden mt-8">
        <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
          <h3 className="text-lg font-bold text-slate-800">Patient Roster</h3>
        </div>
        
        <div className="divide-y divide-slate-100">
          {patients.map((patient, idx) => (
            <motion.div 
              initial={{ opacity: 0, x: -10 }} 
              animate={{ opacity: 1, x: 0 }} 
              transition={{ delay: idx * 0.1 }}
              key={patient.id} 
              className="p-4 hover:bg-pink-50/50 transition-colors flex items-center justify-between"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-pink-100 flex items-center justify-center text-pink-700 font-bold">
                  {patient.name.charAt(0)}
                </div>
                <div>
                  <h4 className="font-bold text-slate-800 text-lg">{patient.name}</h4>
                  <p className="text-slate-500 text-sm">Month {patient.pregnancyMonth} • {patient.village}</p>
                </div>
              </div>
              
              <div className="flex items-center gap-4">
                <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase ${
                  patient.riskLevel === 'HIGH' ? 'bg-red-100 text-red-700' :
                  patient.riskLevel === 'MEDIUM' ? 'bg-orange-100 text-orange-700' :
                  'bg-green-100 text-green-700'
                }`}>
                  {patient.riskLevel} Case
                </span>
                
                <Link to={`/patient/${patient.id}`} className="w-10 h-10 flex items-center justify-center rounded-full text-slate-400 hover:bg-white hover:text-pink-600 transition-colors shadow-sm bg-slate-50 border border-slate-100">
                  <ChevronRight size={20} />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
