import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Moon, Sun, LogOut, User, BarChart3, Search } from 'lucide-react';
import LanguageToggle from '../shared/LanguageToggle';
import { useTranslation } from 'react-i18next';

const Navbar = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const location = useLocation();
  const [dark, setDark] = useState(false);

  const toggleDark = () => {
    setDark(!dark);
    document.documentElement.classList.toggle('dark');
  };

  const navLinks = [
    { to: '/dashboard/banker', label: t('nav.analyze'), icon: <BarChart3 size={16} /> },
    { to: '/analyze', label: t('nav.analyze'), icon: <Search size={16} /> },
    { to: '/credit', label: t('nav.credit'), icon: <User size={16} /> },
  ];

  return (
    <nav className="h-16 flex items-center justify-between px-6 bg-white dark:bg-surface border-b border-neutral/10 shadow-sm sticky top-0 z-40">
      
      {/* Left: Brand */}
      <Link to="/" className="font-extrabold text-xl text-primary tracking-tight">
        {t('nav.brand')}
      </Link>

      {/* Center: Nav links (hidden on mobile) */}
      <div className="hidden md:flex items-center gap-1">
        {[
          { to: '/dashboard/banker', label: 'Banker View' },
          { to: '/analyze', label: t('nav.analyze') },
          { to: '/credit', label: t('nav.credit') },
        ].map((link) => (
          <Link
            key={link.to}
            to={link.to}
            className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all ${
              location.pathname === link.to
                ? 'bg-primary/10 text-primary'
                : 'text-neutral hover:text-text-primary hover:bg-gray-50'
            }`}
          >
            {link.label}
          </Link>
        ))}
      </div>

      {/* Right: Controls */}
      <div className="flex items-center gap-3">
        <LanguageToggle />

        <button
          onClick={toggleDark}
          className="p-2 rounded-lg text-neutral hover:bg-gray-100 dark:hover:bg-white/10 transition-all"
          title="Toggle dark mode"
        >
          {dark ? <Sun size={18} /> : <Moon size={18} />}
        </button>

        {/* Profile avatar */}
        <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold text-sm cursor-pointer">
          A
        </div>

        <button
          onClick={() => navigate('/')}
          className="p-2 rounded-lg text-neutral hover:text-danger hover:bg-red-50 transition-all"
          title="Logout"
        >
          <LogOut size={18} />
        </button>
      </div>
    </nav>
  );
};

export default Navbar;