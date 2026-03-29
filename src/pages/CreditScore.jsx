//CreditScore.jsx
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  User, 
  Zap, 
  Wallet, 
  CheckCircle2, 
  ChevronRight, 
  ChevronLeft,
  Trophy,
  HandCoins
} from 'lucide-react';

const CreditForm = () => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    state: '',
    occupation: 'Farmer',
    recharge: 'Medium',
    billHistory: 'Average',
    income: '',
    savings: ''
  });

  const [score, setScore] = useState(0);
  const [displayScore, setDisplayScore] = useState(0);

  // --- Logic: Calculate Score ---
  const calculateScore = () => {
    let base = 400;
    if (formData.billHistory === 'Good') base += 150;
    if (formData.recharge === 'High') base += 50;
    if (parseInt(formData.income) > 20000) base += 100;
    if (parseInt(formData.savings) > 5000) base += 50;
    return Math.min(base, 750);
  };

  // --- Animation: Count Up ---
  useEffect(() => {
    if (step === 4) {
      const finalScore = calculateScore();
      setScore(finalScore);
      let start = 0;
      const duration = 1500;
      const increment = finalScore / (duration / 16);
      
      const timer = setInterval(() => {
        start += increment;
        if (start >= finalScore) {
          setDisplayScore(finalScore);
          clearInterval(timer);
        } else {
          setDisplayScore(Math.floor(start));
        }
      }, 16);
      return () => clearInterval(timer);
    }
  }, [step]);

  const nextStep = () => setStep(s => s + 1);
  const prevStep = () => setStep(s => s - 1);

  const StepIndicator = () => (
    <div className="flex items-center justify-between mb-10 px-4">
      {[1, 2, 3, 4].map((i) => (
        <div key={i} className="flex items-center">
          <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold transition-all duration-500 ${
            step >= i ? 'bg-primary text-white shadow-lg shadow-primary/30' : 'bg-gray-200 text-neutral'
          }`}>
            {step > i ? <CheckCircle2 size={20} /> : i}
          </div>
          {i < 4 && (
            <div className={`h-1 w-12 mx-2 rounded ${step > i ? 'bg-primary' : 'bg-gray-200'}`} />
          )}
        </div>
      ))}
    </div>
  );

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-6">
      <div className="w-full max-w-xl">
        
        <StepIndicator />

        <div className="bg-white dark:bg-surface rounded-card shadow-2xl border border-neutral/10 overflow-hidden">
          <AnimatePresence mode="wait">
            
            {/* STEP 1: Personal Info */}
            {step === 1 && (
              <motion.div key="step1" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="p-8">
                <h2 className="text-2xl font-black mb-6 flex items-center gap-2 uppercase tracking-tight">
                  <User className="text-primary" /> Profile Details
                </h2>
                <div className="space-y-4">
                  <input type="text" placeholder="Full Name" className="w-full p-4 bg-background border border-neutral/20 rounded-input outline-none focus:ring-2 focus:ring-primary/20" 
                    onChange={(e) => setFormData({...formData, name: e.target.value})} value={formData.name} />
                  <input type="text" placeholder="State (e.g. Maharashtra)" className="w-full p-4 bg-background border border-neutral/20 rounded-input outline-none focus:ring-2 focus:ring-primary/20" 
                    onChange={(e) => setFormData({...formData, state: e.target.value})} value={formData.state} />
                  <select className="w-full p-4 bg-background border border-neutral/20 rounded-input outline-none focus:ring-2 focus:ring-primary/20"
                    onChange={(e) => setFormData({...formData, occupation: e.target.value})} value={formData.occupation}>
                    <option>Farmer</option>
                    <option>Daily Wage Worker</option>
                    <option>Small Business</option>
                    <option>Artisan</option>
                  </select>
                </div>
              </motion.div>
            )}

            {/* STEP 2: Alternative Data */}
            {step === 2 && (
              <motion.div key="step2" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="p-8">
                <h2 className="text-2xl font-black mb-6 flex items-center gap-2 uppercase tracking-tight">
                  <Zap className="text-primary" /> Behavior Signals
                </h2>
                <div className="space-y-6">
                  <div>
                    <label className="text-xs font-bold text-neutral uppercase mb-2 block">Mobile Recharge Frequency</label>
                    <div className="flex gap-2">
                      {['Low', 'Medium', 'High'].map(opt => (
                        <button key={opt} onClick={() => setFormData({...formData, recharge: opt})}
                          className={`flex-1 py-3 rounded-xl font-bold border transition-all ${formData.recharge === opt ? 'bg-primary text-white border-primary' : 'bg-background border-neutral/20 text-neutral'}`}>
                          {opt}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <label className="text-xs font-bold text-neutral uppercase mb-2 block">Bill Payment History</label>
                    <div className="flex gap-2">
                      {['Poor', 'Average', 'Good'].map(opt => (
                        <button key={opt} onClick={() => setFormData({...formData, billHistory: opt})}
                          className={`flex-1 py-3 rounded-xl font-bold border transition-all ${formData.billHistory === opt ? 'bg-primary text-white border-primary' : 'bg-background border-neutral/20 text-neutral'}`}>
                          {opt}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {/* STEP 3: Financials */}
            {step === 3 && (
              <motion.div key="step3" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="p-8">
                <h2 className="text-2xl font-black mb-6 flex items-center gap-2 uppercase tracking-tight">
                  <Wallet className="text-primary" /> Income & Savings
                </h2>
                <div className="space-y-4">
                  <input type="number" placeholder="Monthly Income (₹)" className="w-full p-4 bg-background border border-neutral/20 rounded-input outline-none focus:ring-2 focus:ring-primary/20 font-bold" 
                    onChange={(e) => setFormData({...formData, income: e.target.value})} />
                  <input type="number" placeholder="Current Savings (₹)" className="w-full p-4 bg-background border border-neutral/20 rounded-input outline-none focus:ring-2 focus:ring-primary/20 font-bold" 
                    onChange={(e) => setFormData({...formData, savings: e.target.value})} />
                </div>
              </motion.div>
            )}

            {/* STEP 4: RESULT REVEAL */}
            {step === 4 && (
              <motion.div key="step4" initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="p-10 text-center">
                <motion.div initial={{ y: 20 }} animate={{ y: 0 }} className="inline-block p-4 bg-primary/10 rounded-full text-primary mb-4">
                  <Trophy size={40} />
                </motion.div>
                <h2 className="text-xl font-bold text-neutral mb-2">Analysis Complete!</h2>
                <p className="text-neutral text-sm mb-8">BharatLens AI has verified your data.</p>
                
                <div className="relative inline-block mb-10">
                   <h1 className="text-7xl font-black text-text-primary italic tracking-tighter">
                    {displayScore}
                   </h1>
                   <span className="absolute -top-4 -right-8 bg-primary text-white text-xs px-2 py-1 rounded-full font-bold">PROBABLE</span>
                </div>

                <div className="bg-primary/5 p-6 rounded-2xl border-2 border-primary/20 mb-8">
                  <div className="flex items-center justify-center gap-2 text-primary font-bold mb-2">
                    <HandCoins size={20} /> Eligible Loan Amount
                  </div>
                  <h3 className="text-3xl font-black text-text-primary tracking-tight">₹{Math.floor(displayScore * 100)}</h3>
                </div>

                <button onClick={() => window.location.reload()} className="w-full py-4 bg-text-primary text-white rounded-xl font-bold hover:bg-opacity-90 transition-all">
                  Apply for Loan Now
                </button>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Navigation Buttons */}
          {step < 4 && (
            <div className="p-6 bg-gray-50 flex justify-between border-t border-neutral/10">
              <button disabled={step === 1} onClick={prevStep} className="flex items-center gap-2 font-bold text-neutral disabled:opacity-30">
                <ChevronLeft size={20} /> Back
              </button>
              <button onClick={nextStep} className="flex items-center gap-2 px-8 py-3 bg-primary text-white rounded-xl font-bold shadow-lg shadow-primary/20 hover:scale-105 transition-all">
                {step === 3 ? 'Generate Score' : 'Continue'} <ChevronRight size={20} />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CreditForm;