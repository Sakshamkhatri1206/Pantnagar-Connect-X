import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { suggestedPeople, trendingSkills, openProjects } from '../data/mockData';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.06, delayChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, x: 20 },
  visible: { opacity: 1, x: 0 },
};

const avatarGradients = [
  'linear-gradient(135deg, #06b6d4, #2563eb)',
  'linear-gradient(135deg, #f59e0b, #ef4444)',
  'linear-gradient(135deg, #8b5cf6, #ec4899)',
  'linear-gradient(135deg, #10b981, #059669)',
];

export default function RightSidebar() {
  const [connectedIds, setConnectedIds] = useState(new Set());

  const toggleConnect = (id) => {
    setConnectedIds(prev => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  return (
    <motion.aside
      className="w-full space-y-4"
      initial={{ opacity: 0, x: 30 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
    >
      {/* ── People You May Know ── */}
      <div className="glass-card p-5">
        <h3 className="text-sm font-bold text-white mb-4 flex items-center gap-2">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <circle cx="6" cy="5" r="2.5" stroke="#60a5fa" strokeWidth="1.3"/>
            <path d="M1 13C1 11 3 9.5 6 9.5" stroke="#60a5fa" strokeWidth="1.3" strokeLinecap="round"/>
            <circle cx="11.5" cy="5.5" r="2" stroke="#60a5fa" strokeWidth="1.3"/>
            <path d="M15 13C15 11.5 13.5 10 11.5 10" stroke="#60a5fa" strokeWidth="1.3" strokeLinecap="round"/>
          </svg>
          People You May Know
        </h3>

        <motion.div
          className="space-y-3"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {suggestedPeople.map((person, i) => (
            <motion.div
              key={person.id}
              variants={itemVariants}
              className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-white/5 transition-all group cursor-pointer"
            >
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center text-xs font-bold text-white shrink-0"
                style={{ background: avatarGradients[i % avatarGradients.length] }}
              >
                {person.name.split(' ').map(n => n[0]).join('')}
              </div>

              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-white truncate group-hover:text-electric-light transition-colors">
                  {person.name}
                </p>
                <p className="text-[11px] text-slate-500 truncate">{person.branch}</p>
                <p className="text-[10px] text-slate-600">{person.mutualConnections} mutual connections</p>
              </div>

              <motion.button
                onClick={(e) => { e.stopPropagation(); toggleConnect(person.id); }}
                className={`px-3 py-1.5 rounded-lg text-[11px] font-semibold transition-all cursor-pointer shrink-0 ${
                  connectedIds.has(person.id)
                    ? 'bg-electric/15 text-electric-light border border-electric/30'
                    : 'bg-white/5 text-slate-300 border border-white/10 hover:border-electric/30 hover:text-electric-light'
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {connectedIds.has(person.id) ? '✓ Sent' : '+ Connect'}
              </motion.button>
            </motion.div>
          ))}
        </motion.div>

        <button className="w-full mt-3 text-xs text-electric-light font-medium hover:text-white transition-colors cursor-pointer py-2">
          Show more →
        </button>
      </div>

      {/* ── Trending Skills ── */}
      <div className="glass-card p-5">
        <h3 className="text-sm font-bold text-white mb-4 flex items-center gap-2">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path d="M2 12L6 6L9 9L14 3" stroke="#f59e0b" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M11 3H14V6" stroke="#f59e0b" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          Trending Skills
        </h3>

        <motion.div
          className="space-y-2.5"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {trendingSkills.map((skill, i) => (
            <motion.div
              key={skill.name}
              variants={itemVariants}
              className="group cursor-pointer"
            >
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs font-medium text-slate-300 group-hover:text-white transition-colors">
                  {skill.name}
                </span>
                <span className="text-[10px] text-slate-600 font-medium">
                  {skill.count} learners
                </span>
              </div>
              <div className="h-1.5 rounded-full bg-navy-800 overflow-hidden">
                <motion.div
                  className="h-full rounded-full"
                  style={{
                    background: `linear-gradient(90deg, ${
                      i === 0 ? '#f59e0b, #ef4444' :
                      i === 1 ? '#2563eb, #06b6d4' :
                      i === 2 ? '#8b5cf6, #ec4899' :
                      '#10b981, #059669'
                    })`,
                  }}
                  initial={{ width: '0%' }}
                  animate={{ width: `${(skill.count / trendingSkills[0].count) * 100}%` }}
                  transition={{ duration: 0.8, delay: 0.3 + i * 0.1, ease: 'easeOut' }}
                />
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* ── Open Projects ── */}
      <div className="glass-card p-5">
        <h3 className="text-sm font-bold text-white mb-4 flex items-center gap-2">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <rect x="2" y="3" width="12" height="10" rx="2" stroke="#22c55e" strokeWidth="1.3"/>
            <path d="M6 3V1.5C6 1.22 6.22 1 6.5 1H9.5C9.78 1 10 1.22 10 1.5V3" stroke="#22c55e" strokeWidth="1.3"/>
            <path d="M2 7H14" stroke="#22c55e" strokeWidth="1.3"/>
          </svg>
          Open Projects
        </h3>

        <motion.div
          className="space-y-2"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {openProjects.map((project) => (
            <motion.div
              key={project.id}
              variants={itemVariants}
              className="p-3 rounded-xl border border-white/5 hover:border-electric/20 hover:bg-white/3 transition-all cursor-pointer group"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-semibold text-white truncate group-hover:text-electric-light transition-colors">
                    {project.title}
                  </p>
                  <div className="flex items-center gap-2 mt-1.5">
                    <div className="flex items-center gap-1">
                      {Array.from({ length: project.maxMembers }, (_, i) => (
                        <div
                          key={i}
                          className={`w-1.5 h-1.5 rounded-full ${
                            i < project.members ? 'bg-electric-light' : 'bg-navy-700'
                          }`}
                        />
                      ))}
                    </div>
                    <span className="text-[10px] text-slate-500">
                      {project.members}/{project.maxMembers}
                    </span>
                  </div>
                </div>
                <span className={`px-2 py-0.5 rounded-md text-[9px] font-bold uppercase tracking-wider ${
                  project.tag === 'IoT' ? 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/20' :
                  project.tag === 'Web' ? 'bg-blue-500/10 text-blue-400 border border-blue-500/20' :
                  project.tag === 'ML' ? 'bg-purple-500/10 text-purple-400 border border-purple-500/20' :
                  'bg-green-500/10 text-green-400 border border-green-500/20'
                }`}>
                  {project.tag}
                </span>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <button className="w-full mt-3 text-xs text-electric-light font-medium hover:text-white transition-colors cursor-pointer py-2">
          View all projects →
        </button>
      </div>
    </motion.aside>
  );
}
