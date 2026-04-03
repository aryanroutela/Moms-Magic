import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { HeartPulse } from "lucide-react";
import axios from "axios";

export default function Login() {
  const [formData, setFormData] = useState({ id: "", password: "" });
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      // In a real app we'd call our Node API
      // const res = await axios.post("http://localhost:5000/api/auth/login", formData);
      // Mock for now until backend is running:
      const res = { 
        data: { id: formData.id, role: formData.id.includes("doc") ? "Doctor" : "ASHA", token: "mock", name: "Test User" }
      }; // mock override for demo if backend isn't up
      
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("role", res.data.role);
      localStorage.setItem("name", res.data.name);
      
      window.dispatchEvent(new Event("storage"));
      navigate("/");
    } catch (err) {
      setError("Invalid credentials");
    }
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
        <h1 className="text-2xl font-bold text-center text-slate-800 mb-2">Welcome Back</h1>
        <p className="text-center text-slate-500 mb-8">Sign in to MaternalConnect</p>

        {error && <div className="bg-red-50 text-red-500 p-3 rounded-xl mb-4 text-sm text-center">{error}</div>}

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">User ID</label>
            <input 
              type="text" 
              className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-all"
              placeholder="e.g. asha123"
              onChange={e => setFormData({...formData, id: e.target.value})}
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Password</label>
            <input 
              type="password" 
              className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-all"
              placeholder="••••••••"
              onChange={e => setFormData({...formData, password: e.target.value})}
              required
            />
          </div>
          <button 
            type="submit"
            className="w-full bg-pink-600 text-white font-medium py-3 rounded-xl hover:bg-pink-700 transition-colors shadow-lg shadow-pink-200"
          >
            Sign In
          </button>
        </form>

        <p className="text-center mt-8 text-slate-500 text-sm">
          Don't have an account? <Link to="/signup" className="text-pink-600 font-semibold hover:underline">Sign up</Link>
        </p>
      </motion.div>
    </div>
  );
}
