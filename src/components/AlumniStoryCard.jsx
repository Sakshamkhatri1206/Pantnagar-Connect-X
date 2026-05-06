import React from 'react';
import { motion } from 'framer-motion';

export default function AlumniStoryCard({ alumni, index }) {
  const getInitials = (name) => name.split(' ').map(n => n[0]).join('');

  return (
    <motion.div
      className="glass-card glass-card-hover overflow-hidden"
      initial={{ opacity: 0, x: 30 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5, delay: 0.5 + index * 0.12 }}
    >
      {/* Top accent line */}
      <div className="h-1" style={{ background: alumni.gradient }} />

      <div className="p-5">
        {/* Header */}
        <div className="flex items-center gap-3 mb-3">
          <motion.div
            className="w-12 h-12 rounded-2xl flex items-center justify-center text-sm font-bold text-white shrink-0"
            style={{
              background: alumni.gradient,
              boxShadow: '0 4px 15px rgba(0,0,0,0.2)',
            }}
            whileHover={{ scale: 1.1, rotate: 5 }}
          >
            {getInitials(alumni.name)}
          </motion.div>

          <div className="min-w-0">
            <h4 className="text-sm font-bold text-white truncate">{alumni.name}</h4>
            <p className="text-[11px] text-slate-400">{alumni.batch}</p>
          </div>
        </div>

        {/* Role & Company */}
        <div className="flex items-center gap-2 mb-3">
          <span
            className="px-2.5 py-1 rounded-lg text-[11px] font-semibold text-white"
            style={{
              background: alumni.gradient,
              boxShadow: '0 2px 10px rgba(0,0,0,0.15)',
            }}
          >
            {alumni.company}
          </span>
          <span className="text-xs text-slate-400">{alumni.role}</span>
        </div>

        {/* Story */}
        <p className="text-xs text-slate-400 leading-relaxed">
          "{alumni.story}"
        </p>

        {/* Connect Button */}
        <motion.button
          className="w-full mt-4 py-2 rounded-xl text-xs font-semibold text-amber-400 bg-amber-500/10 border border-amber-500/20 hover:bg-amber-500/15 hover:border-amber-500/35 transition-all cursor-pointer"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          View Journey →
        </motion.button>
      </div>
    </motion.div>
  );
}
