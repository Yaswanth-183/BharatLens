import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Moon, Sun, LogOut, BarChart3, Search, CreditCard, Home } from 'lucide-react';
import LanguageToggle from '../shared/LanguageToggle';
import useAuthStore from '../../store/authStore';

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [dark, setDark] = useState(false);
  const { role, logout } = useAuthStore();

  const toggleDark = () => {
    setDark(!dark);
    document.documentElement.classList.toggle('dark');
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  // Different nav links based on role
  const bankerLinks = [
    { to: '/dashboard/banker', label: 'Dashboard', icon: <BarChart3 size={15} /> },
    { to: '/analyze', label: 'Analyze', icon: <Search size={15} /> },
  ];

  const ruralLinks = [
    { to: '/dashboard/rural', label: 'Home', icon: <Home size={15} /> },
    { to: '/credit', label: 'Credit Score', icon: <CreditCard size={15} /> },
  ];

  const links = role === 'banker' ? bankerLinks : ruralLinks;

  return (
    <nav className="h-16 flex items-center justify-between px-6 bg-white dark:bg-surface border-b border-neutral/10 shadow-sm sticky top-0 z-40">

      {/* Brand */}
      <Link
        to={role === 'banker' ? '/dashboard/banker' : '/dashboard/rural'}
        className="font-extrabold text-xl text-primary tracking-tight"
      >
        BharatLens
      </Link>

      {/* Role-aware nav links */}
      <div className="hidden md:flex items-center gap-1">
        {links.map((link) => (
          <Link
            key={link.to}
            to={link.to}
            className={`flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-semibold transition-all ${
              location.pathname === link.to
                ? 'bg-primary/10 text-primary'
                : 'text-neutral hover:text-text-primary hover:bg-gray-50 dark:hover:bg-white/5'
            }`}
          >
            {link.icon} {link.label}
          </Link>
        ))}
      </div>

      {/* Right controls */}
      <div className="flex items-center gap-3">
        {/* Role badge */}
        <span className={`hidden sm:block text-xs font-bold px-3 py-1 rounded-full ${
          role === 'banker'
            ? 'bg-blue-50 text-blue-600'
            : 'bg-primary/10 text-primary'
        }`}>
          {role === 'banker' ? 'Banker View' : 'Rural User'}
        </span>

        <LanguageToggle />

        <button
          onClick={toggleDark}
          className="p-2 rounded-lg text-neutral hover:bg-gray-100 dark:hover:bg-white/10 transition-all"
        >
          {dark ? <Sun size={18} /> : <Moon size={18} />}
        </button>

        {/* Avatar */}
        <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold text-sm">
          {role === 'banker' ? 'B' : 'R'}
        </div>

        {/* Logout */}
        <button
          onClick={handleLogout}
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