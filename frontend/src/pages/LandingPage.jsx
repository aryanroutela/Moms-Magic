import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Activity, Shield, Users, HeartPulse, ChevronRight, Stethoscope } from "lucide-react";

export default function LandingPage() {
  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  return (
    <div className="min-h-screen bg-pink-50 relative overflow-hidden text-slate-800">
      
      {/* Decorative Blobs */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-pink-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
      <div className="absolute top-[20%] right-[-10%] w-[30%] h-[30%] bg-rose-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>
      <div className="absolute bottom-[-10%] left-[20%] w-[50%] h-[50%] bg-fuchsia-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-4000"></div>

      {/* Navbar */}
      <nav className="relative z-10 container mx-auto px-6 py-6 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <HeartPulse className="h-8 w-8 text-rose-500" />
          <span className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-rose-500 to-pink-600">
            MomsMagic
          </span>
        </div>
        <div className="hidden md:flex gap-6 items-center">
          <a href="#features" className="text-slate-600 hover:text-rose-500 font-medium transition-colors">Features</a>
          <a href="#how" className="text-slate-600 hover:text-rose-500 font-medium transition-colors">How it Works</a>
          <a href="#mission" className="text-slate-600 hover:text-rose-500 font-medium transition-colors">Our Mission</a>
        </div>
        <div className="flex gap-4">
          <Link to="/login" className="px-5 py-2 rounded-full font-medium text-rose-600 border border-rose-200 hover:bg-rose-50 transition-all shadow-sm">
            Login
          </Link>
          <Link to="/signup" className="px-5 py-2 rounded-full font-medium bg-gradient-to-r from-rose-400 to-pink-500 text-white shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all">
            Get Started
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="relative z-10 container mx-auto px-6 pt-20 pb-32 flex flex-col lg:flex-row items-center gap-12">
        <motion.div 
          className="flex-1 text-center lg:text-left"
          initial="hidden"
          animate="visible"
          variants={staggerContainer}
        >
          <motion.div variants={fadeInUp} className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-rose-100 text-rose-600 font-semibold text-sm mb-6 shadow-sm border border-rose-200">
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-rose-500"></span>
            </span>
            Live Graph-Powered Risk Detection
          </motion.div>
          <motion.h1 variants={fadeInUp} className="text-5xl md:text-7xl font-bold leading-tight mb-6">
            Empowering <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-500 to-fuchsia-500">Rural Maternal</span> Health.
          </motion.h1>
          <motion.p variants={fadeInUp} className="text-lg text-slate-600 mb-10 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
            Connecting ASHA workers, Doctors, and Expecting Mothers through real-time graph intelligence to eliminate preventable risks and ensure safe journeys.
          </motion.p>
          <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
            <Link to="/asha-dashboard" className="px-8 py-4 rounded-full font-semibold bg-slate-800 text-white shadow-xl hover:bg-slate-700 hover:shadow-2xl transition-all flex items-center justify-center gap-2 group">
              View ASHA Demo 
              <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link to="/doctor-dashboard" className="px-8 py-4 rounded-full font-semibold bg-white text-slate-800 border shadow-md hover:border-rose-300 hover:bg-rose-50 transition-all flex items-center justify-center gap-2 group">
              View Doctor Demo
              <ChevronRight className="w-5 h-5 group-hover:translate-x-1 text-rose-500 transition-transform" />
            </Link>
          </motion.div>
        </motion.div>

        <motion.div 
          className="flex-1 relative"
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white/50 backdrop-blur-sm bg-white/30 p-2">
            <img src="https://images.unsplash.com/photo-1579684385127-1ef15d508118?q=80&w=1000&auto=format&fit=crop" alt="Medical Connect" className="rounded-2xl object-cover w-full h-[500px]" />
            
            {/* Floating Stats Card */}
            <motion.div 
              className="absolute bottom-8 left-[-20px] bg-white p-4 rounded-2xl shadow-xl border border-slate-100 flex items-center gap-4"
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 1, duration: 0.5 }}
            >
              <div className="bg-rose-100 p-3 rounded-full text-rose-500">
                <Activity className="h-6 w-6" />
              </div>
              <div>
                <p className="text-xs text-slate-500 font-semibold uppercase tracking-wider">Risk Assessed</p>
                <p className="text-xl font-bold">Instantly</p>
              </div>
            </motion.div>
            
          </div>
        </motion.div>
      </main>

      {/* Features Section */}
      <section id="features" className="bg-white py-24 relative z-10 border-t border-slate-100">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">Why MomsMagic?</h2>
            <p className="text-slate-600 max-w-2xl mx-auto">Built purely for high-friction rural environments, focusing on speed, seamless data sharing, and intelligent risk evaluation.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <FeatureCard 
              icon={<Users className="w-8 h-8 text-blue-500" />}
              title="ASHA Worker Portal"
              color="bg-blue-50"
              desc="Simple, low-bandwidth optimized forms for ground-level workers to register patients and log routine checkups."
            />
            <FeatureCard 
              icon={<Shield className="w-8 h-8 text-rose-500" />}
              title="Graph-Driven Risk"
              color="bg-rose-50"
              desc="We map the complex paths between poverty gaps, clinical history, and symptoms to predict and assign pregnancy risk levels instantly."
            />
            <FeatureCard 
              icon={<Stethoscope className="w-8 h-8 text-emerald-500" />}
              title="Doctor Command Center"
              color="bg-emerald-50"
              desc="High-priority alerts and sorted patient profiles ensure specialists spend time exactly where it's most critically needed."
            />
          </div>
        </div>
      </section>

      {/* Interactive Flow */}
      <section id="how" className="py-24 bg-gradient-to-b from-white to-pink-50 relative z-10">
        <div className="container mx-auto px-6 text-center">
            <h2 className="text-3xl md:text-5xl font-bold mb-16">The Seamless Flow</h2>
            
            <div className="flex flex-col md:flex-row justify-center items-center gap-8 md:gap-12 max-w-5xl mx-auto">
              {/* Step 1 */}
              <div className="flex-1 flex flex-col items-center">
                <div className="w-20 h-20 rounded-full bg-white shadow-xl border border-rose-100 flex items-center justify-center text-rose-500 text-3xl font-bold mb-6 relative z-10">
                  1
                </div>
                <h3 className="text-xl font-bold mb-2">ASHA Registers</h3>
                <p className="text-slate-500 text-sm">Ground worker identifies expecting mother and creates a digital profile.</p>
              </div>

              {/* Connecting Line (Desktop) */}
              <div className="hidden md:block w-32 h-1 bg-gradient-to-r from-rose-200 to-rose-400 rounded-full -mt-20"></div>

              {/* Step 2 */}
              <div className="flex-1 flex flex-col items-center">
                <div className="w-20 h-20 rounded-full bg-white shadow-xl border border-rose-100 flex items-center justify-center text-rose-500 text-3xl font-bold mb-6 relative z-10">
                  2
                </div>
                <h3 className="text-xl font-bold mb-2">Graph Analyzes</h3>
                <p className="text-slate-500 text-sm">Our AI calculates 'High', 'Medium' or 'Low' risk based on history and metrics.</p>
              </div>

              {/* Connecting Line (Desktop) */}
              <div className="hidden md:block w-32 h-1 bg-gradient-to-r from-rose-200 to-rose-400 rounded-full -mt-20"></div>

              {/* Step 3 */}
              <div className="flex-1 flex flex-col items-center">
                <div className="w-20 h-20 rounded-full bg-white shadow-xl border border-rose-100 flex items-center justify-center text-rose-500 text-3xl font-bold mb-6 relative z-10">
                  3
                </div>
                <h3 className="text-xl font-bold mb-2">Doctor Intervenes</h3>
                <p className="text-slate-500 text-sm">Specialists receive immediate alerts for patients marked as 'High Risk'.</p>
              </div>
            </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-300 py-12 relative z-10">
        <div className="container mx-auto px-6 text-center">
          <div className="flex items-center justify-center gap-2 mb-6">
            <HeartPulse className="h-6 w-6 text-rose-500" />
            <span className="text-xl font-bold text-white">MomsMagic</span>
          </div>
          <p className="text-sm text-slate-400 max-w-md mx-auto mb-6">
            This is a frontend demonstration showcasing the power of centralized dashboard workflows for rural maternal healthcare.
          </p>
          <div className="border-t border-slate-800 pt-8 text-sm">
            &copy; {new Date().getFullYear()} MomsMagic Rural Health Demo. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}

function FeatureCard({ icon, title, desc, color }) {
  return (
    <motion.div 
      whileHover={{ y: -10 }}
      className="p-8 rounded-3xl bg-white border border-slate-100 shadow-xl hover:shadow-2xl transition-all duration-300 relative overflow-hidden group"
    >
      <div className={`absolute top-0 right-0 w-32 h-32 ${color} rounded-bl-full -mr-10 -mt-10 transition-transform group-hover:scale-110 z-0`}></div>
      <div className="relative z-10">
        <div className="mb-6">{icon}</div>
        <h3 className="text-xl font-bold mb-3">{title}</h3>
        <p className="text-slate-500 leading-relaxed">{desc}</p>
      </div>
    </motion.div>
  );
}
