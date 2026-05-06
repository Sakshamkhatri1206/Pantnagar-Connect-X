import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Navbar from '../components/Navbar';
import RoadmapStepCard from '../components/RoadmapStepCard';
import AlumniStoryCard from '../components/AlumniStoryCard';
import { generateRoadmap } from '../data/roadmapData';

const suggestions = [
  'Data Scientist',
  'SDE at Google',
  'Product Manager',
  'ML Engineer',
  'Full Stack Developer',
  'Backend Engineer at Amazon',
];

export default function AlumniRoadmapPage() {
  const [goalInput, setGoalInput] = useState('');
  const [roadmap, setRoadmap] = useState(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const timelineRef = useRef(null);

  const handleGenerate = (goal) => {
    const target = goal || goalInput;
    if (!target.trim()) return;

    setGoalInput(target);
    setIsGenerating(true);
    setRoadmap(null);
    setShowSuggestions(false);

    // Simulate AI generation delay
    setTimeout(() => {
      const result = generateRoadmap(target);
      setRoadmap(result);
      setIsGenerating(false);

      // Scroll to timeline
      setTimeout(() => {
        timelineRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 300);
    }, 1500);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    handleGenerate();
  };

  return (
    <motion.div
      className="min-h-screen bg-navy-950"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
    >
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-20 pb-24 md:pb-8">
        {/* ── Hero Section ── */}
        <motion.div
          className="text-center max-w-2xl mx-auto mb-10"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <motion.div
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-semibold mb-4"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
          >
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M7 1L8.8 4.6L13 5.2L10 8.1L10.6 12.3L7 10.4L3.4 12.3L4 8.1L1 5.2L5.2 4.6L7 1Z" fill="currentColor"/>
            </svg>
            AI-Powered Career Roadmap
          </motion.div>

          <h1 className="text-3xl sm:text-4xl font-extrabold text-white mb-3">
            Your Path from <span className="text-gradient">GBPUAT</span> to{' '}
            <span style={{ color: '#f59e0b' }}>Dream Career</span>
          </h1>
          <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
            Tell us your dream role, and we'll map the exact journey — with skills, projects, internships, and alumni who've walked this path.
          </p>
        </motion.div>

        {/* ── Search Input ── */}
        <motion.div
          className="max-w-2xl mx-auto mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.5 }}
        >
          <form onSubmit={handleSubmit} className="relative">
            <div
              className="relative rounded-2xl overflow-hidden"
              style={{
                background: 'rgba(15, 29, 50, 0.8)',
                border: '1px solid rgba(245, 158, 11, 0.2)',
                boxShadow: '0 0 40px rgba(245, 158, 11, 0.05)',
              }}
            >
              <div className="flex items-center">
                <div className="pl-5 pr-3">
                  <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
                    <path d="M11 2L13.5 7.5L19 8.5L15 12.5L16 18L11 15.5L6 18L7 12.5L3 8.5L8.5 7.5L11 2Z" stroke="#f59e0b" strokeWidth="1.5" strokeLinejoin="round" fill="rgba(245,158,11,0.1)"/>
                  </svg>
                </div>
                <input
                  id="roadmap-goal"
                  type="text"
                  value={goalInput}
                  onChange={(e) => {
                    setGoalInput(e.target.value);
                    setShowSuggestions(e.target.value.length > 0);
                  }}
                  onFocus={() => setShowSuggestions(true)}
                  onBlur={() => setTimeout(() => setShowSuggestions(false), 200)}
                  placeholder="What role do you want to reach?"
                  className="flex-1 py-4 bg-transparent text-white placeholder-slate-500 text-base outline-none"
                  style={{ fontFamily: 'var(--font-sans)' }}
                />
                <motion.button
                  id="btn-generate-roadmap"
                  type="submit"
                  className="mr-2 px-5 py-2.5 rounded-xl text-sm font-bold cursor-pointer"
                  style={{
                    background: 'linear-gradient(135deg, #f59e0b, #d97706)',
                    color: '#0a1628',
                    boxShadow: '0 0 20px rgba(245, 158, 11, 0.2)',
                  }}
                  whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(245, 158, 11, 0.35)' }}
                  whileTap={{ scale: 0.95 }}
                  disabled={isGenerating}
                >
                  {isGenerating ? (
                    <span className="flex items-center gap-2">
                      <motion.div
                        className="w-4 h-4 border-2 border-navy-950/30 border-t-navy-950 rounded-full"
                        animate={{ rotate: 360 }}
                        transition={{ duration: 0.8, repeat: Infinity, ease: 'linear' }}
                      />
                      Generating...
                    </span>
                  ) : (
                    'Generate Roadmap'
                  )}
                </motion.button>
              </div>
            </div>

            {/* Autocomplete Suggestions */}
            <AnimatePresence>
              {showSuggestions && !roadmap && (
                <motion.div
                  className="absolute top-full left-0 right-0 mt-2 rounded-xl overflow-hidden z-20"
                  style={{
                    background: 'rgba(15, 29, 50, 0.95)',
                    backdropFilter: 'blur(20px)',
                    border: '1px solid rgba(245, 158, 11, 0.15)',
                  }}
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                >
                  <p className="px-4 pt-3 pb-1 text-[10px] font-bold text-slate-500 uppercase tracking-wider">
                    Popular goals
                  </p>
                  {suggestions
                    .filter(s => !goalInput || s.toLowerCase().includes(goalInput.toLowerCase()))
                    .map((suggestion) => (
                      <button
                        key={suggestion}
                        type="button"
                        onClick={() => handleGenerate(suggestion)}
                        className="w-full px-4 py-2.5 text-left text-sm text-slate-300 hover:bg-amber-500/10 hover:text-amber-300 transition-colors cursor-pointer flex items-center gap-2.5"
                      >
                        <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                          <path d="M3 7H11M11 7L7.5 3.5M11 7L7.5 10.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                        {suggestion}
                      </button>
                    ))}
                </motion.div>
              )}
            </AnimatePresence>
          </form>

          {/* Quick Suggestion Pills */}
          {!roadmap && !isGenerating && (
            <motion.div
              className="flex flex-wrap justify-center gap-2 mt-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              {suggestions.slice(0, 4).map((s) => (
                <motion.button
                  key={s}
                  onClick={() => handleGenerate(s)}
                  className="px-3 py-1.5 rounded-xl text-xs font-medium text-amber-400/70 bg-amber-500/5 border border-amber-500/15 hover:bg-amber-500/10 hover:text-amber-400 hover:border-amber-500/25 transition-all cursor-pointer"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {s}
                </motion.button>
              ))}
            </motion.div>
          )}
        </motion.div>

        {/* ── Generating Animation ── */}
        <AnimatePresence>
          {isGenerating && (
            <motion.div
              className="text-center py-16"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <motion.div
                className="w-20 h-20 mx-auto rounded-3xl flex items-center justify-center mb-6"
                style={{
                  background: 'linear-gradient(135deg, rgba(245,158,11,0.15), rgba(245,158,11,0.05))',
                  border: '1px solid rgba(245,158,11,0.2)',
                }}
                animate={{
                  rotate: [0, 10, -10, 0],
                  scale: [1, 1.05, 1],
                }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <span className="text-3xl">🧠</span>
              </motion.div>
              <h3 className="text-lg font-bold text-white mb-2">Generating your roadmap...</h3>
              <p className="text-sm text-slate-400">Analyzing career paths and alumni journeys</p>

              {/* Loading bars */}
              <div className="max-w-xs mx-auto mt-6 space-y-2">
                {['Mapping career trajectory', 'Finding alumni matches', 'Building skill tree'].map((label, i) => (
                  <div key={label} className="flex items-center gap-3">
                    <span className="text-[10px] text-slate-500 w-36 text-right">{label}</span>
                    <div className="flex-1 h-1.5 rounded-full bg-navy-800 overflow-hidden">
                      <motion.div
                        className="h-full rounded-full bg-gradient-to-r from-amber-500 to-amber-400"
                        initial={{ width: '0%' }}
                        animate={{ width: '100%' }}
                        transition={{ duration: 1 + i * 0.3, delay: i * 0.3, ease: 'easeInOut' }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ── Roadmap Results ── */}
        <AnimatePresence>
          {roadmap && !isGenerating && (
            <motion.div
              ref={timelineRef}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
            >
              {/* Result Header */}
              <motion.div
                className="text-center mb-8"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
              >
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-500/10 border border-amber-500/20 mb-3">
                  <motion.div
                    className="w-2 h-2 rounded-full bg-amber-400"
                    animate={{ scale: [1, 1.4, 1], opacity: [1, 0.6, 1] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  />
                  <span className="text-xs font-semibold text-amber-400">
                    Roadmap Generated
                  </span>
                </div>
                <h2 className="text-2xl font-extrabold text-white">
                  Your path to{' '}
                  <span style={{ color: '#f59e0b' }}>{roadmap.title}</span>
                </h2>
              </motion.div>

              {/* 2-Column Layout: Timeline + Alumni */}
              <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-8">
                {/* ── Timeline ── */}
                <div>
                  {roadmap.steps.map((step, index) => (
                    <RoadmapStepCard
                      key={step.id}
                      step={step}
                      index={index}
                      totalSteps={roadmap.steps.length}
                    />
                  ))}
                </div>

                {/* ── Alumni Panel ── */}
                <div className="space-y-4">
                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.4 }}
                  >
                    <h3 className="text-sm font-bold text-white mb-1 flex items-center gap-2">
                      <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                        <path d="M9 2L11 6.5L16 7.2L12.5 10.5L13.3 15.5L9 13.2L4.7 15.5L5.5 10.5L2 7.2L7 6.5L9 2Z" fill="#f59e0b"/>
                      </svg>
                      Alumni Who Made This Journey
                    </h3>
                    <p className="text-xs text-slate-500 mb-4">
                      Real stories from GBPUAT graduates
                    </p>
                  </motion.div>

                  {roadmap.alumni.map((alumni, index) => (
                    <AlumniStoryCard
                      key={alumni.name}
                      alumni={alumni}
                      index={index}
                    />
                  ))}

                  {/* Motivation Card */}
                  <motion.div
                    className="rounded-2xl p-5 text-center"
                    style={{
                      background: 'linear-gradient(135deg, rgba(245,158,11,0.08), rgba(245,158,11,0.02))',
                      border: '1px solid rgba(245,158,11,0.15)',
                    }}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1 }}
                  >
                    <span className="text-3xl block mb-3">🌟</span>
                    <p className="text-sm font-semibold text-amber-300 leading-relaxed">
                      "Every expert was once a beginner. Your GBPUAT journey is the first chapter of an amazing story."
                    </p>
                    <p className="text-xs text-slate-500 mt-2">— Pantnagar Connect X</p>
                  </motion.div>
                </div>
              </div>

              {/* Reset Button */}
              <motion.div
                className="text-center mt-10"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.2 }}
              >
                <button
                  onClick={() => { setRoadmap(null); setGoalInput(''); }}
                  className="px-6 py-2.5 rounded-xl text-sm font-medium text-slate-400 border border-white/10 hover:border-amber-500/30 hover:text-amber-400 transition-all cursor-pointer"
                >
                  ← Try another career path
                </button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
