import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, MapPin, Calendar, HeartPulse, ShieldAlert, Activity } from "lucide-react";

export default function PatientDetail() {
  const { id } = useParams();
  
  // Mock Data
  const patient = {
    id, name: "Sunita Devi", age: 24, village: "Rampur", pregnancyMonth: 8, 
    riskLevel: "HIGH", distanceToHospital: 12, complications: "High BP",
    ashaAssigned: "Geeta"
  };

  const visits = [
    { id: "v1", date: "2023-10-01", notes: "Patient feels dizzy. Prescribed rest." },
    { id: "v1", date: "2023-09-02", notes: "Routine checkup. Everything normal." }
  ];

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="max-w-4xl mx-auto space-y-6">
      
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link to="/" className="w-10 h-10 flex items-center justify-center rounded-full bg-white shadow-sm border border-slate-200 text-slate-600 hover:text-pink-600 hover:border-pink-200 transition-colors">
            <ArrowLeft size={20} />
          </Link>
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-bold text-slate-800">{patient.name}</h1>
            <span className={`px-3 py-1 text-xs font-bold uppercase rounded-full ${
              patient.riskLevel === 'HIGH' ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700'
            }`}>
              {patient.riskLevel} RISK
            </span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Col: Info */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100">
            <h2 className="text-lg font-bold text-slate-800 mb-6 flex items-center gap-2">
              <HeartPulse size={20} className="text-pink-500"/> Patient Profile
            </h2>
            
            <div className="grid grid-cols-2 gap-6">
              <div>
                <p className="text-sm text-slate-500 font-medium">Age</p>
                <p className="text-lg font-bold text-slate-800">{patient.age} years</p>
              </div>
              <div>
                <p className="text-sm text-slate-500 font-medium">Pregnancy Month</p>
                <p className="text-lg font-bold text-slate-800 text-pink-600">{patient.pregnancyMonth} Months</p>
              </div>
              <div>
                <p className="text-sm text-slate-500 font-medium flex items-center gap-1"><MapPin size={14}/> Village</p>
                <p className="text-lg font-bold text-slate-800">{patient.village}</p>
              </div>
              <div>
                <p className="text-sm text-slate-500 font-medium">Distance to Hospital</p>
                <p className="text-lg font-bold text-slate-800">{patient.distanceToHospital} km</p>
              </div>
            </div>
            
            {patient.complications && (
              <div className="mt-6 p-4 bg-red-50 rounded-xl border border-red-100 flex gap-3">
                <ShieldAlert className="text-red-500 shrink-0" />
                <div>
                  <p className="text-red-800 font-bold text-sm">Reported Complications</p>
                  <p className="text-red-600 mt-1">{patient.complications}</p>
                </div>
              </div>
            )}
          </div>

          <div className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden">
             <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
                <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2">
                  <Activity size={20} className="text-pink-500" /> Visit History
                </h3>
             </div>
             <div className="divide-y divide-slate-100">
               {visits.map((visit, idx) => (
                 <div key={idx} className="p-6 flex flex-col sm:flex-row gap-4 sm:gap-8">
                   <div className="shrink-0 flex items-start gap-2 text-slate-500 font-medium whitespace-nowrap">
                     <Calendar size={18} className="text-pink-400" />
                     {visit.date}
                   </div>
                   <p className="text-slate-700">{visit.notes}</p>
                 </div>
               ))}
             </div>
          </div>
        </div>

        {/* Right Col: Actions */}
        <div className="space-y-6">
          <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-3xl p-6 text-white shadow-lg">
             <h3 className="font-bold text-lg mb-2 text-white">Record Visit</h3>
             <p className="text-slate-400 text-sm mb-6">Log a new checkup or hospital visit for this patient.</p>
             <button className="w-full bg-pink-500 hover:bg-pink-400 text-white font-bold py-3 rounded-xl transition-colors">
               + Add Visit Record
             </button>
          </div>
        </div>

      </div>

    </motion.div>
  );
}
