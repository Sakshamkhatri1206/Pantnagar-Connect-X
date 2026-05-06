import React from 'react';
import { motion } from 'framer-motion';

const roles = [
  {
    id: 'student',
    title: "I'm a Student",
    description: 'Currently enrolled at GBPUAT Pantnagar',
    icon: (
      <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
        <motion.path
          d="M24 4L2 16L24 28L46 16L24 4Z"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinejoin="round"
          fill="rgba(37,99,235,0.15)"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1, delay: 0.3 }}
        />
        <motion.path
          d="M10 22V34C10 34 15 40 24 40C33 40 38 34 38 34V22"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        />
        <motion.line
          x1="42" y1="18" x2="42" y2="34"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.4, delay: 1 }}
        />
      </svg>
    ),
    gradient: 'from-blue-600/20 to-cyan-600/20',
    borderHover: 'hover:border-blue-500/50',
    glow: 'rgba(37, 99, 235, 0.3)',
  },
  {
    id: 'alumni',
    title: "I'm an Alumni",
    description: 'Graduated from GBPUAT Pantnagar',
    icon: (
      <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
        <motion.path
          d="M24 4L2 16L24 28L46 16L24 4Z"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinejoin="round"
          fill="rgba(124,58,237,0.15)"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1, delay: 0.3 }}
        />
        <motion.path
          d="M10 22V34C10 34 15 40 24 40C33 40 38 34 38 34V22"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        />
        <motion.circle
          cx="24"
          cy="16"
          r="4"
          fill="currentColor"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 1, type: 'spring' }}
        />
        <motion.path
          d="M16 44L24 38L32 44"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="rgba(124,58,237,0.1)"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.5, delay: 1.2 }}
        />
      </svg>
    ),
    gradient: 'from-purple-600/20 to-pink-600/20',
    borderHover: 'hover:border-purple-500/50',
    glow: 'rgba(124, 58, 237, 0.3)',
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.2,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.5, ease: [0.4, 0, 0.2, 1] },
  },
};

export default function RoleSelector({ onSelect }) {
  return (
    <motion.div
      className="w-full max-w-lg mx-auto"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <motion.p
        className="text-center text-slate-300 mb-8 text-lg font-medium"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.1 }}
      >
        How would you like to join?
      </motion.p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        {roles.map((role) => (
          <motion.button
            key={role.id}
            id={`role-${role.id}`}
            variants={cardVariants}
            whileHover={{ scale: 1.03, y: -4 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => onSelect(role.id)}
            className={`
              glass-card glass-card-hover p-8 text-left cursor-pointer
              bg-gradient-to-br ${role.gradient}
              ${role.borderHover}
              transition-all duration-300
              flex flex-col items-center text-center gap-4
              group
            `}
          >
            <motion.div
              className="text-electric-light group-hover:text-white transition-colors duration-300"
              whileHover={{ rotate: [0, -5, 5, 0] }}
              transition={{ duration: 0.5 }}
            >
              {role.icon}
            </motion.div>

            <div>
              <h3 className="text-xl font-bold text-white mb-1">{role.title}</h3>
              <p className="text-sm text-slate-400 leading-relaxed">{role.description}</p>
            </div>

            <div className="mt-2 flex items-center gap-2 text-sm text-electric-light font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <span>Get Started</span>
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M3 8H13M13 8L9 4M13 8L9 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
          </motion.button>
        ))}
      </div>
    </motion.div>
  );
}
