import React, { useState, useEffect } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';
import { 
  Sun, 
  Moon, 
  Menu, 
  X, 
  Phone, 
  MessageSquare, 
  Clock, 
  MapPin, 
  Stethoscope 
} from 'lucide-react';

interface HeaderProps {
  onOpenOrderForm: () => void;
}

export default function Header({ onOpenOrderForm }: HeaderProps) {
  const { theme, toggleTheme } = useTheme();
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About Us', path: '/about' },
    { name: 'Services & Products', path: '/services' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'Contact Us', path: '/contact' }
  ];

  return (
    <header className="w-full z-50 transition-all duration-300">
      {/* Upper Info Bar - Hidden on small mobile */}
      <div className="bg-brand-primary text-white text-xs py-2 px-4 sm:px-6 md:px-8 flex flex-wrap justify-between items-center gap-2 border-b border-white/10">
        <div className="flex flex-wrap items-center gap-4 sm:gap-6">
          <a href="tel:08709676745" className="flex items-center gap-1.5 hover:text-green-100 transition-colors">
            <Phone className="w-3.5 h-3.5" />
            <span className="font-medium">+91 87096 76745</span>
          </a>
          <div className="hidden sm:flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5" />
            <span>Open Daily: 8:00 AM - 10:00 PM</span>
          </div>
          <div className="hidden md:flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5" />
            <span>Bela Bypass Road, Belaganj, Bihar</span>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <span className="bg-white/20 text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded">
            Pediatric & Family Care
          </span>
          <span className="hidden lg:inline text-slate-100">
            Regd No: BR-804403/MED
          </span>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <nav 
        id="main-navigation"
        className={`w-full transition-all duration-300 ${
          isScrolled 
            ? 'bg-white/95 dark:bg-slate-900/95 border-b border-slate-200 dark:border-slate-800 sticky top-0 shadow-sm py-3 z-50 backdrop-blur-md' 
            : 'bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 py-4'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
          
          {/* Geometric NS Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 bg-brand-primary rounded-lg flex items-center justify-center text-white font-bold font-display text-lg shadow-sm group-hover:scale-105 transition-transform duration-300">
              NS
            </div>
            <div>
              <h1 className="text-sm sm:text-base font-bold leading-tight uppercase tracking-wider text-slate-800 dark:text-white">
                Nidan Shishu Kendra
              </h1>
              <p className="text-[9px] text-emerald-600 dark:text-emerald-400 font-bold uppercase tracking-widest">
                Pharmacy & Healthcare
              </p>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                className={({ isActive }) => `
                  text-sm font-semibold transition-colors py-1 px-0.5 relative
                  ${isActive 
                    ? 'text-brand-primary' 
                    : 'text-slate-600 dark:text-slate-300 hover:text-brand-primary dark:hover:text-brand-primary'
                  }
                `}
              >
                {({ isActive }) => (
                  <>
                    <span>{link.name}</span>
                    {isActive && (
                      <span className="absolute bottom-[-10px] left-0 right-0 h-0.5 bg-brand-primary rounded-full" />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </div>

          {/* Actions: Theme, WhatsApp Order Button, Mobile Hamburger */}
          <div className="flex items-center gap-3">
            {/* Dark Mode Toggle */}
            <button
              onClick={toggleTheme}
              aria-label="Toggle theme mode"
              className="p-2 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 transition-colors"
            >
              {theme === 'dark' ? <Sun className="w-4.5 h-4.5" /> : <Moon className="w-4.5 h-4.5" />}
            </button>

            {/* Quick Order Button */}
            <button
              onClick={onOpenOrderForm}
              className="hidden sm:inline-block px-5 py-2.5 bg-brand-primary text-white rounded-full text-sm font-bold shadow-sm hover:shadow-md transition-all active:scale-98 cursor-pointer"
            >
              Order via WhatsApp
            </button>

            {/* Mobile Hamburger Button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="lg:hidden p-2 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              aria-label="Toggle main menu"
            >
              {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu Drawer */}
        {isOpen && (
          <div className="lg:hidden bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 shadow-xl py-4 px-4 transition-all duration-300 absolute w-full left-0">
            <div className="flex flex-col gap-3">
              {navLinks.map((link) => (
                <NavLink
                  key={link.path}
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className={({ isActive }) => `
                    px-4 py-2.5 rounded-xl text-sm font-medium transition-all
                    ${isActive 
                      ? 'bg-emerald-50 dark:bg-emerald-950/40 text-brand-primary font-semibold' 
                      : 'text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800/50 hover:text-brand-primary'
                    }
                  `}
                >
                  {link.name}
                </NavLink>
              ))}
              
              <div className="h-px bg-slate-100 dark:bg-slate-800 my-2" />
              
              <button
                onClick={() => {
                  setIsOpen(false);
                  onOpenOrderForm();
                }}
                className="w-full flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold py-3 rounded-xl transition-all"
              >
                <MessageSquare className="w-4 h-4 fill-white" />
                <span>Quick WhatsApp Order</span>
              </button>

              <div className="flex flex-col gap-1.5 text-center mt-3 text-xs text-slate-500 dark:text-slate-400">
                <p>📞 Emergency No: 08709676745</p>
                <p>📍 Bela bypass, Belaganj, Bihar</p>
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
