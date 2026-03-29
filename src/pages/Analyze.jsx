//Analyze.jsx
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Chatbot from "../components/Chatbot";
import { 
  Search, 
  ShieldAlert, 
  ShieldCheck, 
  Loader2, 
  MapPin, 
  Smartphone, 
  AlertCircle,
  RefreshCw,
  Zap
} from 'lucide-react';

const Analyze = () => {
  const [loading, setLoading] = useState(false);
  const [showResult, setShowResult] = useState(false);
  const [formData, setFormData] = useState({
    amount: '',
    upiId: '',
    location: '',
    device: 'Android v14'
  });

  const [result, setResult] = useState(null);

  const handleAnalyze = (e) => {
    e.preventDefault();
    setLoading(true);
    setShowResult(false);

    // Simulate AI Processing Latency (450ms - 1s is best for demos)
    setTimeout(() => {
      const riskScore = parseFloat(formData.amount) > 10000 ? 8.4 : 2.1;
      setResult({
        score: riskScore,
        status: riskScore > 7 ? 'High Risk' : 'Low Risk',
        reasons: [
          "Unusual location detected",
          "High transaction amount for this profile",
          "Unverified device fingerprint"
        ]
      });
      setLoading(false);
      setShowResult(true);
    }, 1200);
  };

  return (
    <>
<motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="min-h-screen bg-background p-6 flex flex-col items-center justify-center font-sans"
    >      
      {/* Header Area */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-10"
      >
        <h1 className="text-4xl font-extrabold text-text-primary tracking-tight mb-2">
          Transaction <span className="text-primary">Simulator</span>
        </h1>
        <p className="text-neutral font-medium">Test the BharatLens AI Engine with custom parameters</p>
      </motion.div>

      <div className="w-full max-w-5xl grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
        
        {/* INPUT FORM CARD */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-white dark:bg-surface p-8 rounded-card shadow-xl border border-neutral/10"
        >
          <div className="flex items-center gap-2 mb-6 text-primary">
            <Zap size={20} fill="currentColor" />
            <h2 className="font-bold uppercase tracking-wider text-sm">Input Parameters</h2>
          </div>

          <form onSubmit={handleAnalyze} className="space-y-5">
            <div>
              <label className="block text-xs font-bold text-neutral mb-2 uppercase">Transaction Amount (₹)</label>
              <input 
                type="number" 
                required
                placeholder="e.g. 15000"
                className="w-full bg-background border border-neutral/20 p-4 rounded-input outline-none focus:ring-2 focus:ring-primary/20 transition-all font-bold text-lg"
                value={formData.amount}
                onChange={(e) => setFormData({...formData, amount: e.target.value})}
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-neutral mb-2 uppercase">Merchant UPI ID</label>
              <input 
                type="text" 
                required
                placeholder="merchant@okhdfc"
                className="w-full bg-background border border-neutral/20 p-4 rounded-input outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                value={formData.upiId}
                onChange={(e) => setFormData({...formData, upiId: e.target.value})}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-neutral mb-2 uppercase">Location</label>
                <input 
                  type="text" 
                  placeholder="e.g. Jamtara"
                  className="w-full bg-background border border-neutral/20 p-4 rounded-input outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                  value={formData.location}
                  onChange={(e) => setFormData({...formData, location: e.target.value})}
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-neutral mb-2 uppercase">Device</label>
                <select 
                  className="w-full bg-background border border-neutral/20 p-4 rounded-input outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                  value={formData.device}
                  onChange={(e) => setFormData({...formData, device: e.target.value})}
                >
                  <option>Android v14</option>
                  <option>iOS 17.2</option>
                  <option>Web Browser</option>
                  <option>Unknown Device</option>
                </select>
              </div>
            </div>

            <button 
              type="submit" 
              disabled={loading}
              className="w-full bg-primary text-white font-bold py-5 rounded-input shadow-lg shadow-primary/20 hover:bg-primary/90 transition-all flex items-center justify-center gap-3 mt-4 disabled:opacity-70"
            >
              {loading ? <Loader2 className="animate-spin" /> : <Search size={20} />}
              {loading ? 'AI Engine Processing...' : 'Analyze Transaction'}
            </button>
          </form>
        </motion.div>

        {/* RESULT DISPLAY AREA */}
        <div className="h-full min-h-[400px] flex items-center justify-center relative">
          <AnimatePresence mode="wait">
            {!showResult && !loading && (
              <motion.div 
                key="placeholder"
                initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                className="text-center text-neutral/40"
              >
                <ShieldCheck size={80} strokeWidth={1} className="mx-auto mb-4" />
                <p className="font-medium italic">Ready for analysis...</p>
              </motion.div>
            )}

            {loading && (
              <motion.div 
                key="loading"
                initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }}
                className="flex flex-col items-center gap-4 text-primary"
              >
                <div className="relative">
                    <RefreshCw size={48} className="animate-spin" />
                    <Zap size={20} className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 fill-current" />
                </div>
                <p className="font-bold animate-pulse uppercase tracking-widest text-sm">Gemini AI Computing Risk...</p>
              </motion.div>
            )}

            {showResult && result && (
              <motion.div 
                key="result"
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                className={`w-full bg-white dark:bg-surface p-8 rounded-card shadow-2xl border-2 ${result.score > 7 ? 'border-danger' : 'border-primary'}`}
              >
                <div className="flex justify-between items-start mb-8">
                  <div>
                    <h3 className={`text-2xl font-black ${result.score > 7 ? 'text-danger' : 'text-primary'}`}>
                      {result.status}
                    </h3>
                    <p className="text-neutral font-medium">Confidence Score: 98.4%</p>
                  </div>
                  <div className={`text-4xl font-black p-4 rounded-2xl ${result.score > 7 ? 'bg-danger/10 text-danger' : 'bg-primary/10 text-primary'}`}>
                    {result.score}
                  </div>
                </div>

                <div className="space-y-4 mb-8">
                  <h4 className="text-xs font-bold text-neutral uppercase tracking-widest">Risk Factor Breakdown</h4>
                  {result.reasons.map((reason, i) => (
                    <motion.div 
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.1 }}
                      key={i} 
                      className="flex items-center gap-3 p-4 bg-background rounded-xl border border-neutral/5"
                    >
                      {i === 0 && <MapPin size={18} className="text-neutral" />}
                      {i === 1 && <AlertCircle size={18} className="text-neutral" />}
                      {i === 2 && <Smartphone size={18} className="text-neutral" />}
                      <span className="text-sm font-bold text-text-primary">{reason}</span>
                    </motion.div>
                  ))}
                </div>

                <div className="flex gap-4">
                  <button className="flex-1 bg-danger text-white py-4 rounded-xl font-bold hover:scale-[1.02] transition-transform">
                    Flag & Block
                  </button>
                  <button className="flex-1 bg-background border border-neutral/20 py-4 rounded-xl font-bold hover:bg-gray-50 transition-colors">
                    Report False Positive
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
        </motion.div>

    <Chatbot />
    </>
  );
};

export default Analyze;