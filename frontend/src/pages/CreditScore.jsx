import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { getCreditScore } from '../services/api';
import {
  User, Zap, Wallet, CheckCircle2, ChevronRight,
  ChevronLeft, Trophy, HandCoins, AlertCircle
} from 'lucide-react';

const StepIndicator = ({ step }) => (
  <div className="flex items-center justify-between mb-10 px-4">
    {[1, 2, 3, 4].map((i) => (
      <div key={i} className="flex items-center">
        <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold transition-all duration-500 ${
          step >= i
            ? 'bg-primary text-white shadow-lg shadow-primary/30'
            : 'bg-gray-200 text-neutral'
        }`}>
          {step > i ? <CheckCircle2 size={20} /> : i}
        </div>
        {i < 4 && (
          <div className={`h-1 w-12 mx-2 rounded transition-all duration-500 ${step > i ? 'bg-primary' : 'bg-gray-200'}`} />
        )}
      </div>
    ))}
  </div>
);

// Trust path step row
const TrustStepRow = ({ step, index }) => (
  <motion.div
    initial={{ opacity: 0, x: -20 }}
    animate={{ opacity: 1, x: 0 }}
    transition={{ delay: index * 0.1 }}
    className={`flex items-center gap-4 p-4 rounded-2xl border transition-all ${
      step.done
        ? 'bg-primary/5 border-primary/20'
        : 'bg-background border-neutral/10 opacity-50'
    }`}
  >
    <div className={`w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0 font-bold text-sm ${
      step.done ? 'bg-primary text-white' : 'bg-gray-200 text-neutral'
    }`}>
      {step.done ? <CheckCircle2 size={18} /> : index + 1}
    </div>
    <div className="flex-1 min-w-0">
      <p className="font-bold text-sm text-text-primary">{step.title}</p>
      <p className="text-xs text-neutral mt-0.5">{step.subtitle}</p>
    </div>
    <span className={`text-sm font-black flex-shrink-0 ${step.done ? 'text-primary' : 'text-neutral'}`}>
      +{step.points}
    </span>
  </motion.div>
);

const CreditScore = () => {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    state: '',
    occupation: 'Farmer',
    recharge: 'Medium',
    billHistory: 'Average',
    income: '',
    savings: '',
  });
  const [result, setResult] = useState(null);
  const [displayScore, setDisplayScore] = useState(0);

  // Count-up animation when result arrives
  useEffect(() => {
    if (!result) return;
    const finalScore = result.credit_score;
    let current = 0;
    const duration = 1500;
    const increment = finalScore / (duration / 16);
    const timer = setInterval(() => {
      current += increment;
      if (current >= finalScore) {
        setDisplayScore(Math.round(finalScore));
        clearInterval(timer);
      } else {
        setDisplayScore(Math.floor(current));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [result]);

  const handleGenerate = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await getCreditScore({
        name: formData.name,
        state: formData.state,
        occupation: formData.occupation,
        recharge: formData.recharge,
        bill_history: formData.billHistory,
        income: parseFloat(formData.income || 0),
        savings: parseFloat(formData.savings || 0),
      });
      setResult(data);
      setStep(4);
    } catch (err) {
      setError('Could not reach backend. Make sure the server is running on port 8000.');
    } finally {
      setLoading(false);
    }
  };

  const update = (field, value) => setFormData((prev) => ({ ...prev, [field]: value }));

  const ToggleGroup = ({ options, value, field }) => (
    <div className="flex gap-2">
      {options.map((opt) => (
        <button
          key={opt}
          type="button"
          onClick={() => update(field, opt)}
          className={`flex-1 py-3 rounded-xl font-bold border transition-all text-sm ${
            value === opt
              ? 'bg-primary text-white border-primary shadow-md shadow-primary/20'
              : 'bg-background border-neutral/20 text-neutral hover:border-primary/40'
          }`}
        >
          {opt}
        </button>
      ))}
    </div>
  );

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-6">
      <div className="w-full max-w-xl">
        <StepIndicator step={step} />

        <div className="bg-white dark:bg-surface rounded-card shadow-2xl border border-neutral/10 overflow-hidden">
          <AnimatePresence mode="wait">

            {/* STEP 1 */}
            {step === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="p-8"
              >
                <h2 className="text-2xl font-black mb-6 flex items-center gap-2 uppercase tracking-tight">
                  <User className="text-primary" /> Profile Details
                </h2>
                <div className="space-y-4">
                  <input
                    type="text"
                    placeholder="Full Name"
                    className="w-full p-4 bg-background border border-neutral/20 rounded-input outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                    value={formData.name}
                    onChange={(e) => update('name', e.target.value)}
                  />
                  <input
                    type="text"
                    placeholder="State (e.g. Maharashtra)"
                    className="w-full p-4 bg-background border border-neutral/20 rounded-input outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                    value={formData.state}
                    onChange={(e) => update('state', e.target.value)}
                  />
                  <select
                    className="w-full p-4 bg-background border border-neutral/20 rounded-input outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                    value={formData.occupation}
                    onChange={(e) => update('occupation', e.target.value)}
                  >
                    <option>Farmer</option>
                    <option>Daily Wage Worker</option>
                    <option>Small Business</option>
                    <option>Artisan</option>
                  </select>
                </div>
              </motion.div>
            )}

            {/* STEP 2 */}
            {step === 2 && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="p-8"
              >
                <h2 className="text-2xl font-black mb-6 flex items-center gap-2 uppercase tracking-tight">
                  <Zap className="text-primary" /> Behavior Signals
                </h2>
                <div className="space-y-6">
                  <div>
                    <label className="text-xs font-bold text-neutral uppercase mb-3 block">
                      Mobile Recharge Frequency
                    </label>
                    <ToggleGroup options={['Low', 'Medium', 'High']} value={formData.recharge} field="recharge" />
                  </div>
                  <div>
                    <label className="text-xs font-bold text-neutral uppercase mb-3 block">
                      Bill Payment History
                    </label>
                    <ToggleGroup options={['Poor', 'Average', 'Good']} value={formData.billHistory} field="billHistory" />
                  </div>
                </div>
              </motion.div>
            )}

            {/* STEP 3 */}
            {step === 3 && (
              <motion.div
                key="step3"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="p-8"
              >
                <h2 className="text-2xl font-black mb-6 flex items-center gap-2 uppercase tracking-tight">
                  <Wallet className="text-primary" /> Income & Savings
                </h2>
                <div className="space-y-4">
                  <input
                    type="number"
                    placeholder="Monthly Income (₹)"
                    className="w-full p-4 bg-background border border-neutral/20 rounded-input outline-none focus:ring-2 focus:ring-primary/20 transition-all font-bold"
                    value={formData.income}
                    onChange={(e) => update('income', e.target.value)}
                  />
                  <input
                    type="number"
                    placeholder="Current Savings (₹)"
                    className="w-full p-4 bg-background border border-neutral/20 rounded-input outline-none focus:ring-2 focus:ring-primary/20 transition-all font-bold"
                    value={formData.savings}
                    onChange={(e) => update('savings', e.target.value)}
                  />
                </div>
                {error && (
                  <div className="mt-4 p-3 bg-danger/10 border border-danger/20 rounded-xl flex items-start gap-2 text-danger text-sm">
                    <AlertCircle size={16} className="flex-shrink-0 mt-0.5" />
                    {error}
                  </div>
                )}
              </motion.div>
            )}

            {/* STEP 4 — RESULT */}
            {step === 4 && result && (
              <motion.div
                key="step4"
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="p-8"
              >
                <div className="text-center mb-8">
                  <motion.div
                    initial={{ y: 20 }}
                    animate={{ y: 0 }}
                    className="inline-block p-4 bg-primary/10 rounded-full text-primary mb-4"
                  >
                    <Trophy size={40} />
                  </motion.div>
                  <h2 className="text-xl font-bold text-neutral mb-1">Analysis Complete!</h2>
                  <p className="text-neutral text-sm">BharatLens AI has verified your data.</p>
                </div>

                {/* Score ring */}
                <div className="flex justify-center mb-6">
                  <div className="relative w-40 h-40">
                    <svg className="w-full h-full transform -rotate-90" viewBox="0 0 120 120">
                      <circle cx="60" cy="60" r="54" stroke="#F1EFE8" strokeWidth="10" fill="none" />
                      <motion.circle
                        cx="60" cy="60" r="54"
                        stroke="#1D9E75" strokeWidth="10" fill="none"
                        strokeLinecap="round"
                        strokeDasharray={339}
                        initial={{ strokeDashoffset: 339 }}
                        animate={{ strokeDashoffset: 339 - (339 * result.credit_score) / 850 }}
                        transition={{ duration: 1.5, ease: 'easeOut' }}
                      />
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                      <span className="text-4xl font-black text-text-primary">{displayScore}</span>
                      <span className="text-xs font-bold text-neutral uppercase">/ 850</span>
                    </div>
                  </div>
                </div>

                {/* Message */}
                <p className="text-sm text-center text-neutral mb-6 px-4 leading-relaxed">
                  {result.message}
                </p>

                {/* Loan eligibility */}
                <div className="bg-primary/5 p-5 rounded-2xl border-2 border-primary/20 mb-6">
                  <div className="flex items-center justify-center gap-2 text-primary font-bold mb-1">
                    <HandCoins size={18} /> {result.loan_type}
                  </div>
                  <h3 className="text-3xl font-black text-text-primary text-center">
                    ₹{result.loan_eligibility.toLocaleString('en-IN')}
                  </h3>
                </div>

                {/* Trust path */}
                <div className="mb-6">
                  <p className="text-xs font-bold text-neutral uppercase tracking-widest mb-3">
                    Your Financial Trust Path
                  </p>
                  <div className="space-y-2">
                    {result.trust_path.map((s, i) => (
                      <TrustStepRow key={i} step={s} index={i} />
                    ))}
                  </div>
                </div>

                <button
                  onClick={() => { setStep(1); setResult(null); setDisplayScore(0); }}
                  className="w-full py-4 bg-text-primary text-white rounded-xl font-bold hover:opacity-90 transition-all"
                >
                  Check Another Score
                </button>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Navigation */}
          {step < 4 && (
            <div className="p-6 bg-gray-50 flex justify-between border-t border-neutral/10">
              <button
                disabled={step === 1}
                onClick={() => setStep((s) => s - 1)}
                className="flex items-center gap-2 font-bold text-neutral disabled:opacity-30"
              >
                <ChevronLeft size={20} /> Back
              </button>
              <button
                onClick={step === 3 ? handleGenerate : () => setStep((s) => s + 1)}
                disabled={loading}
                className="flex items-center gap-2 px-8 py-3 bg-primary text-white rounded-xl font-bold shadow-lg shadow-primary/20 hover:scale-105 transition-all disabled:opacity-70"
              >
                {loading ? (
                  <>Processing...</>
                ) : (
                  <>{step === 3 ? 'Generate Score' : 'Continue'} <ChevronRight size={20} /></>
                )}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CreditScore;