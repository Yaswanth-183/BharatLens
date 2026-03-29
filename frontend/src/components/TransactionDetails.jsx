import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { X, MapPin, Clock, AlertCircle, Smartphone, ArrowRight } from 'lucide-react';

const ShapBar = ({ label, impact }) => {
  const isHigh = impact > 3;
  const width = Math.min(100, (impact / 10) * 100);
  return (
    <div className="flex items-start gap-3 p-3 bg-background rounded-xl border border-neutral/5">
      <div className={`mt-1 w-2 h-2 rounded-full flex-shrink-0 ${isHigh ? 'bg-danger' : 'bg-warning'}`} />
      <div className="flex-1 min-w-0">
        <div className="flex justify-between items-center mb-1">
          <span className="text-xs font-bold text-text-primary truncate pr-2">{label}</span>
          <span className={`text-xs font-black flex-shrink-0 ${isHigh ? 'text-danger' : 'text-warning'}`}>
            +{impact.toFixed(1)}
          </span>
        </div>
        <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${width}%` }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className={`h-full rounded-full ${isHigh ? 'bg-danger' : 'bg-warning'}`}
          />
        </div>
      </div>
    </div>
  );
};

const TransactionDetails = ({ transaction, onClose, onBlock, onAllow }) => {
  const navigate = useNavigate();
  if (!transaction) return null;

  const shapFactors = [
    { label: `${transaction.loc} — unusual area`, impact: transaction.risk > 7 ? 3.2 : 1.1 },
    { label: `High amount ₹${transaction.amount}`, impact: transaction.risk > 7 ? 2.8 : 0.8 },
    { label: 'Unverified device fingerprint', impact: transaction.risk > 7 ? 2.4 : 0.5 },
    { label: 'Odd-hour transaction pattern', impact: transaction.risk > 7 ? 1.9 : 0.3 },
  ];

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/30 backdrop-blur-sm z-50 flex justify-end"
        onClick={onClose}
      >
        <motion.div
          initial={{ x: '100%' }}
          animate={{ x: 0 }}
          exit={{ x: '100%' }}
          transition={{ type: 'spring', damping: 28, stiffness: 300 }}
          onClick={(e) => e.stopPropagation()}
          className="w-full max-w-md h-full bg-white dark:bg-surface shadow-2xl overflow-y-auto flex flex-col"
        >
          {/* Header */}
          <div className={`p-6 ${transaction.risk > 7 ? 'bg-danger/5 border-b-2 border-danger/20' : 'bg-primary/5 border-b-2 border-primary/20'}`}>
            <div className="flex justify-between items-start mb-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-neutral mb-1">Transaction Detail</p>
                <h2 className="text-xl font-black text-text-primary">{transaction.user}</h2>
                <p className="text-sm text-neutral">{transaction.merchant}</p>
              </div>
              <button onClick={onClose} className="p-2 rounded-full hover:bg-gray-100 text-neutral transition-all">
                <X size={20} />
              </button>
            </div>
            <div className="flex items-end justify-between">
              <div>
                <p className="text-xs text-neutral font-bold uppercase">Amount</p>
                <p className="text-3xl font-black text-text-primary">₹{transaction.amount}</p>
              </div>
              <div className={`text-center px-4 py-2 rounded-2xl ${transaction.risk > 7 ? 'bg-danger/10' : 'bg-primary/10'}`}>
                <p className={`text-3xl font-black ${transaction.risk > 7 ? 'text-danger' : 'text-primary'}`}>
                  {transaction.risk}
                </p>
                <p className="text-xs font-bold text-neutral uppercase">Risk Score</p>
              </div>
            </div>
          </div>

          {/* Info */}
          <div className="p-6 space-y-3 border-b border-neutral/10">
            {[
              { label: 'Location', value: transaction.loc, icon: <MapPin size={14} /> },
              { label: 'Time', value: transaction.time, icon: <Clock size={14} /> },
              { label: 'Merchant', value: transaction.merchant, icon: <AlertCircle size={14} /> },
            ].map((row) => (
              <div key={row.label} className="flex justify-between items-center">
                <div className="flex items-center gap-2 text-neutral text-sm">{row.icon} {row.label}</div>
                <span className="text-sm font-bold text-text-primary">{row.value}</span>
              </div>
            ))}
          </div>

          {/* SHAP */}
          <div className="p-6 flex-1">
            <h3 className="text-xs font-bold text-neutral uppercase tracking-widest mb-3">
              AI Explanation — Why this risk?
            </h3>
            <div className="space-y-2">
              {shapFactors.map((f, i) => (
                <motion.div key={i} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.08 }}>
                  <ShapBar {...f} />
                </motion.div>
              ))}
            </div>
          </div>

          {/* Actions */}
          <div className="p-6 border-t border-neutral/10 space-y-3">
            <button
              onClick={() => { navigate('/analyze', { state: transaction }); onClose(); }}
              className="w-full flex items-center justify-center gap-2 border border-primary/30 text-primary py-3 rounded-xl font-bold hover:bg-primary/5 transition-all"
            >
              Deep Analyze <ArrowRight size={16} />
            </button>
            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={onBlock}
                className="bg-danger text-white py-3 rounded-xl font-bold hover:bg-danger/90 transition-all active:scale-95"
              >
                Block
              </button>
              <button
                onClick={onAllow}
                className="bg-primary text-white py-3 rounded-xl font-bold hover:bg-primary/90 transition-all active:scale-95"
              >
                Allow
              </button>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default TransactionDetails;