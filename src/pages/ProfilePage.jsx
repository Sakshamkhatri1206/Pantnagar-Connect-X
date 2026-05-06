import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Navbar from '../components/Navbar';
import EditProfileDrawer from '../components/EditProfileDrawer';
import { userProfile } from '../data/profileData';

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 25 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5, delay, ease: [0.4, 0, 0.2, 1] },
});

export default function ProfilePage() {
  const [profile, setProfile] = useState(userProfile);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [activeSkillInput, setActiveSkillInput] = useState(false);
  const [newSkill, setNewSkill] = useState('');

  const getInitials = (name) => name.split(' ').map(n => n[0]).join('');

  const addSkill = () => {
    if (!newSkill.trim()) return;
    const colors = ['#3b82f6', '#8b5cf6', '#f59e0b', '#22c55e', '#ef4444', '#06b6d4', '#ec4899'];
    setProfile(prev => ({
      ...prev,
      skills: [...prev.skills, { name: newSkill.trim(), level: 'Beginner', color: colors[Math.floor(Math.random() * colors.length)] }],
    }));
    setNewSkill('');
    setActiveSkillInput(false);
  };

  const removeSkill = (skillName) => {
    setProfile(prev => ({
      ...prev,
      skills: prev.skills.filter(s => s.name !== skillName),
    }));
  };

  const handleSave = (data) => {
    setProfile(prev => ({ ...prev, ...data }));
  };

  const activityIcons = {
    post: '📝',
    comment: '💬',
    project: '🚀',
    achievement: '🏆',
  };

  return (
    <motion.div
      className="min-h-screen bg-navy-950"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <Navbar />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-16 pb-24 md:pb-8">
        {/* ══════════ HERO BANNER ══════════ */}
        <motion.div className="relative" {...fadeUp(0)}>
          {/* Cover */}
          <div
            className="h-44 sm:h-56 rounded-2xl overflow-hidden relative group cursor-pointer"
            style={{ background: profile.coverGradient }}
          >
            {/* Pattern overlay */}
            <div className="absolute inset-0 opacity-20"
              style={{
                backgroundImage: 'radial-gradient(circle at 30% 50%, rgba(255,255,255,0.1) 1px, transparent 1px), radial-gradient(circle at 70% 30%, rgba(255,255,255,0.08) 1px, transparent 1px)',
                backgroundSize: '40px 40px',
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-navy-950/60 to-transparent" />
            <div className="absolute bottom-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity">
              <span className="px-3 py-1.5 rounded-lg text-[11px] font-medium text-white/80 bg-black/30 backdrop-blur-sm">
                📷 Change Cover
              </span>
            </div>
          </div>

          {/* Avatar + Actions Row */}
          <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between px-4 sm:px-6 -mt-14 sm:-mt-16 relative z-10">
            {/* Avatar */}
            <div className="relative group">
              <motion.div
                className="w-28 h-28 sm:w-32 sm:h-32 rounded-3xl flex items-center justify-center text-4xl font-bold text-white border-4 border-navy-950 cursor-pointer"
                style={{
                  background: profile.avatarGradient,
                  boxShadow: '0 8px 30px rgba(37,99,235,0.3)',
                }}
                whileHover={{ scale: 1.05 }}
              >
                {getInitials(profile.name)}
                <div className="absolute inset-0 rounded-3xl bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="text-sm text-white">📷</span>
                </div>
              </motion.div>

              {/* Verified badge */}
              {profile.verified && (
                <motion.div
                  className="absolute -bottom-1 -right-1 w-8 h-8 rounded-full flex items-center justify-center border-3 border-navy-950"
                  style={{
                    background: 'linear-gradient(135deg, #22c55e, #16a34a)',
                    boxShadow: '0 0 15px rgba(34,197,94,0.4)',
                  }}
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.5, type: 'spring' }}
                >
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                    <path d="M3.5 7L6 9.5L10.5 4.5" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </motion.div>
              )}
            </div>

            {/* Action Buttons */}
            <div className="flex items-center gap-2 mt-4 sm:mt-0 sm:mb-2">
              <motion.button
                id="btn-edit-profile"
                onClick={() => setIsEditOpen(true)}
                className="px-5 py-2.5 rounded-xl text-sm font-semibold text-white cursor-pointer"
                style={{
                  background: 'linear-gradient(135deg, #2563eb, #1d4ed8)',
                  boxShadow: '0 0 20px rgba(37,99,235,0.2)',
                }}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
              >
                ✏️ Edit Profile
              </motion.button>
              <motion.button
                className="px-4 py-2.5 rounded-xl text-sm font-semibold text-slate-300 bg-white/5 border border-white/10 hover:border-electric/30 transition-all cursor-pointer"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
              >
                {profile.resumeUploaded ? '📄 Download Resume' : '📎 Upload Resume'}
              </motion.button>
            </div>
          </div>

          {/* Name & Info */}
          <div className="px-4 sm:px-6 mt-4">
            <h1 className="text-2xl font-extrabold text-white">{profile.name}</h1>
            <p className="text-electric-light font-medium text-sm mt-0.5">{profile.branch}</p>
            <p className="text-xs text-slate-500 mt-0.5">{profile.year} • GBPUAT Pantnagar</p>

            <div className="flex flex-wrap items-center gap-3 mt-3 text-xs text-slate-400">
              <span className="flex items-center gap-1">📍 {profile.location}</span>
              <span className="flex items-center gap-1">🆔 {profile.universityId}</span>
              {profile.website && <span className="flex items-center gap-1 text-electric-light hover:text-white transition-colors cursor-pointer">🌐 {profile.website}</span>}
            </div>

            {/* Connection Stats */}
            <div className="flex items-center gap-5 mt-4">
              {[
                { label: 'Connections', value: profile.connections },
                { label: 'Followers', value: profile.followers },
                { label: 'Following', value: profile.following },
              ].map(s => (
                <button key={s.label} className="text-left group cursor-pointer">
                  <span className="text-lg font-bold text-white group-hover:text-electric-light transition-colors">{s.value}</span>
                  <span className="text-[11px] text-slate-500 ml-1">{s.label}</span>
                </button>
              ))}
            </div>
          </div>
        </motion.div>

        {/* ══════════ MAIN CONTENT ══════════ */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_340px] gap-6 mt-8">
          {/* ── Left Column ── */}
          <div className="space-y-6">
            {/* About Me */}
            <motion.section className="glass-card p-6" {...fadeUp(0.1)}>
              <h2 className="text-base font-bold text-white mb-3 flex items-center gap-2">
                <span className="text-lg">📋</span> About Me
              </h2>
              <p className="text-sm text-slate-300 leading-relaxed whitespace-pre-line">{profile.bio}</p>
            </motion.section>

            {/* Skills */}
            <motion.section className="glass-card p-6" {...fadeUp(0.15)}>
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-base font-bold text-white flex items-center gap-2">
                  <span className="text-lg">⚡</span> Skills
                </h2>
                <button
                  onClick={() => setActiveSkillInput(true)}
                  className="text-xs text-electric-light hover:text-white transition-colors cursor-pointer font-medium"
                >
                  + Add Skill
                </button>
              </div>

              <div className="flex flex-wrap gap-2">
                <AnimatePresence>
                  {profile.skills.map((skill, i) => (
                    <motion.div
                      key={skill.name}
                      className="group relative flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold cursor-default"
                      style={{
                        background: `${skill.color}15`,
                        border: `1px solid ${skill.color}30`,
                        color: skill.color,
                      }}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.8 }}
                      transition={{ delay: i * 0.03 }}
                      layout
                      whileHover={{ scale: 1.05, boxShadow: `0 0 15px ${skill.color}20` }}
                    >
                      <div className="w-1.5 h-1.5 rounded-full" style={{ background: skill.color }} />
                      {skill.name}
                      <span className="text-[9px] opacity-60 ml-1">({skill.level})</span>
                      <button
                        onClick={() => removeSkill(skill.name)}
                        className="absolute -top-1.5 -right-1.5 w-4 h-4 rounded-full bg-red-500 text-white text-[10px] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
                      >
                        ×
                      </button>
                    </motion.div>
                  ))}
                </AnimatePresence>

                {/* Add skill inline */}
                <AnimatePresence>
                  {activeSkillInput && (
                    <motion.div
                      className="flex items-center gap-1.5"
                      initial={{ opacity: 0, width: 0 }}
                      animate={{ opacity: 1, width: 'auto' }}
                      exit={{ opacity: 0, width: 0 }}
                    >
                      <input
                        type="text"
                        value={newSkill}
                        onChange={(e) => setNewSkill(e.target.value)}
                        onKeyDown={(e) => { if (e.key === 'Enter') addSkill(); if (e.key === 'Escape') setActiveSkillInput(false); }}
                        placeholder="Skill name"
                        className="w-28 px-3 py-1.5 rounded-xl text-xs bg-white/5 border border-electric/30 text-white outline-none"
                        autoFocus
                      />
                      <button onClick={addSkill} className="text-xs text-electric-light font-bold cursor-pointer">✓</button>
                      <button onClick={() => setActiveSkillInput(false)} className="text-xs text-slate-500 cursor-pointer">✕</button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.section>

            {/* Projects */}
            <motion.section className="glass-card p-6" {...fadeUp(0.2)}>
              <h2 className="text-base font-bold text-white mb-4 flex items-center gap-2">
                <span className="text-lg">🚀</span> Projects
              </h2>
              <div className="space-y-4">
                {profile.projects.map((project, i) => (
                  <motion.div
                    key={project.id}
                    className="rounded-xl overflow-hidden border border-white/5 hover:border-electric/20 transition-all group cursor-pointer"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.25 + i * 0.08 }}
                    whileHover={{ y: -2 }}
                  >
                    <div className="h-1.5" style={{ background: project.gradient }} />
                    <div className="p-4">
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <h3 className="text-sm font-bold text-white group-hover:text-electric-light transition-colors">
                            {project.title}
                          </h3>
                          <p className="text-xs text-slate-400 mt-1 leading-relaxed">{project.description}</p>
                        </div>
                        <span className={`shrink-0 px-2 py-0.5 rounded-md text-[10px] font-bold ${
                          project.status === 'Completed'
                            ? 'bg-green-500/15 text-green-400 border border-green-500/25'
                            : 'bg-amber-500/15 text-amber-400 border border-amber-500/25'
                        }`}>
                          {project.status}
                        </span>
                      </div>
                      <div className="flex items-center justify-between mt-3">
                        <div className="flex flex-wrap gap-1.5">
                          {project.techStack.map(tech => (
                            <span key={tech} className="px-2 py-0.5 rounded-md text-[10px] font-medium bg-white/5 text-slate-400 border border-white/10">
                              {tech}
                            </span>
                          ))}
                        </div>
                        <div className="flex items-center gap-1 text-[11px] text-slate-500">
                          <span>⭐</span> {project.stars}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.section>

            {/* Experience */}
            <motion.section className="glass-card p-6" {...fadeUp(0.25)}>
              <h2 className="text-base font-bold text-white mb-4 flex items-center gap-2">
                <span className="text-lg">💼</span> Experience
              </h2>
              <div className="space-y-0">
                {profile.experience.map((exp, i) => (
                  <div key={exp.id} className="relative flex gap-4">
                    {/* Timeline */}
                    <div className="flex flex-col items-center shrink-0">
                      <motion.div
                        className="w-10 h-10 rounded-xl flex items-center justify-center text-sm font-bold text-white shrink-0"
                        style={{ background: exp.gradient }}
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: 0.3 + i * 0.1, type: 'spring' }}
                      >
                        {exp.company.charAt(0)}
                      </motion.div>
                      {i < profile.experience.length - 1 && (
                        <div className="w-0.5 flex-1 min-h-6 bg-white/10 my-1" />
                      )}
                    </div>
                    {/* Content */}
                    <div className="pb-6 flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <h3 className="text-sm font-bold text-white">{exp.role}</h3>
                          <p className="text-xs text-electric-light font-medium">{exp.company}</p>
                        </div>
                        <span className="shrink-0 px-2 py-0.5 rounded-md text-[10px] font-medium bg-white/5 text-slate-500 border border-white/10">
                          {exp.type}
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-500 mt-0.5">{exp.duration}</p>
                      <p className="text-xs text-slate-400 mt-2 leading-relaxed">{exp.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.section>

            {/* Achievements */}
            <motion.section className="glass-card p-6" {...fadeUp(0.3)}>
              <h2 className="text-base font-bold text-white mb-4 flex items-center gap-2">
                <span className="text-lg">🏆</span> Achievements
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {profile.achievements.map((ach, i) => (
                  <motion.div
                    key={ach.id}
                    className="flex items-start gap-3 p-3 rounded-xl border border-white/5 hover:border-white/15 transition-all group cursor-pointer"
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.35 + i * 0.06 }}
                    whileHover={{ y: -2 }}
                  >
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center text-lg shrink-0"
                      style={{ background: `${ach.color}15`, border: `1px solid ${ach.color}25` }}
                    >
                      {ach.icon}
                    </div>
                    <div className="min-w-0">
                      <h4 className="text-xs font-bold text-white group-hover:text-electric-light transition-colors truncate">
                        {ach.title}
                      </h4>
                      <p className="text-[11px] text-slate-500 mt-0.5">{ach.description}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.section>
          </div>

          {/* ── Right Column ── */}
          <div className="space-y-4">
            {/* Mutual Connections */}
            <motion.section className="glass-card p-5" {...fadeUp(0.15)}>
              <h3 className="text-sm font-bold text-white mb-3 flex items-center gap-2">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <circle cx="6" cy="5" r="2.5" stroke="#60a5fa" strokeWidth="1.3"/>
                  <path d="M1 13C1 11 3 9.5 6 9.5" stroke="#60a5fa" strokeWidth="1.3" strokeLinecap="round"/>
                  <circle cx="11.5" cy="5.5" r="2" stroke="#60a5fa" strokeWidth="1.3"/>
                  <path d="M15 13C15 11.5 13.5 10 11.5 10" stroke="#60a5fa" strokeWidth="1.3" strokeLinecap="round"/>
                </svg>
                Mutual Connections
                <span className="text-xs text-slate-500 font-normal ml-auto">{profile.mutualConnections.length}</span>
              </h3>
              <div className="flex flex-wrap gap-2">
                {profile.mutualConnections.map((conn) => (
                  <motion.div
                    key={conn.name}
                    className="flex items-center gap-2 px-2.5 py-1.5 rounded-xl bg-white/5 hover:bg-white/8 transition-all cursor-pointer group"
                    whileHover={{ scale: 1.03 }}
                  >
                    <div
                      className="w-6 h-6 rounded-lg flex items-center justify-center text-[9px] font-bold text-white"
                      style={{ background: conn.gradient }}
                    >
                      {conn.name.split(' ').map(n => n[0]).join('')}
                    </div>
                    <span className="text-[11px] text-slate-300 group-hover:text-white transition-colors font-medium">
                      {conn.name.split(' ')[0]}
                    </span>
                  </motion.div>
                ))}
              </div>
            </motion.section>

            {/* Recent Activity */}
            <motion.section className="glass-card p-5" {...fadeUp(0.2)}>
              <h3 className="text-sm font-bold text-white mb-4 flex items-center gap-2">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <circle cx="8" cy="8" r="6" stroke="#f59e0b" strokeWidth="1.3"/>
                  <path d="M8 4.5V8L10.5 9.5" stroke="#f59e0b" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                Recent Activity
              </h3>
              <div className="space-y-3">
                {profile.recentActivity.map((activity, i) => (
                  <motion.div
                    key={activity.id}
                    className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-white/3 transition-all cursor-pointer group"
                    initial={{ opacity: 0, x: 15 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.3 + i * 0.05 }}
                  >
                    <span className="text-base mt-0.5">{activityIcons[activity.type]}</span>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs text-slate-300 leading-relaxed group-hover:text-white transition-colors">
                        {activity.content}
                      </p>
                      <div className="flex items-center gap-3 mt-1">
                        <span className="text-[10px] text-slate-600">{activity.time}</span>
                        <span className="text-[10px] text-slate-600 flex items-center gap-1">
                          ❤️ {activity.likes}
                        </span>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.section>

            {/* Resume Card */}
            {profile.resumeUploaded && (
              <motion.section className="glass-card p-5" {...fadeUp(0.25)}>
                <h3 className="text-sm font-bold text-white mb-3 flex items-center gap-2">
                  📄 Resume
                </h3>
                <div className="flex items-center gap-3 p-3 rounded-xl bg-electric/5 border border-electric/15">
                  <div className="w-10 h-10 rounded-xl bg-electric/15 flex items-center justify-center text-electric-light">
                    <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                      <rect x="4" y="2" width="10" height="14" rx="2" stroke="currentColor" strokeWidth="1.3"/>
                      <path d="M7 6H11" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
                      <path d="M7 9H11" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
                      <path d="M7 12H9" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
                    </svg>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-medium text-white truncate">{profile.resumeFileName}</p>
                    <p className="text-[10px] text-slate-500 mt-0.5">Last updated 2 weeks ago</p>
                  </div>
                  <motion.button
                    className="px-3 py-1.5 rounded-lg text-[11px] font-semibold text-electric-light bg-electric/15 border border-electric/25 hover:bg-electric/25 transition-all cursor-pointer"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    ↓ PDF
                  </motion.button>
                </div>
              </motion.section>
            )}
          </div>
        </div>
      </div>

      {/* Edit Profile Drawer */}
      <EditProfileDrawer
        isOpen={isEditOpen}
        onClose={() => setIsEditOpen(false)}
        profile={profile}
        onSave={handleSave}
      />
    </motion.div>
  );
}
