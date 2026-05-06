import React from 'react';
import { motion } from 'framer-motion';

export default function MatchRing({ score, size = 80, strokeWidth = 5 }) {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (score / 100) * circumference;

  const getColor = (s) => {
    if (s >= 75) return { stroke: '#22c55e', glow: 'rgba(34,197,94,0.3)', text: '#4ade80', bg: 'rgba(34,197,94,0.08)' };
    if (s >= 50) return { stroke: '#3b82f6', glow: 'rgba(59,130,246,0.3)', text: '#60a5fa', bg: 'rgba(59,130,246,0.08)' };
    if (s >= 30) return { stroke: '#f59e0b', glow: 'rgba(245,158,11,0.3)', text: '#fbbf24', bg: 'rgba(245,158,11,0.08)' };
    return { stroke: '#64748b', glow: 'rgba(100,116,139,0.2)', text: '#94a3b8', bg: 'rgba(100,116,139,0.08)' };
  };

  const colors = getColor(score);

  return (
    <div className="relative flex items-center justify-center" style={{ width: size, height: size }}>
      {/* Glow */}
      <motion.div
        className="absolute inset-0 rounded-full"
        style={{
          background: `radial-gradient(circle, ${colors.glow} 0%, transparent 70%)`,
        }}
        animate={{
          scale: [1, 1.15, 1],
          opacity: [0.6, 0.3, 0.6],
        }}
        transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
      />

      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        className="transform -rotate-90"
      >
        {/* Background track */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="rgba(255,255,255,0.06)"
          strokeWidth={strokeWidth}
        />
        {/* Progress arc */}
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={colors.stroke}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 1.2, delay: 0.3, ease: [0.4, 0, 0.2, 1] }}
          style={{
            filter: `drop-shadow(0 0 6px ${colors.glow})`,
          }}
        />
      </svg>

      {/* Center text */}
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <motion.span
          className="text-lg font-extrabold leading-none"
          style={{ color: colors.text }}
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.6, type: 'spring', stiffness: 200 }}
        >
          {score}%
        </motion.span>
        <span className="text-[9px] text-slate-500 font-medium uppercase tracking-wider mt-0.5">
          Match
        </span>
      </div>
    </div>
  );
}
