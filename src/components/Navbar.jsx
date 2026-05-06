import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { NavLink } from 'react-router-dom';
import NotificationDropdown from './NotificationDropdown';

const navLinks = [
  {
    to: '/dashboard',
    label: 'Home',
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        <path d="M3 10L10 3L17 10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M5 8.5V16C5 16.55 5.45 17 6 17H8.5V13C8.5 12.45 8.95 12 9.5 12H10.5C11.05 12 11.5 12.45 11.5 13V17H14C14.55 17 15 16.55 15 16V8.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    to: '/network',
    label: 'Network',
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        <circle cx="10" cy="6" r="2.5" stroke="currentColor" strokeWidth="1.5"/>
        <circle cx="4" cy="14" r="2" stroke="currentColor" strokeWidth="1.5"/>
        <circle cx="16" cy="14" r="2" stroke="currentColor" strokeWidth="1.5"/>
        <path d="M8 7.5L5.5 12.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
        <path d="M12 7.5L14.5 12.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    to: '/projects',
    label: 'Projects',
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        <rect x="3" y="4" width="14" height="12" rx="2" stroke="currentColor" strokeWidth="1.5"/>
        <path d="M7 4V2.5C7 2.22 7.22 2 7.5 2H12.5C12.78 2 13 2.22 13 2.5V4" stroke="currentColor" strokeWidth="1.5"/>
        <path d="M3 9H17" stroke="currentColor" strokeWidth="1.5"/>
        <circle cx="10" cy="9" r="1.5" fill="currentColor"/>
      </svg>
    ),
  },
  {
    to: '/messages',
    label: 'Messages',
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        <path d="M3 5C3 4.45 3.45 4 4 4H16C16.55 4 17 4.45 17 5V13C17 13.55 16.55 14 16 14H6L3 17V5Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
        <path d="M7 8H13" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/>
        <path d="M7 11H11" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/>
      </svg>
    ),
    badge: 3,
  },
];

// Mobile bottom nav includes Profile
const mobileNavLinks = [
  ...navLinks,
  {
    to: '/profile',
    label: 'Profile',
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        <circle cx="10" cy="7" r="3.5" stroke="currentColor" strokeWidth="1.5"/>
        <path d="M3 18C3 14.5 6 12 10 12C14 12 17 14.5 17 18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
  },
];

export default function Navbar() {
  const [searchFocused, setSearchFocused] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [notifOpen, setNotifOpen] = useState(false);
  const [isDark, setIsDark] = useState(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('pcx-theme') !== 'light';
    }
    return true;
  });

  // Apply theme
  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.remove('light-mode');
      localStorage.setItem('pcx-theme', 'dark');
    } else {
      root.classList.add('light-mode');
      localStorage.setItem('pcx-theme', 'light');
    }
  }, [isDark]);

  return (
    <motion.nav
      className="fixed top-0 left-0 right-0 z-50 border-b border-white/5 nav-blur"
      style={{
        background: isDark ? 'rgba(10, 22, 40, 0.85)' : 'rgba(255, 255, 255, 0.85)',
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
      }}
      initial={{ y: -60 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center gap-4">
        {/* Logo */}
        <NavLink to="/dashboard" className="flex items-center gap-2.5 shrink-0">
          <div
            className="w-9 h-9 rounded-xl flex items-center justify-center"
            style={{
              background: 'linear-gradient(135deg, #2563eb 0%, #7c3aed 100%)',
              boxShadow: '0 0 20px rgba(37, 99, 235, 0.3)',
            }}
          >
            <svg width="18" height="18" viewBox="0 0 40 40" fill="none">
              <circle cx="20" cy="20" r="5" fill="white"/>
              <circle cx="20" cy="6" r="3" fill="rgba(255,255,255,0.8)"/>
              <circle cx="8" cy="32" r="3" fill="rgba(255,255,255,0.8)"/>
              <circle cx="32" cy="32" r="3" fill="rgba(255,255,255,0.8)"/>
              <line x1="20" y1="15" x2="20" y2="9" stroke="rgba(255,255,255,0.5)" strokeWidth="1.5"/>
              <line x1="16" y1="24" x2="10" y2="30" stroke="rgba(255,255,255,0.5)" strokeWidth="1.5"/>
              <line x1="24" y1="24" x2="30" y2="30" stroke="rgba(255,255,255,0.5)" strokeWidth="1.5"/>
            </svg>
          </div>
          <span className="font-bold text-lg hidden sm:block" style={{ color: isDark ? 'white' : '#0a1628' }}>
            Pantnagar<span className="text-electric-light"> X</span>
          </span>
        </NavLink>

        {/* Search Bar */}
        <div className="flex-1 max-w-md mx-auto relative">
          <motion.div
            className="relative"
            animate={searchFocused ? { scale: 1.02 } : { scale: 1 }}
            transition={{ duration: 0.2 }}
          >
            <svg
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500"
              width="16" height="16" viewBox="0 0 16 16" fill="none"
            >
              <circle cx="7" cy="7" r="5" stroke="currentColor" strokeWidth="1.5"/>
              <path d="M11 11L14 14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
            <input
              id="search-bar"
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onFocus={() => setSearchFocused(true)}
              onBlur={() => setSearchFocused(false)}
              placeholder="Search people, projects, skills..."
              className="w-full pl-10 pr-4 py-2 rounded-xl text-sm bg-white/5 border border-white/10 text-slate-200 placeholder-slate-500 outline-none transition-all duration-300 focus:border-electric/50 focus:bg-white/8 focus:shadow-[0_0_0_3px_rgba(37,99,235,0.1)]"
            />
          </motion.div>
        </div>

        {/* Nav Links (Desktop) */}
        <div className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `relative flex flex-col items-center px-4 py-2 rounded-xl text-xs font-medium transition-all duration-200 group ${
                  isActive
                    ? 'text-electric-light bg-electric/10'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-white/5'
                }`
              }
            >
              <div className="relative">
                {link.icon}
                {link.badge && (
                  <span className="absolute -top-1.5 -right-2 w-4 h-4 rounded-full bg-red-500 text-white text-[10px] font-bold flex items-center justify-center">
                    {link.badge}
                  </span>
                )}
              </div>
              <span className="mt-0.5">{link.label}</span>
            </NavLink>
          ))}
        </div>

        {/* Right: Dark Mode + Notifications + Profile */}
        <div className="flex items-center gap-2">
          {/* Dark Mode Toggle */}
          <motion.button
            id="btn-dark-mode"
            onClick={() => setIsDark(!isDark)}
            className="relative p-2 rounded-xl text-slate-400 hover:text-white hover:bg-white/5 transition-colors cursor-pointer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
          >
            <AnimatePresence mode="wait">
              {isDark ? (
                <motion.svg
                  key="sun"
                  width="18" height="18" viewBox="0 0 18 18" fill="none"
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <circle cx="9" cy="9" r="3.5" stroke="currentColor" strokeWidth="1.5"/>
                  <path d="M9 2V3.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                  <path d="M9 14.5V16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                  <path d="M2 9H3.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                  <path d="M14.5 9H16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                  <path d="M4.05 4.05L5.1 5.1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                  <path d="M12.9 12.9L13.95 13.95" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                  <path d="M4.05 13.95L5.1 12.9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                  <path d="M12.9 5.1L13.95 4.05" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                </motion.svg>
              ) : (
                <motion.svg
                  key="moon"
                  width="18" height="18" viewBox="0 0 18 18" fill="none"
                  initial={{ rotate: 90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: -90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <path d="M15 10.5C14 13.5 11.5 15.5 8.5 15.5C4.9 15.5 2 12.6 2 9C2 5.9 4 3.5 7 2.5C6 5 7 8.5 9.5 10.5C11 11.7 13 12 15 10.5Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
                </motion.svg>
              )}
            </AnimatePresence>
          </motion.button>

          {/* Notification Bell */}
          <div className="relative">
            <motion.button
              id="btn-notifications"
              onClick={() => setNotifOpen(!notifOpen)}
              className={`relative p-2 rounded-xl transition-colors cursor-pointer ${
                notifOpen
                  ? 'text-electric-light bg-electric/10'
                  : 'text-slate-400 hover:text-white hover:bg-white/5'
              }`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path d="M10 2C7.24 2 5 4.24 5 7V10.5L3.5 13.5C3.22 14.06 3.62 14.7 4.24 14.7H15.76C16.38 14.7 16.78 14.06 16.5 13.5L15 10.5V7C15 4.24 12.76 2 10 2Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
                <path d="M8 15.5C8 16.6 8.9 17.5 10 17.5C11.1 17.5 12 16.6 12 15.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
              </svg>
              <motion.span
                className="absolute top-1 right-1 w-3 h-3 rounded-full bg-red-500 border-2 flex items-center justify-center text-[7px] font-bold text-white"
                style={{ borderColor: isDark ? '#0a1628' : '#ffffff' }}
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                3
              </motion.span>
            </motion.button>

            {/* Notification Dropdown */}
            <NotificationDropdown isOpen={notifOpen} onClose={() => setNotifOpen(false)} />
          </div>

          {/* Profile Avatar */}
          <NavLink to="/profile">
            <motion.div
              id="btn-profile-avatar"
              className="w-9 h-9 rounded-xl flex items-center justify-center text-sm font-bold text-white cursor-pointer border-2 border-transparent hover:border-electric/50 transition-all"
              style={{ background: 'linear-gradient(135deg, #2563eb, #7c3aed)' }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              AS
            </motion.div>
          </NavLink>
        </div>
      </div>

      {/* Mobile Bottom Nav — with Profile tab */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 border-t border-white/5 z-50 px-1 py-1"
        style={{
          background: isDark ? 'rgba(10, 22, 40, 0.95)' : 'rgba(255, 255, 255, 0.95)',
          backdropFilter: 'blur(20px)',
        }}
      >
        <div className="flex items-center justify-around">
          {mobileNavLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `relative flex flex-col items-center px-2 py-1.5 rounded-xl text-[10px] font-medium transition-all ${
                  isActive
                    ? 'text-electric-light'
                    : 'text-slate-500 hover:text-slate-300'
                }`
              }
            >
              <div className="relative">
                {link.icon}
                {link.badge && (
                  <span className="absolute -top-1 -right-1.5 w-3.5 h-3.5 rounded-full bg-red-500 text-white text-[8px] font-bold flex items-center justify-center">
                    {link.badge}
                  </span>
                )}
              </div>
              <span className="mt-0.5">{link.label}</span>
            </NavLink>
          ))}
        </div>
      </div>
    </motion.nav>
  );
}
