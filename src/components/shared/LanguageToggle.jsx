
import React from 'react';
import { useTranslation } from 'react-i18next';
import { Globe, ChevronDown } from 'lucide-react';

const LanguageToggle = () => {
  const { i18n } = useTranslation();

  const languages = [
    { code: 'en', label: 'English', short: 'EN' },
    { code: 'hi', label: 'हिन्दी', short: 'HI' },
    { code: 'ta', label: 'தமிழ்', short: 'TA' },
    { code: 'te', label: 'తెలుగు', short: 'TE' }
  ];

  return (
    <div className="relative group flex items-center gap-2 bg-white/10 border border-neutral/20 p-1.5 rounded-full px-3 transition-all hover:border-primary/50">
      <Globe size={16} className="text-primary" />
      <select
        value={i18n.language}
        onChange={(e) => i18n.changeLanguage(e.target.value)}
        className="bg-transparent text-xs font-bold uppercase outline-none cursor-pointer pr-4 appearance-none"
      >
        {languages.map((lang) => (
          <option key={lang.code} value={lang.code} className="text-black">
            {lang.short} — {lang.label}
          </option>
        ))}
      </select>
      <ChevronDown size={12} className="absolute right-2 pointer-events-none text-neutral" />
    </div>
  );
};

export default LanguageToggle;