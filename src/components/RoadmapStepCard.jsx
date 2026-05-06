import React from 'react';
import { motion } from 'framer-motion';

export default function RoadmapStepCard({ step, index, totalSteps }) {
  const isFirst = index === 0;
  const isLast = index === totalSteps - 1;

  return (
    <motion.div
      className="relative flex gap-5"
      initial={{ opacity: 0, x: -40 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.6, delay: 0.3 + index * 0.15, ease: [0.4, 0, 0.2, 1] }}
    >
      {/* ── Timeline Line + Node ── */}
      <div className="flex flex-col items-center shrink-0">
        {/* Node */}
        <motion.div
          className="relative z-10 w-12 h-12 rounded-2xl flex items-center justify-center text-xl"
          style={{
            background: `linear-gradient(135deg, ${step.color}20, ${step.color}10)`,
            border: `2px solid ${step.color}50`,
            boxShadow: `0 0 20px ${step.color}15`,
          }}
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.4 + index * 0.15, type: 'spring', stiffness: 200 }}
          whileHover={{ scale: 1.15, rotate: 5 }}
        >
          {step.icon}
        </motion.div>

        {/* Connecting Line */}
        {!isLast && (
          <motion.div
            className="w-0.5 flex-1 min-h-8"
            style={{
              background: `linear-gradient(to bottom, ${step.color}50, ${step.color}10)`,
            }}
            initial={{ scaleY: 0 }}
            animate={{ scaleY: 1 }}
            transition={{ delay: 0.6 + index * 0.15, duration: 0.5 }}
            style={{
              background: `linear-gradient(to bottom, ${step.color}50, ${step.color}10)`,
              transformOrigin: 'top',
            }}
          />
        )}
      </div>

      {/* ── Card Content ── */}
      <motion.div
        className="flex-1 mb-6 rounded-2xl overflow-hidden"
        style={{
          background: 'rgba(15, 29, 50, 0.6)',
          backdropFilter: 'blur(10px)',
          border: `1px solid ${step.color}20`,
        }}
        whileHover={{
          borderColor: `${step.color}50`,
          boxShadow: `0 0 30px ${step.color}10`,
        }}
        transition={{ duration: 0.3 }}
      >
        {/* Phase label */}
        <div
          className="px-5 py-2 flex items-center justify-between"
          style={{
            background: `linear-gradient(135deg, ${step.color}15, transparent)`,
            borderBottom: `1px solid ${step.color}10`,
          }}
        >
          <span
            className="text-[10px] font-bold uppercase tracking-widest"
            style={{ color: step.color }}
          >
            Step {step.id} — {step.phase}
          </span>
          <span
            className="text-[10px] font-semibold px-2 py-0.5 rounded-full"
            style={{
              background: `${step.color}15`,
              color: step.color,
            }}
          >
            {isFirst ? 'Current' : isLast ? 'Goal' : `Phase ${step.id}`}
          </span>
        </div>

        <div className="p-5">
          <h3 className="text-lg font-bold text-white mb-3">{step.title}</h3>

          {/* Items */}
          <ul className="space-y-2.5 mb-4">
            {step.items.map((item, i) => (
              <motion.li
                key={i}
                className="flex items-start gap-2.5 text-sm text-slate-300"
                initial={{ opacity: 0, x: -15 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 + index * 0.15 + i * 0.05 }}
              >
                <div
                  className="w-1.5 h-1.5 rounded-full mt-1.5 shrink-0"
                  style={{ background: step.color }}
                />
                <span className="leading-relaxed">{item}</span>
              </motion.li>
            ))}
          </ul>

          {/* Tip */}
          {step.tip && (
            <motion.div
              className="flex items-start gap-2.5 p-3 rounded-xl"
              style={{
                background: `${step.color}08`,
                border: `1px solid ${step.color}15`,
              }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 + index * 0.15 }}
            >
              <span className="text-sm shrink-0">💡</span>
              <p className="text-xs leading-relaxed" style={{ color: `${step.color}cc` }}>
                <span className="font-semibold" style={{ color: step.color }}>Pro Tip: </span>
                {step.tip}
              </p>
            </motion.div>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}
