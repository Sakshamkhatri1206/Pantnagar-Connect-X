import React from 'react';
import { motion } from 'framer-motion';

export default function AnimatedLogo({ size = 'lg' }) {
  const sizes = {
    sm: { container: 48, icon: 20, text: 'text-lg' },
    md: { container: 64, icon: 28, text: 'text-2xl' },
    lg: { container: 88, icon: 40, text: 'text-4xl' },
  };

  const s = sizes[size] || sizes.lg;

  return (
    <motion.div
      className="flex flex-col items-center gap-4"
      initial={{ opacity: 0, y: -30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
    >
      {/* Logo Icon */}
      <div className="relative">
        {/* Pulse rings */}
        <motion.div
          className="absolute inset-0 rounded-2xl bg-electric/20"
          animate={{
            scale: [1, 1.5, 1],
            opacity: [0.5, 0, 0.5],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          style={{ width: s.container, height: s.container }}
        />
        <motion.div
          className="absolute inset-0 rounded-2xl bg-electric/10"
          animate={{
            scale: [1, 1.8, 1],
            opacity: [0.3, 0, 0.3],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: 0.5,
          }}
          style={{ width: s.container, height: s.container }}
        />

        {/* Main icon container */}
        <motion.div
          className="relative flex items-center justify-center rounded-2xl"
          style={{
            width: s.container,
            height: s.container,
            background: 'linear-gradient(135deg, #2563eb 0%, #1d4ed8 50%, #7c3aed 100%)',
            boxShadow: '0 0 40px rgba(37, 99, 235, 0.4)',
          }}
          whileHover={{ scale: 1.05, rotate: 5 }}
          transition={{ type: 'spring', stiffness: 300 }}
        >
          {/* Network/Connect icon */}
          <svg
            width={s.icon}
            height={s.icon}
            viewBox="0 0 40 40"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Center node */}
            <motion.circle
              cx="20"
              cy="20"
              r="5"
              fill="white"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.5, type: 'spring' }}
            />
            {/* Top node */}
            <motion.circle
              cx="20"
              cy="6"
              r="3"
              fill="rgba(255,255,255,0.9)"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.7, type: 'spring' }}
            />
            {/* Bottom-left node */}
            <motion.circle
              cx="8"
              cy="32"
              r="3"
              fill="rgba(255,255,255,0.9)"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.8, type: 'spring' }}
            />
            {/* Bottom-right node */}
            <motion.circle
              cx="32"
              cy="32"
              r="3"
              fill="rgba(255,255,255,0.9)"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.9, type: 'spring' }}
            />
            {/* Connection lines */}
            <motion.line
              x1="20" y1="15" x2="20" y2="9"
              stroke="rgba(255,255,255,0.5)"
              strokeWidth="1.5"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ delay: 1, duration: 0.5 }}
            />
            <motion.line
              x1="16" y1="24" x2="10" y2="30"
              stroke="rgba(255,255,255,0.5)"
              strokeWidth="1.5"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ delay: 1.1, duration: 0.5 }}
            />
            <motion.line
              x1="24" y1="24" x2="30" y2="30"
              stroke="rgba(255,255,255,0.5)"
              strokeWidth="1.5"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ delay: 1.2, duration: 0.5 }}
            />
          </svg>
        </motion.div>
      </div>

      {/* Brand Text */}
      <div className="text-center">
        <motion.h1
          className={`${s.text} font-extrabold tracking-tight`}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
        >
          <span className="text-gradient">Pantnagar</span>{' '}
          <span className="text-white">Connect</span>{' '}
          <motion.span
            className="text-electric-light"
            animate={{
              textShadow: [
                '0 0 10px rgba(37, 99, 235, 0)',
                '0 0 20px rgba(37, 99, 235, 0.5)',
                '0 0 10px rgba(37, 99, 235, 0)',
              ],
            }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            X
          </motion.span>
        </motion.h1>
        <motion.p
          className="text-sm text-slate-400 mt-1 tracking-widest uppercase font-medium"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.6 }}
        >
          GBPUAT Alumni & Student Network
        </motion.p>
      </div>
    </motion.div>
  );
}
