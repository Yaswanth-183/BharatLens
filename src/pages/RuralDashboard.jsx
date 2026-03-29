//RuralDashboard.jsx
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  User, 
  ShieldCheck, 
  TrendingUp, 
  ArrowRight, 
  MessageCircle, 
  Mic, 
  History, 
  AlertCircle,
  ChevronRight
} from 'lucide-react';

const RuralDashboard = () => {
  // Dummy data for the "Life Assistant" feel
  const [transactions] = useState([
    { id: 1, name: 'Seeds Store', amount: '1,200', status: 'Safe', date: 'Today' },
    { id: 2, name: 'Unknown User', amount: '8,500', status: 'Flagged', date: 'Yesterday' },
    { id: 3, name: 'Electric Bill', amount: '450', status: 'Safe', date: '25 Mar' },
    { id: 4, name: 'Fertilizer Co.', amount: '3,100', status: 'Safe', date: '20 Mar' },
    { id: 5, name: 'Milk Dairy', amount: '800', status: 'Safe', date: '18 Mar' },
  ]);

  return (
    <div className="min-h-screen bg-[#FAFAF8] pb-24 font-sans">
      {/* 1. GREETING & TRUST SCORE HERO */}
      <div className="bg-primary pt-12 pb-20 px-6 rounded-b-[40px] shadow-lg relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-10 -mt-10 blur-2xl" />
        
        <div className="flex justify-between items-center relative z-10">
          <div>
            <h1 className="text-white text-3xl font-extrabold tracking-tight">नमस्ते, Lakshmi</h1>
            <p className="text-white/80 font-medium">Your money is safe today</p>
          </div>
          <div className="relative flex items-center justify-center">
            {/* Trust Score Ring */}
            <svg className="w-20 h-20 transform -rotate-90">
              <circle cx="40" cy="40" r="34" stroke="currentColor" strokeWidth="6" fill="transparent" className="text-white/20" />
              <circle cx="40" cy="40" r="34" stroke="currentColor" strokeWidth="6" fill="transparent" 
                strokeDasharray="213" strokeDashoffset={213 - (213 * 78) / 100} 
                className="text-white transition-all duration-1000 ease-out" 
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center text-white">
              <span className="text-lg font-black leading-none">78</span>
              <span className="text-[10px] font-bold uppercase opacity-80">Trust</span>
            </div>
          </div>
        </div>
      </div>

      {/* 2. LOAN ELIGIBILITY (Floating Card) */}
      <motion.div 
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="mx-6 -mt-10 bg-white rounded-[24px] p-6 shadow-xl border border-neutral/5 relative z-20"
      >
        <div className="flex items-center gap-3 mb-4">
          <div className="p-2 bg-primary/10 rounded-lg text-primary">
            <TrendingUp size={24} />
          </div>
          <h2 className="font-bold text-lg text-text-primary">New Loan for You</h2>
        </div>
        <div className="flex items-end justify-between">
          <div>
            <p className="text-neutral text-sm font-bold uppercase tracking-wide">Eligible Amount</p>
            <p className="text-4xl font-black text-primary">₹50,000</p>
          </div>
          <button className="bg-primary text-white px-6 py-3 rounded-xl font-bold flex items-center gap-2 hover:scale-105 active:scale-95 transition-all shadow-lg shadow-primary/30">
            Apply <ArrowRight size={18} />
          </button>
        </div>
      </motion.div>

      {/* 3. TRANSACTION SAFETY LIST */}
      <div className="px-6 mt-10">
        <div className="flex justify-between items-center mb-4">
          <h3 className="font-bold text-xl flex items-center gap-2">
            <History size={20} className="text-neutral" /> Recent Activity
          </h3>
          <button className="text-primary font-bold text-sm">View All</button>
        </div>
        <div className="space-y-3">
          {transactions.map((tx, i) => (
            <motion.div 
              key={tx.id}
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: i * 0.1 }}
              className="bg-white p-4 rounded-2xl flex items-center justify-between border border-neutral/5 shadow-sm active:bg-gray-50 transition-colors"
            >
              <div className="flex items-center gap-4">
                <div className={`p-3 rounded-full ${tx.status === 'Safe' ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-600'}`}>
                  {tx.status === 'Safe' ? <ShieldCheck size={20} /> : <AlertCircle size={20} />}
                </div>
                <div>
                  <p className="font-bold text-text-primary">{tx.name}</p>
                  <p className="text-xs text-neutral">{tx.date}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="font-black text-text-primary">₹{tx.amount}</p>
                <span className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded-full ${
                  tx.status === 'Safe' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                }`}>
                  {tx.status}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* 4. CHATBOT FLOATING ENTRY (Mobile Bottom Navbar) */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-white/80 backdrop-blur-lg border-t border-neutral/10 flex justify-between items-center px-8 z-50">
        <div className="flex flex-col items-center text-primary">
          <History size={24} />
          <span className="text-[10px] font-bold mt-1">History</span>
        </div>
        
        {/* Floating AI Assistant Button */}
        <motion.button 
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          className="bg-primary w-16 h-16 rounded-full -mt-12 shadow-2xl flex items-center justify-center text-white border-4 border-[#FAFAF8]"
        >
          <Mic size={32} />
        </motion.button>

        <div className="flex flex-col items-center text-neutral/50">
          <User size={24} />
          <span className="text-[10px] font-bold mt-1">Profile</span>
        </div>
      </div>

      {/* Simple Voice Assistant Prompt */}
      <div className="fixed bottom-24 left-6 right-6">
        <div className="bg-surface p-4 rounded-2xl border border-primary/20 flex items-center justify-between shadow-lg">
          <div className="flex items-center gap-3">
             <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-white">
                <MessageCircle size={16} />
             </div>
             <p className="text-sm font-bold text-primary italic">"Can I get a loan for my tractor?"</p>
          </div>
          <ChevronRight size={20} className="text-primary" />
        </div>
      </div>
    </div>
  );
};

export default RuralDashboard;