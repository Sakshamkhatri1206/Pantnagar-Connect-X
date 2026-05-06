import React from 'react';
import { motion } from 'framer-motion';
import { currentUser } from '../data/mockData';

export default function LeftSidebar() {
  const user = currentUser;

  return (
    <motion.aside
      className="w-full space-y-4"
      initial={{ opacity: 0, x: -30 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5, delay: 0.1 }}
    >
      {/* Profile Card */}
      <div className="glass-card overflow-hidden">
        {/* Cover Gradient */}
        <div
          className="h-20 relative"
          style={{
            background: 'linear-gradient(135deg, #1e3a8a 0%, #2563eb 50%, #7c3aed 100%)',
          }}
        >
          {/* Subtle pattern overlay */}
          <div className="absolute inset-0 opacity-20"
            style={{
              backgroundImage: 'radial-gradient(circle at 20% 50%, rgba(255,255,255,0.15) 1px, transparent 1px), radial-gradient(circle at 80% 20%, rgba(255,255,255,0.1) 1px, transparent 1px)',
              backgroundSize: '30px 30px',
            }}
          />
        </div>

        <div className="px-5 pb-5">
          {/* Avatar */}
          <div className="relative -mt-10 mb-3">
            <motion.div
              className="w-20 h-20 rounded-2xl flex items-center justify-center text-2xl font-bold text-white border-4 border-navy-950"
              style={{
                background: 'linear-gradient(135deg, #2563eb 0%, #7c3aed 100%)',
                boxShadow: '0 4px 20px rgba(37, 99, 235, 0.3)',
              }}
              whileHover={{ scale: 1.05 }}
            >
              {user.name.split(' ').map(n => n[0]).join('')}
            </motion.div>

            {/* Verified Badge */}
            {user.verified && (
              <motion.div
                className="absolute -bottom-1 -right-1 w-7 h-7 rounded-full flex items-center justify-center"
                style={{
                  background: 'linear-gradient(135deg, #22c55e, #16a34a)',
                  boxShadow: '0 0 12px rgba(34, 197, 94, 0.4)',
                }}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.5, type: 'spring', stiffness: 300 }}
              >
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <path d="M3.5 7L6 9.5L10.5 4.5" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </motion.div>
            )}
          </div>

          {/* Name & Info */}
          <h2 className="text-lg font-bold text-white">{user.name}</h2>
          <p className="text-sm text-electric-light font-medium">{user.branch}</p>
          <p className="text-xs text-slate-500 mt-0.5">{user.year} • GBPUAT Pantnagar</p>
          <p className="text-xs text-slate-400 mt-2 leading-relaxed">{user.bio}</p>

          {/* Skill Tags */}
          <div className="flex flex-wrap gap-1.5 mt-4">
            {user.skills.slice(0, 5).map((skill, i) => (
              <motion.span
                key={skill}
                className="px-2.5 py-1 rounded-lg text-[11px] font-medium bg-electric/10 text-electric-light border border-electric/20 hover:bg-electric/20 transition-colors cursor-default"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.3 + i * 0.05 }}
              >
                {skill}
              </motion.span>
            ))}
            {user.skills.length > 5 && (
              <span className="px-2.5 py-1 rounded-lg text-[11px] font-medium text-slate-500">
                +{user.skills.length - 5} more
              </span>
            )}
          </div>
        </div>

        {/* Stats Divider */}
        <div className="border-t border-white/5 px-5 py-4">
          <div className="grid grid-cols-3 gap-2 text-center">
            <div className="group cursor-pointer">
              <p className="text-lg font-bold text-white group-hover:text-electric-light transition-colors">
                {user.connections}
              </p>
              <p className="text-[10px] text-slate-500 font-medium uppercase tracking-wider">Connections</p>
            </div>
            <div className="group cursor-pointer">
              <p className="text-lg font-bold text-white group-hover:text-electric-light transition-colors">
                {user.profileViews}
              </p>
              <p className="text-[10px] text-slate-500 font-medium uppercase tracking-wider">Views</p>
            </div>
            <div className="group cursor-pointer">
              <p className="text-lg font-bold text-white group-hover:text-electric-light transition-colors">
                {(user.postImpressions / 1000).toFixed(1)}k
              </p>
              <p className="text-[10px] text-slate-500 font-medium uppercase tracking-wider">Impressions</p>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Links */}
      <div className="glass-card p-4 space-y-1">
        {[
          { icon: '📋', label: 'My Projects', count: 3 },
          { icon: '🔖', label: 'Saved Posts', count: 12 },
          { icon: '📊', label: 'Analytics', count: null },
        ].map((item) => (
          <motion.button
            key={item.label}
            className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-sm text-slate-300 hover:text-white hover:bg-white/5 transition-all cursor-pointer group"
            whileHover={{ x: 4 }}
          >
            <span className="flex items-center gap-2.5">
              <span className="text-base">{item.icon}</span>
              <span className="font-medium">{item.label}</span>
            </span>
            {item.count && (
              <span className="text-xs text-slate-500 group-hover:text-electric-light transition-colors font-medium">
                {item.count}
              </span>
            )}
          </motion.button>
        ))}
      </div>
    </motion.aside>
  );
}
