import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import useAuthStore from '../store/authStore';
import Chatbot from '../components/Chatbot';
import {
  ShieldCheck, TrendingUp, ArrowRight,
  History, AlertCircle, CreditCard,
} from 'lucide-react';

const TRANSACTIONS = [
  { id: 1, name: 'Seeds Store', amount: '1,200', status: 'Safe', date: 'Today' },
  { id: 2, name: 'Unknown User', amount: '8,500', status: 'Flagged', date: 'Yesterday' },
  { id: 3, name: 'Electric Bill', amount: '450', status: 'Safe', date: '25 Mar' },
  { id: 4, name: 'Fertilizer Co.', amount: '3,100', status: 'Safe', date: '20 Mar' },
  { id: 5, name: 'Milk Dairy', amount: '800', status: 'Safe', date: '18 Mar' },
];

const GREETINGS = {
  en: (name) => `Hello, ${name}`,
  hi: (name) => `नमस्ते, ${name}`,
  ta: (name) => `வணக்கம், ${name}`,
  te: (name) => `నమస్కారం, ${name}`,
};

const SAFE_MSG = {
  en: 'Your money is safe today',
  hi: 'आज आपका पैसा सुरक्षित है',
  ta: 'இன்று உங்கள் பணம் பாதுகாப்பானது',
  te: 'ఈరోజు మీ డబ్బు సురక్షితంగా ఉంది',
};

const STATUS_LABEL = {
  en: { Safe: 'Safe', Flagged: 'Flagged' },
  hi: { Safe: 'सुरक्षित', Flagged: 'संदिग्ध' },
  ta: { Safe: 'பாதுகாப்பு', Flagged: 'சந்தேகம்' },
  te: { Safe: 'సురక్షితం', Flagged: 'అనుమానం' },
};

const RuralDashboard = () => {
  const navigate = useNavigate();
  const { language, userName } = useAuthStore();
  const [showChat, setShowChat] = useState(false);

  const greetFn = GREETINGS[language] || GREETINGS.en;
  const safeMsg = SAFE_MSG[language] || SAFE_MSG.en;
  const statusLabels = STATUS_LABEL[language] || STATUS_LABEL.en;

  return (
    <div className="min-h-screen bg-background pb-10 font-sans">

      {/* Hero */}
      <div className="bg-primary pt-10 pb-20 px-6 rounded-b-[40px] shadow-lg relative overflow-hidden">
        <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full -mr-16 -mt-16" />
        <div className="flex justify-between items-center relative z-10">
          <div>
            <h1 className="text-white text-3xl font-extrabold tracking-tight">
              {greetFn(userName)}
            </h1>
            <p className="text-white/80 font-medium mt-1">{safeMsg}</p>
          </div>
          {/* Trust score ring */}
          <div className="relative flex items-center justify-center">
            <svg className="w-20 h-20 transform -rotate-90">
              <circle cx="40" cy="40" r="34" stroke="white" strokeOpacity="0.2" strokeWidth="6" fill="transparent" />
              <circle cx="40" cy="40" r="34" stroke="white" strokeWidth="6" fill="transparent"
                strokeDasharray="213"
                strokeDashoffset={213 - (213 * 78) / 100}
                strokeLinecap="round"
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center text-white">
              <span className="text-lg font-black leading-none">78</span>
              <span className="text-[9px] font-bold uppercase opacity-80">Trust</span>
            </div>
          </div>
        </div>
      </div>

      {/* Loan card */}
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="mx-6 -mt-10 bg-white rounded-[24px] p-6 shadow-xl border border-neutral/5 relative z-20"
      >
        <div className="flex items-center gap-3 mb-4">
          <div className="p-2 bg-primary/10 rounded-lg text-primary">
            <TrendingUp size={22} />
          </div>
          <h2 className="font-bold text-lg text-text-primary">
            {language === 'hi' ? 'नया लोन उपलब्ध' :
             language === 'ta' ? 'புதிய கடன்' :
             language === 'te' ? 'కొత్త రుణం' :
             'Pre-Approved Loan'}
          </h2>
        </div>
        <div className="flex items-end justify-between">
          <div>
            <p className="text-neutral text-xs font-bold uppercase tracking-wide mb-1">
              {language === 'hi' ? 'पात्र राशि' :
               language === 'ta' ? 'தகுதியான தொகை' :
               language === 'te' ? 'అర్హత మొత్తం' :
               'Eligible Amount'}
            </p>
            <p className="text-4xl font-black text-primary">₹50,000</p>
            <p className="text-xs text-neutral mt-1">Kisan Microloan · 12 months · 8.5% p.a.</p>
          </div>
          <button
            onClick={() => navigate('/credit')}
            className="bg-primary text-white px-5 py-3 rounded-xl font-bold flex items-center gap-2 hover:scale-105 active:scale-95 transition-all shadow-lg shadow-primary/30"
          >
            {language === 'hi' ? 'आवेदन करें' :
             language === 'ta' ? 'விண்ணப்பி' :
             language === 'te' ? 'దరఖాస్తు' :
             'Apply'} <ArrowRight size={16} />
          </button>
        </div>
      </motion.div>

      {/* Credit score shortcut */}
      <div className="mx-6 mt-4">
        <button
          onClick={() => navigate('/credit')}
          className="w-full flex items-center justify-between p-4 bg-white rounded-2xl border border-neutral/10 shadow-sm hover:border-primary/30 transition-all"
        >
          <div className="flex items-center gap-3">
            <div className="p-2 bg-primary/10 rounded-lg text-primary">
              <CreditCard size={20} />
            </div>
            <div className="text-left">
              <p className="font-bold text-text-primary text-sm">
                {language === 'hi' ? 'क्रेडिट स्कोर देखें' :
                 language === 'ta' ? 'கடன் மதிப்பெண் பார்க்க' :
                 language === 'te' ? 'క్రెడిట్ స్కోర్ చూడండి' :
                 'Check Your Credit Score'}
              </p>
              <p className="text-xs text-neutral">
                {language === 'hi' ? 'वैकल्पिक स्कोर पाएं' :
                 'Get your BharatLens alternative score'}
              </p>
            </div>
          </div>
          <ArrowRight size={18} className="text-primary" />
        </button>
      </div>

      {/* Transactions */}
      <div className="px-6 mt-6">
        <div className="flex justify-between items-center mb-4">
          <h3 className="font-bold text-lg text-text-primary flex items-center gap-2">
            <History size={18} className="text-neutral" />
            {language === 'hi' ? 'हाल की गतिविधि' :
             language === 'ta' ? 'சமீபத்திய செயல்பாடு' :
             language === 'te' ? 'ఇటీవలి కార్యకలాపం' :
             'Recent Activity'}
          </h3>
          <button className="text-primary font-bold text-sm">
            {language === 'hi' ? 'सब देखें' : 'View All'}
          </button>
        </div>
        <div className="space-y-3">
          {TRANSACTIONS.map((tx, i) => (
            <motion.div
              key={tx.id}
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: i * 0.08 }}
              className="bg-white p-4 rounded-2xl flex items-center justify-between border border-neutral/5 shadow-sm"
            >
              <div className="flex items-center gap-3">
                <div className={`p-2.5 rounded-full ${tx.status === 'Safe' ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-500'}`}>
                  {tx.status === 'Safe' ? <ShieldCheck size={18} /> : <AlertCircle size={18} />}
                </div>
                <div>
                  <p className="font-bold text-text-primary text-sm">{tx.name}</p>
                  <p className="text-xs text-neutral">{tx.date}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="font-black text-text-primary">₹{tx.amount}</p>
                <span className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded-full ${
                  tx.status === 'Safe' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-600'
                }`}>
                  {statusLabels[tx.status]}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Chatbot toggle */}
      <div className="mx-6 mt-6">
        <button
          onClick={() => setShowChat(!showChat)}
          className="w-full flex items-center justify-between p-4 bg-primary text-white rounded-2xl font-bold shadow-lg shadow-primary/30 hover:bg-primary/90 transition-all"
        >
          <span>
            {showChat
              ? (language === 'hi' ? 'सहायक बंद करें' : 'Close Assistant')
              : (language === 'hi' ? '💬 AI सहायक खोलें' :
                 language === 'ta' ? '💬 AI உதவியாளர்' :
                 language === 'te' ? '💬 AI సహాయకుడు' :
                 '💬 Open AI Assistant')}
          </span>
          <ArrowRight size={18} className={`transition-transform ${showChat ? 'rotate-90' : ''}`} />
        </button>
        {showChat && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mt-4">
            <Chatbot />
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default RuralDashboard;