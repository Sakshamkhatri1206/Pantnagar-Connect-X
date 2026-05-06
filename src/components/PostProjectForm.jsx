import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { filterSkills } from '../data/teammateData';

export default function PostProjectForm({ onProjectPost }) {
  const [projectName, setProjectName] = useState('');
  const [description, setDescription] = useState('');
  const [selectedSkills, setSelectedSkills] = useState([]);
  const [teamSize, setTeamSize] = useState(3);
  const [showSkillDropdown, setShowSkillDropdown] = useState(false);
  const [skillSearch, setSkillSearch] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const availableSkills = filterSkills.filter(
    s => !selectedSkills.includes(s) && s.toLowerCase().includes(skillSearch.toLowerCase())
  );

  const handleAddSkill = (skill) => {
    setSelectedSkills(prev => [...prev, skill]);
    setSkillSearch('');
    setShowSkillDropdown(false);
  };

  const handleRemoveSkill = (skill) => {
    setSelectedSkills(prev => prev.filter(s => s !== skill));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!projectName.trim() || selectedSkills.length === 0) return;

    setIsSubmitted(true);
    if (onProjectPost) {
      onProjectPost({
        name: projectName,
        description,
        skills: selectedSkills,
        teamSize,
      });
    }

    setTimeout(() => {
      setIsSubmitted(false);
      setProjectName('');
      setDescription('');
      setSelectedSkills([]);
      setTeamSize(3);
    }, 2500);
  };

  return (
    <motion.div
      className="glass-card overflow-hidden"
      initial={{ opacity: 0, x: -30 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5, delay: 0.1 }}
    >
      {/* Header gradient */}
      <div
        className="px-5 py-4"
        style={{
          background: 'linear-gradient(135deg, rgba(37,99,235,0.15) 0%, rgba(124,58,237,0.1) 100%)',
          borderBottom: '1px solid rgba(37,99,235,0.1)',
        }}
      >
        <h3 className="text-sm font-bold text-white flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg flex items-center justify-center bg-electric/20">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M8 3V13" stroke="#60a5fa" strokeWidth="1.5" strokeLinecap="round"/>
              <path d="M3 8H13" stroke="#60a5fa" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
          </div>
          Post a Project
        </h3>
        <p className="text-[11px] text-slate-500 mt-1 ml-10">
          Find the right teammates for your idea
        </p>
      </div>

      <AnimatePresence mode="wait">
        {isSubmitted ? (
          <motion.div
            key="success"
            className="p-8 text-center"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
          >
            <motion.div
              className="w-16 h-16 mx-auto rounded-full flex items-center justify-center mb-4"
              style={{
                background: 'linear-gradient(135deg, #22c55e, #16a34a)',
                boxShadow: '0 0 30px rgba(34,197,94,0.3)',
              }}
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ type: 'spring', stiffness: 200 }}
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path d="M6 12L10 16L18 8" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </motion.div>
            <h4 className="text-lg font-bold text-white">Project Posted!</h4>
            <p className="text-xs text-slate-400 mt-1">Matching teammates will be notified</p>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            className="p-5 space-y-4"
            onSubmit={handleSubmit}
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            {/* Project Name */}
            <div>
              <label className="text-xs font-semibold text-slate-300 mb-1.5 block">
                Project Name
              </label>
              <input
                id="project-name"
                type="text"
                value={projectName}
                onChange={(e) => setProjectName(e.target.value)}
                placeholder="e.g., Smart Farm Monitor"
                className="input-dark text-sm"
              />
            </div>

            {/* Description */}
            <div>
              <label className="text-xs font-semibold text-slate-300 mb-1.5 block">
                Description
              </label>
              <textarea
                id="project-desc"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Brief description of your project..."
                rows={3}
                className="input-dark text-sm resize-none"
              />
            </div>

            {/* Required Skills */}
            <div className="relative">
              <label className="text-xs font-semibold text-slate-300 mb-1.5 block">
                Required Skills
              </label>

              {/* Selected skill tags */}
              <div className="flex flex-wrap gap-1.5 mb-2">
                <AnimatePresence>
                  {selectedSkills.map((skill) => (
                    <motion.span
                      key={skill}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-medium bg-electric/15 text-electric-light border border-electric/25"
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.8 }}
                      layout
                    >
                      {skill}
                      <button
                        type="button"
                        onClick={() => handleRemoveSkill(skill)}
                        className="text-slate-400 hover:text-red-400 transition-colors cursor-pointer ml-0.5"
                      >
                        ×
                      </button>
                    </motion.span>
                  ))}
                </AnimatePresence>
              </div>

              {/* Skill search input */}
              <div className="relative">
                <input
                  id="skill-search"
                  type="text"
                  value={skillSearch}
                  onChange={(e) => {
                    setSkillSearch(e.target.value);
                    setShowSkillDropdown(true);
                  }}
                  onFocus={() => setShowSkillDropdown(true)}
                  placeholder="Search & add skills..."
                  className="input-dark text-sm"
                />

                {/* Dropdown */}
                <AnimatePresence>
                  {showSkillDropdown && availableSkills.length > 0 && (
                    <motion.div
                      className="absolute top-full left-0 right-0 mt-1.5 rounded-xl overflow-hidden z-20 max-h-36 overflow-y-auto"
                      style={{
                        background: 'rgba(15, 29, 50, 0.95)',
                        backdropFilter: 'blur(20px)',
                        border: '1px solid rgba(37,99,235,0.2)',
                      }}
                      initial={{ opacity: 0, y: -5 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -5 }}
                    >
                      {availableSkills.slice(0, 6).map((skill) => (
                        <button
                          key={skill}
                          type="button"
                          onClick={() => handleAddSkill(skill)}
                          className="w-full px-3 py-2 text-left text-xs text-slate-300 hover:bg-electric/10 hover:text-electric-light transition-colors cursor-pointer flex items-center gap-2"
                        >
                          <span className="w-1 h-1 rounded-full bg-electric/50" />
                          {skill}
                        </button>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

            {/* Team Size */}
            <div>
              <label className="text-xs font-semibold text-slate-300 mb-1.5 block">
                Team Size
              </label>
              <div className="flex items-center gap-3">
                {[2, 3, 4, 5, 6].map((size) => (
                  <motion.button
                    key={size}
                    type="button"
                    onClick={() => setTeamSize(size)}
                    className={`w-10 h-10 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
                      teamSize === size
                        ? 'bg-electric text-white shadow-[0_0_15px_rgba(37,99,235,0.3)]'
                        : 'bg-white/5 text-slate-400 border border-white/10 hover:border-electric/30'
                    }`}
                    whileHover={{ scale: 1.08 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    {size}
                  </motion.button>
                ))}
              </div>
            </div>

            {/* Submit */}
            <motion.button
              id="btn-post-project"
              type="submit"
              className="btn-electric w-full mt-2"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              disabled={!projectName.trim() || selectedSkills.length === 0}
              style={{
                opacity: !projectName.trim() || selectedSkills.length === 0 ? 0.5 : 1,
              }}
            >
              <span className="flex items-center justify-center gap-2">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M2 14L14 8L2 2V6.5L10 8L2 9.5V14Z" fill="currentColor"/>
                </svg>
                Post & Find Teammates
              </span>
            </motion.button>
          </motion.form>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
