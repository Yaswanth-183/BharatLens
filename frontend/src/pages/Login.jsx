import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ShieldAlert, Globe, ChevronDown, Lock, Mail } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import useAuthStore from '../store/authStore';

const Login = () => {
  const { i18n } = useTranslation();
  const navigate = useNavigate();
  const login = useAuthStore((s) => s.login);

  const [role, setRole] = useState('banker');
  const [lang, setLang] = useState('en');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLangChange = (e) => {
    const val = e.target.value;
    setLang(val);
    i18n.changeLanguage(val);
  };

  const handleLogin = (e) => {
    e.preventDefault();
    // Extract name from email (e.g. lakshmi@gmail.com → Lakshmi)
    const rawName = email.split('@')[0];
    const userName = rawName.charAt(0).toUpperCase() + rawName.slice(1);
    login(role, lang, userName);
    if (role === 'banker') navigate('/dashboard/banker');
    else navigate('/dashboard/rural');
  };

  return (
    <div className="min-h-screen w-full flex flex-col md:flex-row bg-background font-sans">

      {/* LEFT */}
      <div className="w-full md:w-1/2 bg-primary/5 flex items-center justify-center p-8 relative overflow-hidden">
        <div className="absolute top-[-10%] left-[-10%] w-64 h-64 bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute bottom-[-10%] right-[-10%] w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="relative z-10 bg-white p-8 rounded-card shadow-2xl border border-neutral/10 max-w-sm w-full"
        >
          <div className="flex items-center gap-4 mb-6">
            <div className="p-3 bg-danger/10 rounded-full">
              <ShieldAlert className="text-danger w-8 h-8" />
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-neutral">Real-time Alert</p>
              <p className="text-sm font-medium text-danger">Threat Neutralized</p>
            </div>
          </div>
          <h2 className="text-2xl font-bold text-text-primary mb-2 leading-tight">
            ₹18,500 का संदिग्ध लेनदेन रोका गया
          </h2>
          <p className="text-neutral font-medium italic">"Fraud Alert Prevented"</p>
          <div className="mt-8 pt-6 border-t border-neutral/10 flex justify-between items-center">
            <div className="flex -space-x-2">
              {[1, 2, 3].map((i) => (
                <div key={i} className="w-8 h-8 rounded-full border-2 border-white bg-neutral/20" />
              ))}
            </div>
            <span className="text-xs font-bold text-primary">BharatLens AI Active</span>
          </div>
        </motion.div>
      </div>

      {/* RIGHT */}
      <div className="w-full md:w-1/2 flex items-center justify-center p-8 bg-white">
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="max-w-md w-full"
        >
          <div className="mb-10">
            <h1 className="text-4xl font-extrabold text-primary mb-2 tracking-tight">BharatLens</h1>
            <p className="text-neutral font-medium">Empowering India's Financial Future</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-5">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-xs font-bold text-neutral uppercase ml-1">Interface</label>
                <div className="relative">
                  <select
                    value={role}
                    onChange={(e) => setRole(e.target.value)}
                    className="w-full appearance-none bg-surface border border-neutral/20 p-3 rounded-input text-sm font-semibold focus:ring-2 focus:ring-primary outline-none"
                  >
                    <option value="banker">Banker / NBFC</option>
                    <option value="rural">Rural User</option>
                  </select>
                  <ChevronDown className="absolute right-3 top-3.5 text-neutral" size={16} />
                </div>
              </div>
              <div className="space-y-1">
                <label className="text-xs font-bold text-neutral uppercase ml-1">Language</label>
                <div className="relative">
                  <select
                    value={lang}
                    onChange={handleLangChange}
                    className="w-full appearance-none bg-surface border border-neutral/20 p-3 rounded-input text-sm font-semibold focus:ring-2 focus:ring-primary outline-none"
                  >
                    <option value="en">English</option>
                    <option value="hi">हिन्दी</option>
                    <option value="ta">தமிழ்</option>
                    <option value="te">తెలుగు</option>
                  </select>
                  <Globe className="absolute right-3 top-3.5 text-neutral" size={16} />
                </div>
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-neutral uppercase ml-1">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-3 top-3.5 text-neutral" size={18} />
                <input
                  type="email"
                  placeholder="yourname@organization.com"
                  className="w-full bg-surface border border-neutral/20 p-3 pl-10 rounded-input outline-none focus:ring-2 focus:ring-primary"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-neutral uppercase ml-1">Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-3.5 text-neutral" size={18} />
                <input
                  type="password"
                  placeholder="••••••••"
                  className="w-full bg-surface border border-neutral/20 p-3 pl-10 rounded-input outline-none focus:ring-2 focus:ring-primary"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>
            </div>

            <div className="flex items-center justify-between text-sm py-1">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" className="accent-primary" />
                <span className="text-neutral font-medium">Remember me</span>
              </label>
              <a href="#" className="text-primary font-bold hover:underline">Forgot?</a>
            </div>

            <motion.button
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              className="w-full bg-primary text-white font-bold py-4 rounded-input shadow-lg shadow-primary/30 hover:bg-primary/90 transition-all mt-2"
            >
              Access Dashboard
            </motion.button>
          </form>
        </motion.div>
      </div>
    </div>
  );
};

export default Login;