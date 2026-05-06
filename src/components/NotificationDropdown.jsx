import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const initialNotifications = [
  {
    id: 'n1',
    type: 'connection',
    name: 'Riya Chauhan',
    branch: 'ECE • 2nd Year',
    gradient: 'linear-gradient(135deg, #8b5cf6, #ec4899)',
    message: 'wants to connect with you',
    time: '5m ago',
    read: false,
  },
  {
    id: 'n2',
    type: 'match',
    icon: '🎯',
    message: '3 people match your React + ML project',
    detail: 'Priya Verma, Rohit Pandey, and 1 more',
    time: '15m ago',
    read: false,
  },
  {
    id: 'n3',
    type: 'view',
    name: 'Karan Bisht',
    gradient: 'linear-gradient(135deg, #f59e0b, #ef4444)',
    message: 'viewed your profile',
    time: '1h ago',
    read: false,
  },
  {
    id: 'n4',
    type: 'connection',
    name: 'Deepak Rawat',
    branch: 'IT • 3rd Year',
    gradient: 'linear-gradient(135deg, #0ea5e9, #6366f1)',
    message: 'wants to connect with you',
    time: '2h ago',
    read: true,
  },
  {
    id: 'n5',
    type: 'match',
    icon: '🚀',
    message: 'New project match: Smart Irrigation System',
    detail: 'Requires Python, IoT — 92% match with your skills',
    time: '3h ago',
    read: true,
  },
  {
    id: 'n6',
    type: 'view',
    name: 'Dr. Meera Joshi',
    gradient: 'linear-gradient(135deg, #22c55e, #16a34a)',
    message: 'viewed your profile',
    time: '5h ago',
    read: true,
  },
  {
    id: 'n7',
    type: 'achievement',
    icon: '🏆',
    message: 'Congratulations! You reached 248 connections',
    detail: 'You\'re in the top 10% of GBPUAT network',
    time: '1d ago',
    read: true,
  },
];

export default function NotificationDropdown({ isOpen, onClose }) {
  const [notifications, setNotifications] = useState(initialNotifications);
  const [filter, setFilter] = useState('all'); // all, unread, connections, matches

  const unreadCount = notifications.filter(n => !n.read).length;

  const getInitials = (name) => name?.split(' ').map(n => n[0]).join('') || '';

  const markAllRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  const handleAccept = (id) => {
    setNotifications(prev =>
      prev.map(n => n.id === id ? { ...n, type: 'accepted', message: 'is now your connection!', read: true } : n)
    );
  };

  const handleDecline = (id) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  };

  const filtered = notifications.filter(n => {
    if (filter === 'unread') return !n.read;
    if (filter === 'connections') return n.type === 'connection' || n.type === 'accepted';
    if (filter === 'matches') return n.type === 'match';
    return true;
  });

  const typeIcons = {
    connection: '🤝',
    accepted: '✅',
    match: '🎯',
    view: '👁️',
    achievement: '🏆',
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            className="fixed inset-0 z-40"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />

          {/* Dropdown */}
          <motion.div
            className="absolute right-0 top-full mt-2 w-[380px] max-h-[520px] rounded-2xl overflow-hidden z-50"
            style={{
              background: 'rgba(15, 29, 50, 0.97)',
              backdropFilter: 'blur(20px)',
              border: '1px solid rgba(37,99,235,0.15)',
              boxShadow: '0 20px 60px rgba(0,0,0,0.5)',
            }}
            initial={{ opacity: 0, y: -10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.95 }}
            transition={{ duration: 0.2 }}
          >
            {/* Header */}
            <div className="px-5 py-4 border-b border-white/5">
              <div className="flex items-center justify-between">
                <h3 className="text-base font-bold text-white">Notifications</h3>
                {unreadCount > 0 && (
                  <button
                    onClick={markAllRead}
                    className="text-[11px] text-electric-light hover:text-white transition-colors cursor-pointer font-medium"
                  >
                    Mark all read
                  </button>
                )}
              </div>

              {/* Filter Tabs */}
              <div className="flex gap-1.5 mt-3">
                {[
                  { key: 'all', label: 'All' },
                  { key: 'unread', label: `Unread (${unreadCount})` },
                  { key: 'connections', label: 'Requests' },
                  { key: 'matches', label: 'Matches' },
                ].map(tab => (
                  <button
                    key={tab.key}
                    onClick={() => setFilter(tab.key)}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-medium transition-all cursor-pointer ${
                      filter === tab.key
                        ? 'bg-electric/15 text-electric-light border border-electric/25'
                        : 'text-slate-500 hover:text-slate-300 border border-transparent'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Notification List */}
            <div className="overflow-y-auto max-h-[380px]">
              <AnimatePresence>
                {filtered.map((notif, i) => (
                  <motion.div
                    key={notif.id}
                    className={`px-5 py-3.5 border-b border-white/3 hover:bg-white/3 transition-all cursor-pointer ${
                      !notif.read ? 'bg-electric/3' : ''
                    }`}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 10, height: 0 }}
                    transition={{ delay: i * 0.03 }}
                  >
                    <div className="flex items-start gap-3">
                      {/* Icon / Avatar */}
                      <div className="shrink-0 relative">
                        {notif.name ? (
                          <div
                            className="w-10 h-10 rounded-xl flex items-center justify-center text-xs font-bold text-white"
                            style={{ background: notif.gradient }}
                          >
                            {getInitials(notif.name)}
                          </div>
                        ) : (
                          <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-lg">
                            {notif.icon || typeIcons[notif.type]}
                          </div>
                        )}
                        {!notif.read && (
                          <div className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-electric border-2 border-[#0f1d32]" />
                        )}
                      </div>

                      {/* Content */}
                      <div className="flex-1 min-w-0">
                        <p className="text-xs text-slate-200 leading-relaxed">
                          {notif.name && <span className="font-bold text-white">{notif.name} </span>}
                          {notif.message}
                        </p>
                        {notif.detail && (
                          <p className="text-[11px] text-slate-500 mt-0.5">{notif.detail}</p>
                        )}
                        <p className="text-[10px] text-slate-600 mt-1">{notif.time}</p>

                        {/* Connection Request Buttons */}
                        {notif.type === 'connection' && (
                          <div className="flex gap-2 mt-2">
                            <motion.button
                              onClick={(e) => { e.stopPropagation(); handleAccept(notif.id); }}
                              className="px-3 py-1.5 rounded-lg text-[11px] font-semibold text-white bg-electric hover:bg-electric-dark transition-all cursor-pointer"
                              whileHover={{ scale: 1.05 }}
                              whileTap={{ scale: 0.95 }}
                            >
                              Accept
                            </motion.button>
                            <motion.button
                              onClick={(e) => { e.stopPropagation(); handleDecline(notif.id); }}
                              className="px-3 py-1.5 rounded-lg text-[11px] font-semibold text-slate-400 bg-white/5 hover:bg-white/10 transition-all cursor-pointer"
                              whileHover={{ scale: 1.05 }}
                              whileTap={{ scale: 0.95 }}
                            >
                              Decline
                            </motion.button>
                          </div>
                        )}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>

              {filtered.length === 0 && (
                <div className="py-12 text-center">
                  <span className="text-2xl block mb-2">🔔</span>
                  <p className="text-sm text-slate-500">No notifications</p>
                </div>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
