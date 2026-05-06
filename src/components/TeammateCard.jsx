import React, { useState } from 'react';
import { motion } from 'framer-motion';
import MatchRing from './MatchRing';

export default function TeammateCard({ teammate, matchScore, index, searchSkills }) {
  const [connected, setConnected] = useState(false);

  const getInitials = (name) => name.split(' ').map(n => n[0]).join('');

  return (
    <motion.div
      className="glass-card glass-card-hover overflow-hidden group"
      initial={{ opacity: 0, y: 30, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -20, scale: 0.95 }}
      transition={{ duration: 0.4, delay: index * 0.06, ease: [0.4, 0, 0.2, 1] }}
      layout
    >
      {/* Top gradient bar */}
      <div
        className="h-1.5 w-full"
        style={{ background: teammate.avatarGradient }}
      />

      <div className="p-5">
        {/* Header: Avatar + Match Ring */}
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-3">
            {/* Avatar */}
            <div className="relative">
              <motion.div
                className="w-14 h-14 rounded-2xl flex items-center justify-center text-lg font-bold text-white"
                style={{
                  background: teammate.avatarGradient,
                  boxShadow: '0 4px 15px rgba(0,0,0,0.2)',
                }}
                whileHover={{ scale: 1.08, rotate: 3 }}
              >
                {getInitials(teammate.name)}
              </motion.div>

              {/* Verified badge */}
              {teammate.verified && (
                <div
                  className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full flex items-center justify-center"
                  style={{
                    background: 'linear-gradient(135deg, #22c55e, #16a34a)',
                    boxShadow: '0 0 8px rgba(34,197,94,0.4)',
                  }}
                >
                  <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                    <path d="M2.5 5L4.5 7L7.5 3.5" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
              )}
            </div>

            {/* Name & Info */}
            <div className="min-w-0">
              <h3 className="text-sm font-bold text-white truncate group-hover:text-electric-light transition-colors">
                {teammate.name}
              </h3>
              <p className="text-xs text-slate-400 truncate">{teammate.branch}</p>
              <p className="text-[11px] text-slate-500">{teammate.year}</p>
            </div>
          </div>

          {/* Match Ring */}
          <MatchRing score={matchScore} size={68} strokeWidth={4} />
        </div>

        {/* Bio */}
        <p className="text-xs text-slate-400 leading-relaxed mb-4 line-clamp-2">
          {teammate.bio}
        </p>

        {/* Skills */}
        <div className="flex flex-wrap gap-1.5 mb-4">
          {teammate.skills.map((skill) => {
            const isSearchMatch = searchSkills.some(
              s => s.toLowerCase() === skill.toLowerCase()
            );
            return (
              <span
                key={skill}
                className={`px-2 py-0.5 rounded-md text-[10px] font-medium transition-all duration-300 ${
                  isSearchMatch
                    ? 'bg-electric/20 text-electric-light border border-electric/30 shadow-[0_0_8px_rgba(37,99,235,0.15)]'
                    : 'bg-white/5 text-slate-400 border border-white/10'
                }`}
              >
                {isSearchMatch && '✦ '}{skill}
              </span>
            );
          })}
        </div>

        {/* Stats Row */}
        <div className="flex items-center gap-4 mb-4 text-[11px] text-slate-500">
          <span className="flex items-center gap-1">
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
              <circle cx="6" cy="4" r="2" stroke="currentColor" strokeWidth="1"/>
              <path d="M2 10.5C2 8.5 4 7 6 7C8 7 10 8.5 10 10.5" stroke="currentColor" strokeWidth="1" strokeLinecap="round"/>
            </svg>
            {teammate.connections} connections
          </span>
          <span className="flex items-center gap-1">
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
              <rect x="2" y="3" width="8" height="6" rx="1" stroke="currentColor" strokeWidth="1"/>
              <path d="M5 3V1.5" stroke="currentColor" strokeWidth="1" strokeLinecap="round"/>
              <path d="M7 3V1.5" stroke="currentColor" strokeWidth="1" strokeLinecap="round"/>
            </svg>
            {teammate.projects} projects
          </span>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-2">
          <motion.button
            onClick={() => setConnected(!connected)}
            className={`flex-1 py-2.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
              connected
                ? 'bg-electric/15 text-electric-light border border-electric/30'
                : 'bg-gradient-to-r from-electric to-electric-dark text-white shadow-[0_0_20px_rgba(37,99,235,0.2)]'
            }`}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            {connected ? '✓ Connected' : '+ Connect'}
          </motion.button>
          <motion.button
            className="flex-1 py-2.5 rounded-xl text-xs font-semibold text-slate-300 bg-white/5 border border-white/10 hover:border-electric/30 hover:text-electric-light transition-all cursor-pointer"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            Message
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}
