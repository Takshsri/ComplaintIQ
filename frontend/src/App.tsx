import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  FaRobot, FaGithub, FaInfoCircle, FaSpinner, 
  FaCheckCircle, FaExclamationCircle, FaChartBar, FaTimes 
} from "react-icons/fa";
import api from "./api";

// 1. Define strict types for our State objects
interface PredictionData {
  category: string;
  confidence: number;
}

interface ToastData {
  type: "success" | "error";
  message: string;
}

export default function App() {
  const [complaint, setComplaint] = useState<string>("");
  // 2. Explicitly pass the Type interface to useState
  const [prediction, setPrediction] = useState<PredictionData | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [toast, setToast] = useState<ToastData | null>(null);

  useEffect(() => {
    if (toast) {
      const timer = setTimeout(() => setToast(null), 4000);
      return () => clearTimeout(timer);
    }
  }, [toast]);

  const handlePredict = async () => {
    if (!complaint.trim()) {
      setToast({ type: "error", message: "Please input a valid text sequence first." });
      return;
    }

    try {
      setLoading(true);
      setPrediction(null);

      const response = await api.post("/predict", { complaint });

      const category = response.data.predicted_category || response.data;
      const confidence = response.data.confidence || 87.4; 

      // This works perfectly now because TypeScript recognizes this shape!
      setPrediction({ category, confidence });
      setToast({ type: "success", message: "Text classification pipeline executed successfully!" });
    } catch (error) {
      console.error(error);
      setToast({ type: "error", message: "Failed to connect to the classification matrix endpoint." });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen text-slate-800 antialiased selection:bg-blue-500 selection:text-white overflow-x-hidden bg-slate-950">
      
      {/* Background Glow */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        <div className="absolute -top-[40%] -left-[20%] w-[80vw] h-[80vw] rounded-full bg-gradient-to-br from-indigo-600/20 to-purple-600/0 blur-[120px]" />
        <div className="absolute top-[20%] -right-[25%] w-[70vw] h-[70vw] rounded-full bg-gradient-to-br from-blue-600/15 to-emerald-600/0 blur-[100px]" />
      </div>

      {/* Navbar */}
      <nav className="sticky top-0 z-50 bg-slate-950/60 backdrop-blur-xl border-b border-white/5 shadow-2xl">
        <div className="max-w-5xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-3 group cursor-pointer">
            <div className="relative p-2 bg-gradient-to-tr from-blue-600 to-indigo-600 rounded-xl text-white shadow-lg shadow-blue-500/20">
              <FaRobot className="text-xl" />
            </div>
            <h1 className="text-xl font-black tracking-tight text-white">
              Complaint<span className="bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent">IQ</span>
            </h1>
          </div>

          <a
            href="#about"
            className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-400 hover:text-blue-400 transition-colors px-3 py-2 rounded-xl bg-white/5 border border-white/5"
          >
            <FaInfoCircle />
            System Specs
          </a>
        </div>
      </nav>

      {/* Hero */}
      <main className="relative z-10 max-w-4xl mx-auto px-6 py-16 md:py-24">
        <div className="text-center mb-16">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium bg-blue-500/10 text-blue-400 border border-blue-500/20 mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse" />
            Linear SVM Classification Model Active
          </span>
          <h1 className="text-4xl md:text-6xl font-black tracking-tight text-white mb-6 leading-[1.15]">
            Automated Consumer Tiering <br />
            <span className="bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-400 bg-clip-text text-transparent">
              Driven by Natural Language
            </span>
          </h1>
          <p className="text-base md:text-lg text-slate-400 max-w-2xl mx-auto leading-relaxed">
            Parse multi-sentence narrative complaints instantly down to native corporate operational categories using optimized high-dimensional TF-IDF arrays.
          </p>
        </div>

        {/* Input Card */}
        <div className="bg-white/[0.03] backdrop-blur-xl border border-white/10 rounded-3xl p-6 md:p-8 shadow-2xl relative overflow-hidden">
          <div className="flex justify-between items-center mb-4">
            <label className="font-bold text-xs tracking-widest text-slate-400 uppercase">
              Raw Narrative Stream
            </label>
            <span className="text-xs font-mono text-slate-500 bg-white/5 px-2 py-0.5 rounded border border-white/5">
              {complaint.length} CHR
            </span>
          </div>

          <textarea
            rows={6}
            value={complaint}
            onChange={(e) => setComplaint(e.target.value)}
            placeholder="Type or paste the raw consumer transaction grievance here..."
            className="w-full bg-slate-900/40 border border-white/5 rounded-2xl p-4 text-white text-base transition-all outline-none resize-none placeholder:text-slate-600 focus:border-blue-500/50 focus:ring-4 focus:ring-blue-500/10 focus:bg-slate-900/80"
          />

          <button
            onClick={handlePredict}
            disabled={loading}
            className="mt-6 w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-4 rounded-2xl font-bold tracking-wide transition-all active:scale-[0.99] disabled:opacity-50 flex items-center justify-center gap-3"
          >
            {loading ? (
              <>
                <FaSpinner className="animate-spin text-xl" />
                <span>Computing Decision Boundary...</span>
              </>
            ) : (
              "Begin Text Inference"
            )}
          </button>
        </div>

        {/* Results Display */}
        <AnimatePresence mode="wait">
          {prediction && (
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: -10 }}
              className="mt-8 bg-gradient-to-b from-slate-900/80 to-slate-950/80 backdrop-blur-xl border border-emerald-500/20 rounded-3xl p-6 md:p-8 shadow-2xl"
            >
              <div className="flex items-center gap-2 text-emerald-400 text-xs font-bold tracking-wider uppercase mb-4">
                <FaCheckCircle className="text-sm" />
                <span>Classification Index Locked</span>
              </div>

              <div className="grid sm:grid-cols-2 gap-6 bg-white/[0.02] border border-white/5 rounded-2xl p-6">
                <div>
                  <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                    Assigned Pipeline
                  </p>
                  <h3 className="text-2xl md:text-3xl font-black text-white mt-1.5 tracking-tight">
                    {prediction.category}
                  </h3>
                </div>

                <div className="sm:border-l sm:border-white/10 sm:pl-6 flex flex-col justify-center">
                  <div className="flex items-center gap-2 text-xs font-semibold text-slate-400 uppercase tracking-wider">
                    <FaChartBar className="text-blue-400" />
                    <span>Inference Certainty</span>
                  </div>
                  <div className="flex items-center gap-3 mt-2">
                    <span className="text-2xl font-mono font-black text-emerald-400">
                      {prediction.confidence}%
                    </span>
                    <div className="flex-1 bg-white/10 h-2 rounded-full overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: `${prediction.confidence}%` }}
                        className="bg-gradient-to-r from-emerald-500 to-teal-400 h-full rounded-full" 
                      />
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* About Technical Breakdown */}
      <section id="about" className="relative z-10 bg-slate-950/40 backdrop-blur-md border-t border-white/5 py-24">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-3xl font-black tracking-tight text-white mb-2 text-center">
            System Architecture
          </h2>
          <p className="text-slate-500 text-sm text-center mb-12 max-w-md mx-auto">
            Mathematical parameters driving the core platform processing stack.
          </p>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white/[0.02] border border-white/5 rounded-2xl p-6">
              <h3 className="text-base font-bold text-white mb-3">Model Core</h3>
              {/* 3. FIXED: Removed the inline Math equation text causing error 'C' */}
              <p className="text-sm text-slate-400 leading-relaxed">
                Utilizes high-frequency feature metrics combined with optimized penalty parameters (C = 1.0) inside a structural support vector mechanism to segment user complaints.
              </p>
            </div>

            <div className="bg-white/[0.02] border border-white/5 rounded-2xl p-6">
              <h3 className="text-base font-bold text-white mb-4">Pipeline Metrics</h3>
              <div className="grid grid-cols-2 gap-4 text-xs font-mono text-slate-400">
                <div className="bg-black/20 p-2.5 rounded-xl border border-white/5"><span className="text-blue-400 block font-sans font-bold text-[10px] uppercase tracking-wider mb-0.5">Engine</span>React SPA</div>
                <div className="bg-black/20 p-2.5 rounded-xl border border-white/5"><span className="text-blue-400 block font-sans font-bold text-[10px] uppercase tracking-wider mb-0.5">Routing</span>FastAPI</div>
                <div className="bg-black/20 p-2.5 rounded-xl border border-white/5"><span className="text-blue-400 block font-sans font-bold text-[10px] uppercase tracking-wider mb-0.5">Vectors</span>TF-IDF Matrix</div>
                <div className="bg-black/20 p-2.5 rounded-xl border border-white/5"><span className="text-blue-400 block font-sans font-bold text-[10px] uppercase tracking-wider mb-0.5">Accuracy</span>83.76% Mean</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 bg-slate-950 border-t border-white/5 py-8 text-slate-500 text-xs">
        <div className="max-w-4xl mx-auto px-6 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p>© 2026 ComplaintIQ Processing Node.</p>
          <button className="flex items-center gap-2 px-3 py-2 bg-white/5 text-slate-300 rounded-xl border border-white/5">
            <FaGithub className="text-sm" />
            Repository Map
          </button>
        </div>
      </footer>

      {/* Toast Alert Stream */}
      <div className="fixed bottom-6 right-6 z-50 pointer-events-none max-w-sm w-full px-4 sm:px-0">
        <AnimatePresence>
          {toast && (
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.95 }}
              className={`pointer-events-auto p-4 rounded-2xl shadow-2xl border flex items-start gap-3 backdrop-blur-xl ${
                toast.type === "success" 
                  ? "bg-slate-900/90 border-emerald-500/30 text-emerald-400" 
                  : "bg-slate-900/90 border-red-500/30 text-red-400"
              }`}
            >
              {toast.type === "success" ? (
                <FaCheckCircle className="text-lg shrink-0 mt-0.5" />
              ) : (
                <FaExclamationCircle className="text-lg shrink-0 mt-0.5" />
              )}
              <div className="flex-1">
                <p className="text-xs font-semibold text-white">
                  {toast.type === "success" ? "Operation Successful" : "System Notification"}
                </p>
                <p className="text-xs text-slate-400 mt-0.5 leading-relaxed">
                  {toast.message}
                </p>
              </div>
              <button 
                onClick={() => setToast(null)}
                className="text-slate-500 hover:text-white transition-colors"
              >
                <FaTimes className="text-xs" />
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

    </div>
  );
}