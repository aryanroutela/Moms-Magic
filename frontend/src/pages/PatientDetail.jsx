import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, MapPin, Calendar, HeartPulse, ShieldAlert, Activity } from "lucide-react";
import { useState, useEffect } from "react";
import api from "../services/api";
import toast from "react-hot-toast";

export default function PatientDetail() {
  const { id } = useParams();
  const [patient, setPatient] = useState(null);
  const [visits, setVisits] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // DEV: Commented out API call for demo mode
    /*
    const fetchPatientData = async () => {
      try {
        const patientRes = await api.get("/patients");
        const found = patientRes.data.find(p => p.id === id || p.v_id === id);
        
        if (found) {
          setPatient({ id: found.v_id, ...found.attributes });
        } else {
          const hrRes = await api.get("/patients/high-risk");
          const hrFound = hrRes.data.find(p => p.id === id || p.v_id === id);
          if (hrFound) setPatient({ id: hrFound.v_id, ...hrFound.attributes });
        }

        const visitsRes = await api.get(`/visits/${id}`);
        setVisits(visitsRes.data.map(v => ({ id: v.v_id, ...v.attributes })));
      } catch (err) {
        console.error("Failed to load patient details", err);
      } finally {
        setLoading(false);
      }
    };
    fetchPatientData();
    */

    // Static Mock Data for Demo Mode
    setTimeout(() => {
      setPatient({
        id: id,
        name: "Sita Devi",
        age: 26,
        village: "Rampur",
        pregnancyMonth: 7,
        distanceToHospital: 15,
        complications: "High Blood Pressure",
        riskLevel: "HIGH"
      });
      setVisits([
        { visitDate: "2024-03-12T00:00:00Z", notes: "Blood pressure elevated. Prescribed rest and medication." },
        { visitDate: "2024-02-15T00:00:00Z", notes: "Routine checkup. Iron supplements provided." }
      ]);
      setLoading(false);
    }, 500);

  }, [id]);

  const handleRecordVisit = () => {
    toast.success("Visit recorded successfully (Demo Mode)!");
  };

  if (loading) return <div className="p-10 text-center">Loading patient data...</div>;
  if (!patient) return <div className="p-10 text-center">Patient not found</div>;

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
              patient.riskLevel === 'HIGH' ? 'bg-red-100 text-red-700' : 
              patient.riskLevel === 'MEDIUM' ? 'bg-orange-100 text-orange-700' :
              'bg-green-100 text-green-700'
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
               {visits.length > 0 ? visits.map((visit, idx) => (
                 <div key={idx} className="p-6 flex flex-col sm:flex-row gap-4 sm:gap-8">
                   <div className="shrink-0 flex items-start gap-2 text-slate-500 font-medium whitespace-nowrap">
                     <Calendar size={18} className="text-pink-400" />
                     {visit.visitDate?.substring(0,10) || "Unknown"}
                   </div>
                   <p className="text-slate-700">{visit.notes}</p>
                 </div>
               )) : (
                 <div className="p-6 text-center text-slate-500">No visits recorded yet.</div>
               )}
             </div>
          </div>
        </div>

        {/* Right Col: Actions */}
        <div className="space-y-6">
          <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-3xl p-6 text-white shadow-lg">
             <h3 className="font-bold text-lg mb-2 text-white">Record Visit</h3>
             <p className="text-slate-400 text-sm mb-6">Log a new checkup or hospital visit for this patient.</p>
             <button onClick={handleRecordVisit} className="w-full bg-pink-500 hover:bg-pink-400 text-white font-bold py-3 rounded-xl transition-colors">
               + Add Visit Record
             </button>
          </div>
        </div>

      </div>

    </motion.div>
  );
}
