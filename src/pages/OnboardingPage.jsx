import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

const skillOptions = [
  'React', 'Python', 'JavaScript', 'Machine Learning', 'Node.js', 'C++',
  'Flutter', 'TensorFlow', 'SQL', 'Figma', 'Docker', 'AWS',
  'TypeScript', 'Java', 'Data Science', 'IoT', 'Arduino', 'Go',
  'UI/UX Design', 'Blockchain', 'Computer Vision', 'NLP',
];

const goals = [
  { id: 'teammates', icon: '🤝', title: 'Find Teammates', desc: 'Collaborate on projects with skilled peers' },
  { id: 'mentors', icon: '🎓', title: 'Find Mentors', desc: 'Get guidance from experienced alumni' },
  { id: 'jobs', icon: '💼', title: 'Find Internships', desc: 'Discover internship & job opportunities' },
  { id: 'learn', icon: '📚', title: 'Learn & Grow', desc: 'Upskill through projects and courses' },
];

const suggestedAlumni = [
  { id: 'a1', name: 'Dr. Meera Joshi', role: 'Research Scientist at ICAR', batch: '2018', gradient: 'linear-gradient(135deg, #22c55e, #16a34a)', followers: '1.2k' },
  { id: 'a2', name: 'Rahul Negi', role: 'SDE-2 at Google', batch: '2022', gradient: 'linear-gradient(135deg, #4285f4, #34a853)', followers: '3.4k' },
  { id: 'a3', name: 'Aisha Khan', role: 'Product Manager at Razorpay', batch: '2019', gradient: 'linear-gradient(135deg, #2563eb, #7c3aed)', followers: '2.1k' },
  { id: 'a4', name: 'Saurabh Tiwari', role: 'Senior PM at Swiggy', batch: '2018', gradient: 'linear-gradient(135deg, #f97316, #ef4444)', followers: '1.8k' },
  { id: 'a5', name: 'Divya Sharma', role: 'SDE at Microsoft', batch: '2021', gradient: 'linear-gradient(135deg, #00a4ef, #7fba00)', followers: '2.6k' },
];

export default function OnboardingPage() {
  const [step, setStep] = useState(1);
  const [selectedSkills, setSelectedSkills] = useState([]);
  const [selectedGoals, setSelectedGoals] = useState([]);
  const [followedAlumni, setFollowedAlumni] = useState([]);
  const navigate = useNavigate();

  const getInitials = (name) => name.split(' ').map(n => n[0]).join('');

  const toggleSkill = (skill) => {
    setSelectedSkills(prev =>
      prev.includes(skill) ? prev.filter(s => s !== skill) : [...prev, skill]
    );
  };

  const toggleGoal = (goalId) => {
    setSelectedGoals(prev =>
      prev.includes(goalId) ? prev.filter(g => g !== goalId) : [...prev, goalId]
    );
  };

  const toggleFollow = (alumniId) => {
    setFollowedAlumni(prev =>
      prev.includes(alumniId) ? prev.filter(a => a !== alumniId) : [...prev, alumniId]
    );
  };

  const canProceed = () => {
    if (step === 1) return selectedSkills.length >= 3;
    if (step === 2) return selectedGoals.length >= 1;
    if (step === 3) return followedAlumni.length >= 3;
    return false;
  };

  const handleNext = () => {
    if (step < 3) setStep(step + 1);
    else navigate('/dashboard');
  };

  const stepVariants = {
    enter: { opacity: 0, x: 80, scale: 0.98 },
    center: { opacity: 1, x: 0, scale: 1 },
    exit: { opacity: 0, x: -80, scale: 0.98 },
  };

  return (
    <motion.div
      className="min-h-screen bg-navy-950 flex flex-col items-center justify-center px-4 py-8"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      {/* Header */}
      <motion.div
        className="text-center mb-8"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-2xl font-extrabold text-white mb-1">
          Welcome to <span className="text-gradient">Pantnagar Connect X</span>
        </h1>
        <p className="text-sm text-slate-400">Let's set up your profile in 3 quick steps</p>
      </motion.div>

      {/* Progress Bar */}
      <div className="flex items-center gap-2 mb-8 w-full max-w-md">
        {[1, 2, 3].map((s) => (
          <div key={s} className="flex-1 relative">
            <div className="h-1.5 rounded-full bg-navy-700 overflow-hidden">
              <motion.div
                className="h-full rounded-full"
                style={{
                  background: s <= step
                    ? 'linear-gradient(90deg, #2563eb, #3b82f6)'
                    : 'transparent',
                }}
                initial={{ width: '0%' }}
                animate={{ width: s <= step ? '100%' : '0%' }}
                transition={{ duration: 0.4 }}
              />
            </div>
            <div className="flex items-center justify-center mt-2">
              <motion.div
                className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
                  s <= step
                    ? 'bg-electric text-white shadow-[0_0_12px_rgba(37,99,235,0.3)]'
                    : 'bg-navy-700 text-slate-500'
                }`}
                animate={s === step ? { scale: [1, 1.1, 1] } : {}}
                transition={{ duration: 0.5 }}
              >
                {s < step ? '✓' : s}
              </motion.div>
            </div>
          </div>
        ))}
      </div>

      {/* Step Content */}
      <div className="w-full max-w-lg">
        <AnimatePresence mode="wait">
          {/* ── Step 1: Skills ── */}
          {step === 1 && (
            <motion.div
              key="step1"
              variants={stepVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.35, ease: [0.4, 0, 0.2, 1] }}
              className="glass-card p-6"
            >
              <div className="text-center mb-5">
                <span className="text-3xl block mb-2">⚡</span>
                <h2 className="text-xl font-bold text-white">Add your skills</h2>
                <p className="text-xs text-slate-400 mt-1">Select at least 3 skills you're proficient in</p>
              </div>

              <div className="flex flex-wrap gap-2 justify-center">
                {skillOptions.map((skill) => (
                  <motion.button
                    key={skill}
                    onClick={() => toggleSkill(skill)}
                    className={`px-3.5 py-2 rounded-xl text-xs font-medium transition-all cursor-pointer border ${
                      selectedSkills.includes(skill)
                        ? 'bg-electric/20 text-electric-light border-electric/40 shadow-[0_0_12px_rgba(37,99,235,0.15)]'
                        : 'bg-white/5 text-slate-400 border-white/10 hover:border-white/20'
                    }`}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    {selectedSkills.includes(skill) && '✓ '}{skill}
                  </motion.button>
                ))}
              </div>

              <p className="text-center text-xs text-slate-500 mt-4">
                {selectedSkills.length}/3 minimum selected
              </p>
            </motion.div>
          )}

          {/* ── Step 2: Goals ── */}
          {step === 2 && (
            <motion.div
              key="step2"
              variants={stepVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.35, ease: [0.4, 0, 0.2, 1] }}
              className="glass-card p-6"
            >
              <div className="text-center mb-5">
                <span className="text-3xl block mb-2">🎯</span>
                <h2 className="text-xl font-bold text-white">What are you looking for?</h2>
                <p className="text-xs text-slate-400 mt-1">Select what matters most to you</p>
              </div>

              <div className="grid grid-cols-2 gap-3">
                {goals.map((goal) => (
                  <motion.button
                    key={goal.id}
                    onClick={() => toggleGoal(goal.id)}
                    className={`p-4 rounded-2xl text-left transition-all cursor-pointer border ${
                      selectedGoals.includes(goal.id)
                        ? 'bg-electric/10 border-electric/30 shadow-[0_0_20px_rgba(37,99,235,0.1)]'
                        : 'bg-white/3 border-white/8 hover:border-white/15'
                    }`}
                    whileHover={{ scale: 1.02, y: -2 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <span className="text-2xl block mb-2">{goal.icon}</span>
                    <h3 className={`text-sm font-bold mb-0.5 ${
                      selectedGoals.includes(goal.id) ? 'text-electric-light' : 'text-white'
                    }`}>
                      {goal.title}
                    </h3>
                    <p className="text-[11px] text-slate-500 leading-relaxed">{goal.desc}</p>
                    {selectedGoals.includes(goal.id) && (
                      <motion.div
                        className="mt-2 text-[10px] text-electric-light font-semibold"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                      >
                        ✓ Selected
                      </motion.div>
                    )}
                  </motion.button>
                ))}
              </div>
            </motion.div>
          )}

          {/* ── Step 3: Follow Alumni ── */}
          {step === 3 && (
            <motion.div
              key="step3"
              variants={stepVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.35, ease: [0.4, 0, 0.2, 1] }}
              className="glass-card p-6"
            >
              <div className="text-center mb-5">
                <span className="text-3xl block mb-2">🌟</span>
                <h2 className="text-xl font-bold text-white">Follow alumni to get started</h2>
                <p className="text-xs text-slate-400 mt-1">Follow at least 3 alumni to build your network</p>
              </div>

              <div className="space-y-3">
                {suggestedAlumni.map((alumni) => (
                  <motion.div
                    key={alumni.id}
                    className={`flex items-center gap-3 p-3 rounded-xl border transition-all ${
                      followedAlumni.includes(alumni.id)
                        ? 'bg-electric/5 border-electric/20'
                        : 'bg-white/2 border-white/5 hover:border-white/10'
                    }`}
                    whileHover={{ x: 3 }}
                  >
                    <div
                      className="w-11 h-11 rounded-2xl flex items-center justify-center text-sm font-bold text-white shrink-0"
                      style={{ background: alumni.gradient }}
                    >
                      {getInitials(alumni.name)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="text-sm font-bold text-white truncate">{alumni.name}</h4>
                      <p className="text-[11px] text-slate-400 truncate">{alumni.role}</p>
                      <p className="text-[10px] text-slate-600">Batch {alumni.batch} • {alumni.followers} followers</p>
                    </div>
                    <motion.button
                      onClick={() => toggleFollow(alumni.id)}
                      className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                        followedAlumni.includes(alumni.id)
                          ? 'bg-electric/15 text-electric-light border border-electric/30'
                          : 'bg-electric text-white shadow-[0_0_12px_rgba(37,99,235,0.2)]'
                      }`}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      {followedAlumni.includes(alumni.id) ? '✓ Following' : '+ Follow'}
                    </motion.button>
                  </motion.div>
                ))}
              </div>

              <p className="text-center text-xs text-slate-500 mt-4">
                {followedAlumni.length}/3 minimum followed
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Navigation Buttons */}
        <div className="flex items-center justify-between mt-6">
          <motion.button
            onClick={() => step > 1 && setStep(step - 1)}
            className={`px-5 py-2.5 rounded-xl text-sm font-medium transition-all cursor-pointer ${
              step > 1
                ? 'text-slate-300 bg-white/5 border border-white/10 hover:bg-white/10'
                : 'text-transparent pointer-events-none'
            }`}
            whileHover={step > 1 ? { scale: 1.03 } : {}}
          >
            ← Back
          </motion.button>

          <span className="text-xs text-slate-600">Step {step} of 3</span>

          <motion.button
            onClick={handleNext}
            disabled={!canProceed()}
            className="px-6 py-2.5 rounded-xl text-sm font-bold text-white cursor-pointer"
            style={{
              background: canProceed()
                ? 'linear-gradient(135deg, #2563eb, #1d4ed8)'
                : 'rgba(255,255,255,0.05)',
              color: canProceed() ? 'white' : '#475569',
              boxShadow: canProceed() ? '0 0 20px rgba(37,99,235,0.2)' : 'none',
            }}
            whileHover={canProceed() ? { scale: 1.03 } : {}}
            whileTap={canProceed() ? { scale: 0.97 } : {}}
          >
            {step === 3 ? 'Enter Dashboard →' : 'Next →'}
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}
