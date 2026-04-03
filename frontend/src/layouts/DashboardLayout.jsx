import { Outlet, useNavigate, Link } from "react-router-dom";
import { LogOut, Home, UserPlus, HeartPulse } from "lucide-react";
import { motion } from "framer-motion";

export default function DashboardLayout() {
  const navigate = useNavigate();
  const userName = localStorage.getItem("name") || "User";
  const role = localStorage.getItem("role");

  const handleLogout = () => {
    localStorage.clear();
    window.dispatchEvent(new Event("storage"));
    navigate("/login");
  };

  return (
    <div className="flex h-screen overflow-hidden bg-pink-50">
      {/* Sidebar */}
      <motion.aside 
        initial={{ x: -250 }}
        animate={{ x: 0 }}
        className="w-64 bg-white shadow-xl flex flex-col justify-between hidden md:flex"
      >
        <div className="p-6">
          <div className="flex items-center gap-2 text-pink-600 mb-8">
            <HeartPulse size={32} />
            <span className="text-xl font-bold">MaternalConnect</span>
          </div>

          <nav className="flex flex-col gap-2">
            <Link 
              to="/" 
              className="flex items-center gap-3 px-4 py-3 rounded-xl text-slate-700 hover:bg-pink-50 hover:text-pink-600 transition-colors bg-pink-50/50"
            >
              <Home size={20} />
              <span className="font-medium">Dashboard</span>
            </Link>

            {role === "ASHA" && (
              <Link 
                to="/add-patient" 
                className="flex items-center gap-3 px-4 py-3 rounded-xl text-slate-700 hover:bg-pink-50 hover:text-pink-600 transition-colors"
              >
                <UserPlus size={20} />
                <span className="font-medium">Register Patient</span>
              </Link>
            )}
          </nav>
        </div>

        <div className="p-6">
          <div className="bg-pink-50 rounded-xl p-4 mb-4 text-center">
            <div className="w-12 h-12 bg-pink-200 text-pink-700 rounded-full flex items-center justify-center mx-auto text-xl font-bold mb-2">
              {userName.charAt(0).toUpperCase()}
            </div>
            <p className="font-semibold text-slate-800">{userName}</p>
            <p className="text-sm text-pink-600 font-medium">{role}</p>
          </div>
          
          <button 
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-slate-100 hover:bg-pink-100 hover:text-pink-700 text-slate-600 font-medium rounded-lg transition-colors"
          >
            <LogOut size={18} />
            Logout
          </button>
        </div>
      </motion.aside>

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto">
        {/* Mobile Header */}
        <div className="md:hidden bg-white shadow-sm flex items-center justify-between px-4 py-3">
          <div className="flex items-center gap-2 text-pink-600">
            <HeartPulse size={24} />
            <span className="font-bold">MaternalConnect</span>
          </div>
          <button onClick={handleLogout} className="text-slate-500">
            <LogOut size={20} />
          </button>
        </div>

        <div className="p-6 md:p-10 max-w-6xl mx-auto">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
