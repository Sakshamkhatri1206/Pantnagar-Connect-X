import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function EditProfileDrawer({ isOpen, onClose, profile, onSave }) {
  const [formData, setFormData] = useState({
    name: profile.name,
    bio: profile.bio,
    branch: profile.branch,
    year: profile.year,
    location: profile.location,
    website: profile.website,
    github: profile.github,
    linkedin: profile.linkedin,
  });

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (onSave) onSave(formData);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            className="fixed inset-0 bg-black/60 z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            style={{ backdropFilter: 'blur(4px)' }}
          />

          {/* Drawer */}
          <motion.div
            className="fixed top-0 right-0 bottom-0 w-full max-w-md z-50 overflow-y-auto"
            style={{
              background: 'linear-gradient(180deg, #0f1d32 0%, #0a1628 100%)',
              borderLeft: '1px solid rgba(37,99,235,0.15)',
              boxShadow: '-20px 0 60px rgba(0,0,0,0.5)',
            }}
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
          >
            {/* Header */}
            <div
              className="sticky top-0 z-10 flex items-center justify-between px-6 py-4"
              style={{
                background: 'rgba(15, 29, 50, 0.9)',
                backdropFilter: 'blur(20px)',
                borderBottom: '1px solid rgba(37,99,235,0.1)',
              }}
            >
              <h2 className="text-lg font-bold text-white">Edit Profile</h2>
              <motion.button
                onClick={onClose}
                className="w-9 h-9 rounded-xl flex items-center justify-center text-slate-400 hover:text-white hover:bg-white/10 transition-all cursor-pointer"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                  <path d="M4 4L14 14M14 4L4 14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                </svg>
              </motion.button>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="p-6 space-y-5">
              {/* Cover Photo */}
              <div>
                <label className="text-xs font-semibold text-slate-300 mb-2 block">Cover Photo</label>
                <div
                  className="h-24 rounded-xl flex items-center justify-center cursor-pointer border border-dashed border-white/15 hover:border-electric/40 transition-colors"
                  style={{ background: profile.coverGradient }}
                >
                  <span className="text-xs text-white/60 font-medium">Click to change cover</span>
                </div>
              </div>

              {/* Profile Photo */}
              <div>
                <label className="text-xs font-semibold text-slate-300 mb-2 block">Profile Photo</label>
                <div className="flex items-center gap-4">
                  <div
                    className="w-16 h-16 rounded-2xl flex items-center justify-center text-xl font-bold text-white"
                    style={{ background: profile.avatarGradient }}
                  >
                    {profile.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <button
                    type="button"
                    className="px-4 py-2 rounded-xl text-xs font-medium text-electric-light bg-electric/10 border border-electric/20 hover:bg-electric/20 transition-all cursor-pointer"
                  >
                    Upload Photo
                  </button>
                </div>
              </div>

              {/* Name */}
              <div>
                <label className="text-xs font-semibold text-slate-300 mb-1.5 block">Full Name</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => handleChange('name', e.target.value)}
                  className="input-dark text-sm"
                />
              </div>

              {/* Bio */}
              <div>
                <label className="text-xs font-semibold text-slate-300 mb-1.5 block">About Me</label>
                <textarea
                  value={formData.bio}
                  onChange={(e) => handleChange('bio', e.target.value)}
                  rows={4}
                  className="input-dark text-sm resize-none"
                />
              </div>

              {/* Branch & Year */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-semibold text-slate-300 mb-1.5 block">Branch</label>
                  <input
                    type="text"
                    value={formData.branch}
                    onChange={(e) => handleChange('branch', e.target.value)}
                    className="input-dark text-sm"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-slate-300 mb-1.5 block">Year</label>
                  <select
                    value={formData.year}
                    onChange={(e) => handleChange('year', e.target.value)}
                    className="input-dark text-sm cursor-pointer"
                    style={{ fontFamily: 'var(--font-sans)' }}
                  >
                    <option value="1st Year">1st Year</option>
                    <option value="2nd Year">2nd Year</option>
                    <option value="3rd Year">3rd Year</option>
                    <option value="4th Year">4th Year</option>
                    <option value="Alumni">Alumni</option>
                  </select>
                </div>
              </div>

              {/* Location */}
              <div>
                <label className="text-xs font-semibold text-slate-300 mb-1.5 block">Location</label>
                <input
                  type="text"
                  value={formData.location}
                  onChange={(e) => handleChange('location', e.target.value)}
                  className="input-dark text-sm"
                />
              </div>

              {/* Links */}
              <div className="space-y-3">
                <label className="text-xs font-semibold text-slate-300 block">Links</label>
                {[
                  { key: 'website', icon: '🌐', label: 'Website' },
                  { key: 'github', icon: '💻', label: 'GitHub' },
                  { key: 'linkedin', icon: '💼', label: 'LinkedIn' },
                ].map(({ key, icon, label }) => (
                  <div key={key} className="flex items-center gap-2">
                    <span className="text-sm w-6 text-center">{icon}</span>
                    <input
                      type="text"
                      value={formData[key]}
                      onChange={(e) => handleChange(key, e.target.value)}
                      placeholder={label}
                      className="input-dark text-sm flex-1"
                    />
                  </div>
                ))}
              </div>

              {/* Resume */}
              <div>
                <label className="text-xs font-semibold text-slate-300 mb-1.5 block">Resume</label>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    className="flex-1 py-3 rounded-xl text-xs font-medium text-slate-300 bg-white/5 border border-white/10 border-dashed hover:border-electric/30 transition-all cursor-pointer text-center"
                  >
                    📎 Upload PDF Resume
                  </button>
                  {profile.resumeUploaded && (
                    <span className="text-[10px] text-green-400 flex items-center gap-1">
                      <div className="w-1.5 h-1.5 rounded-full bg-green-400" />
                      Uploaded
                    </span>
                  )}
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-3 pt-3">
                <button
                  type="button"
                  onClick={onClose}
                  className="flex-1 py-3 rounded-xl text-sm font-medium text-slate-400 bg-white/5 border border-white/10 hover:bg-white/10 transition-all cursor-pointer"
                >
                  Cancel
                </button>
                <motion.button
                  type="submit"
                  className="flex-1 py-3 rounded-xl text-sm font-bold text-white cursor-pointer"
                  style={{
                    background: 'linear-gradient(135deg, #2563eb, #1d4ed8)',
                    boxShadow: '0 0 20px rgba(37,99,235,0.2)',
                  }}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Save Changes
                </motion.button>
              </div>
            </form>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
