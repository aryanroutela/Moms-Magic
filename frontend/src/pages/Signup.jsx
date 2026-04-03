import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { HeartPulse } from "lucide-react";

export default function Signup() {
  const [formData, setFormData] = useState({ name: "", role: "ASHA", password: "" });
  const navigate = useNavigate();

  const handleSignup = (e) => {
    e.preventDefault();
    // API Call goes here
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-pink-50 flex items-center justify-center p-4">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-md w-full bg-white rounded-3xl shadow-xl p-8 border border-pink-100"
      >
        <div className="flex justify-center text-pink-600 mb-6">
          <HeartPulse size={48} />
        </div>
        <h1 className="text-2xl font-bold text-center text-slate-800 mb-2">Join Platform</h1>
        <p className="text-center text-slate-500 mb-8">Create an account to manage care</p>

        <form onSubmit={handleSignup} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Full Name</label>
            <input 
              type="text" 
              className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-pink-500 transition-all"
              placeholder="John Doe"
              onChange={e => setFormData({...formData, name: e.target.value})}
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Role</label>
            <select 
              className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-pink-500 transition-all bg-white"
              onChange={e => setFormData({...formData, role: e.target.value})}
            >
              <option value="ASHA">ASHA Worker</option>
              <option value="Doctor">Doctor</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Password</label>
            <input 
              type="password" 
              className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-pink-500 transition-all"
              placeholder="••••••••"
              onChange={e => setFormData({...formData, password: e.target.value})}
              required
            />
          </div>
          <button 
            type="submit"
            className="w-full bg-pink-600 text-white font-medium py-3 rounded-xl hover:bg-pink-700 transition-colors shadow-lg shadow-pink-200 mt-2"
          >
            Create Account
          </button>
        </form>

        <p className="text-center mt-8 text-slate-500 text-sm">
          Already have an account? <Link to="/login" className="text-pink-600 font-semibold hover:underline">Log in</Link>
        </p>
      </motion.div>
    </div>
  );
}
