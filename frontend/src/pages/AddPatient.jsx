import { useState } from "react";
import { motion } from "framer-motion";
import { UserPlus, ArrowLeft } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import api from "../services/api";
import toast from "react-hot-toast";

export default function AddPatient() {
  const [formData, setFormData] = useState({
    name: "", age: "", village: "", pregnancyMonth: "", complications: "", distanceToHospital: ""
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      // DEV: Commented out API call for demo mode
      // await api.post("/patients", formData);
      toast.success("Patient created successfully (Demo Mode)!");
      
      setTimeout(() => {
        navigate("/");
      }, 1000);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to add patient");
    } finally {
      setTimeout(() => setLoading(false), 1000);
    }
  };

  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="max-w-2xl mx-auto">
      
      <div className="mb-6 flex items-center gap-4">
        <Link to="/" className="w-10 h-10 flex items-center justify-center rounded-full bg-white shadow-sm border border-slate-200 text-slate-600 hover:text-pink-600 hover:border-pink-200 transition-colors">
          <ArrowLeft size={20} />
        </Link>
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Register New Patient</h1>
          <p className="text-slate-500 text-sm">Add a pregnant woman to your monitoring list</p>
        </div>
      </div>

      <div className="bg-white rounded-3xl shadow-sm border border-slate-100 p-8">
        {error && <div className="bg-red-50 text-red-500 p-3 rounded-xl mb-4 text-sm text-center">{error}</div>}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Patient Name</label>
              <input type="text" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-pink-500 focus:outline-none" placeholder="e.g. Meena Kumari" required
                onChange={e => setFormData({...formData, name: e.target.value})} />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Age</label>
              <input type="number" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-pink-500 focus:outline-none" placeholder="e.g. 24" required
                onChange={e => setFormData({...formData, age: Number(e.target.value)})} />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Village</label>
              <input type="text" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-pink-500 focus:outline-none" placeholder="e.g. Sitapur" required
                onChange={e => setFormData({...formData, village: e.target.value})} />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Pregnancy Month</label>
              <input type="number" min="1" max="9" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-pink-500 focus:outline-none" placeholder="e.g. 4" required
                onChange={e => setFormData({...formData, pregnancyMonth: Number(e.target.value)})} />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">Distance to nearest Hospital (km)</label>
            <input type="number" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-pink-500 focus:outline-none" placeholder="e.g. 15" required
              onChange={e => setFormData({...formData, distanceToHospital: Number(e.target.value)})} />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">Known Complications (optional)</label>
            <textarea className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-pink-500 focus:outline-none h-24" placeholder="Any previous issues or current concerns..."
              onChange={e => setFormData({...formData, complications: e.target.value})} />
          </div>

          <div className="pt-4 border-t border-slate-100 flex justify-end">
            <button type="submit" disabled={loading} className="px-8 py-3 bg-pink-600 text-white font-bold rounded-xl shadow-lg shadow-pink-200 hover:bg-pink-700 transition-colors flex items-center gap-2">
              <UserPlus size={20} />
              {loading ? "Saving..." : "Save Patient Data"}
            </button>
          </div>
        </form>
      </div>

    </motion.div>
  );
}
