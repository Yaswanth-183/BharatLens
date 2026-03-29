import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Chatbot from "../components/Chatbot";
import { analyzeTransaction } from '../services/api';
import {
  Search, ShieldAlert, ShieldCheck, Loader2,
  MapPin, Smartphone, AlertCircle, RefreshCw, Zap, Clock, Wifi
} from 'lucide-react';

// SHAP bar component
const ShapBar = ({ label, impact }) => {
  const isHigh = impact > 3;
  const width = Math.min(100, (impact / 10) * 100);
  return (
    <div className="flex items-start gap-3 p-3 bg-background rounded-xl border border-neutral/10">
      <div className={`mt-0.5 w-2 h-2 rounded-full flex-shrink-0 ${isHigh ? 'bg-danger' : 'bg-warning'}`} />
      <div className="flex-1 min-w-0">
        <div className="flex justify-between items-center mb-1.5">
          <span className="text-xs font-bold text-text-primary truncate pr-2">{label}</span>
          <span className={`text-xs font-black flex-shrink-0 ${isHigh ? 'text-danger' : 'text-warning'}`}>
            +{impact.toFixed(1)}
          </span>
        </div>
        <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${width}%` }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            className={`h-full rounded-full ${isHigh ? 'bg-danger' : 'bg-warning'}`}
          />
        </div>
      </div>
    </div>
  );
};

const ICON_MAP = [
  <MapPin size={16} />,
  <AlertCircle size={16} />,
  <Smartphone size={16} />,
  <Clock size={16} />,
  <Wifi size={16} />,
  <Zap size={16} />,
];

const Analyze = () => {
  const [loading, setLoading] = useState(false);
  const [showResult, setShowResult] = useState(false);
  const [error, setError] = useState(null);
  const [formData, setFormData] = useState({
    amount: '',
    upiId: '',
    location: '',
    device: 'Android v14'
  });
  const [result, setResult] = useState(null);

  const handleAnalyze = async (e) => {
    e.preventDefault();
    setLoading(true);
    setShowResult(false);
    setError(null);

    try {
      const data = await analyzeTransaction({
        amount: parseFloat(formData.amount),
        upi_id: formData.upiId,
        location: formData.location,
        device: formData.device,
      });
      setResult(data);
      setShowResult(true);
    } catch (err) {
      setError('Backend not reachable. Make sure the server is running on port 8000.');
    } finally {
      setLoading(false);
    }
  };

  const isHighRisk = result?.risk_score > 6;

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -10 }}
        transition={{ duration: 0.4, ease: 'easeOut' }}
        className="min-h-screen bg-background p-6 flex flex-col items-center justify-start font-sans"
      >
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-10 pt-4"
        >
          <h1 className="text-4xl font-extrabold text-text-primary tracking-tight mb-2">
            Transaction <span className="text-primary">Simulator</span>
          </h1>
          <p className="text-neutral font-medium">
            Test the BharatLens AI Engine with custom parameters
          </p>
        </motion.div>

        <div className="w-full max-w-5xl grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">

          {/* INPUT FORM */}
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
                <label className="block text-xs font-bold text-neutral mb-2 uppercase">
                  Transaction Amount (₹)
                </label>
                <input
                  type="number"
                  required
                  placeholder="e.g. 15000"
                  className="w-full bg-background border border-neutral/20 p-4 rounded-input outline-none focus:ring-2 focus:ring-primary/20 transition-all font-bold text-lg"
                  value={formData.amount}
                  onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-neutral mb-2 uppercase">
                  Merchant UPI ID
                </label>
                <input
                  type="text"
                  required
                  placeholder="merchant@okhdfc"
                  className="w-full bg-background border border-neutral/20 p-4 rounded-input outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                  value={formData.upiId}
                  onChange={(e) => setFormData({ ...formData, upiId: e.target.value })}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-neutral mb-2 uppercase">
                    Location
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Jamtara"
                    className="w-full bg-background border border-neutral/20 p-4 rounded-input outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                    value={formData.location}
                    onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-neutral mb-2 uppercase">
                    Device
                  </label>
                  <select
                    className="w-full bg-background border border-neutral/20 p-4 rounded-input outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                    value={formData.device}
                    onChange={(e) => setFormData({ ...formData, device: e.target.value })}
                  >
                    <option>Android v14</option>
                    <option>iOS 17.2</option>
                    <option>Web Browser</option>
                    <option>Unknown Device</option>
                  </select>
                </div>
              </div>

              {error && (
                <div className="p-3 bg-danger/10 border border-danger/20 rounded-xl text-danger text-sm font-medium">
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-primary text-white font-bold py-5 rounded-input shadow-lg shadow-primary/20 hover:bg-primary/90 transition-all flex items-center justify-center gap-3 mt-4 disabled:opacity-70"
              >
                {loading ? <Loader2 className="animate-spin" size={20} /> : <Search size={20} />}
                {loading ? 'AI Engine Processing...' : 'Analyze Transaction'}
              </button>
            </form>

            {/* Quick test buttons */}
            <div className="mt-6 pt-5 border-t border-neutral/10">
              <p className="text-xs font-bold text-neutral uppercase mb-3">Quick Demo Tests</p>
              <div className="flex gap-2 flex-wrap">
                <button
                  onClick={() => setFormData({ amount: '18500', upiId: 'unknown@ybl', location: 'Jamtara', device: 'Unknown Device' })}
                  className="text-xs px-3 py-2 bg-danger/10 text-danger rounded-lg font-bold hover:bg-danger/20 transition-all"
                >
                  High Risk Scenario
                </button>
                <button
                  onClick={() => setFormData({ amount: '500', upiId: 'kirana@okhdfc', location: 'Mumbai', device: 'Android v14' })}
                  className="text-xs px-3 py-2 bg-primary/10 text-primary rounded-lg font-bold hover:bg-primary/20 transition-all"
                >
                  Safe Scenario
                </button>
              </div>
            </div>
          </motion.div>

          {/* RESULT */}
          <div className="min-h-[400px] flex items-start justify-center">
            <AnimatePresence mode="wait">
              {!showResult && !loading && (
                <motion.div
                  key="placeholder"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="text-center text-neutral/40 mt-20"
                >
                  <ShieldCheck size={80} strokeWidth={1} className="mx-auto mb-4" />
                  <p className="font-medium italic">Ready for analysis...</p>
                </motion.div>
              )}

              {loading && (
                <motion.div
                  key="loading"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex flex-col items-center gap-4 text-primary mt-20"
                >
                  <div className="relative">
                    <RefreshCw size={48} className="animate-spin" />
                    <Zap size={20} className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 fill-current" />
                  </div>
                  <p className="font-bold animate-pulse uppercase tracking-widest text-sm">
                    AI Engine Computing Risk...
                  </p>
                </motion.div>
              )}

              {showResult && result && (
                <motion.div
                  key="result"
                  initial={{ opacity: 0, scale: 0.9, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  className={`w-full bg-white dark:bg-surface p-8 rounded-card shadow-2xl border-2 ${isHighRisk ? 'border-danger' : 'border-primary'}`}
                >
                  {/* Score header */}
                  <div className="flex justify-between items-start mb-6">
                    <div>
                      <h3 className={`text-2xl font-black ${isHighRisk ? 'text-danger' : 'text-primary'}`}>
                        {result.status}
                      </h3>
                      <p className="text-neutral font-medium text-sm">
                        Confidence: {result.confidence}%
                      </p>
                    </div>
                    <div className={`text-4xl font-black p-4 rounded-2xl ${isHighRisk ? 'bg-danger/10 text-danger' : 'bg-primary/10 text-primary'}`}>
                      {result.risk_score.toFixed(1)}
                      <span className="text-base font-bold opacity-60">/10</span>
                    </div>
                  </div>

                  {/* AI Explanation */}
                  <div className="mb-6 p-4 bg-background rounded-xl border border-neutral/10">
                    <p className="text-xs font-bold text-neutral uppercase tracking-widest mb-1">
                      AI Explanation
                    </p>
                    <p className="text-sm text-text-primary font-medium leading-relaxed">
                      {result.explanation}
                    </p>
                  </div>

                  {/* SHAP factors */}
                  <div className="mb-6">
                    <h4 className="text-xs font-bold text-neutral uppercase tracking-widest mb-3">
                      Risk Factor Breakdown (SHAP)
                    </h4>
                    <div className="space-y-2">
                      {result.shap_factors.map((factor, i) => (
                        <motion.div
                          key={i}
                          initial={{ opacity: 0, x: 20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: i * 0.1 }}
                        >
                          <ShapBar label={factor.label} impact={factor.impact} />
                        </motion.div>
                      ))}
                    </div>
                  </div>

                  {/* Radar mini summary */}
                  <div className="mb-6 grid grid-cols-3 gap-2">
                    {Object.entries(result.radar).map(([key, val]) => (
                      <div key={key} className="text-center p-2 bg-background rounded-xl border border-neutral/10">
                        <p className={`text-lg font-black ${val > 6 ? 'text-danger' : val > 3 ? 'text-warning' : 'text-primary'}`}>
                          {val.toFixed(1)}
                        </p>
                        <p className="text-[10px] font-bold text-neutral uppercase">{key}</p>
                      </div>
                    ))}
                  </div>

                  {/* Action buttons */}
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

        <div className="mt-12 w-full max-w-md">
          <Chatbot />
        </div>
      </motion.div>
    </>
  );
};

export default Analyze;