import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Navbar from '../components/Navbar';
import TeammateCard from '../components/TeammateCard';
import PostProjectForm from '../components/PostProjectForm';
import { teammates, filterSkills } from '../data/teammateData';
import { currentUser, calculateMatchScore } from '../data/mockData';

export default function FindTeammatesPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilters, setActiveFilters] = useState([]);
  const [sortBy, setSortBy] = useState('match'); // 'match' | 'connections' | 'name'
  const [projectSkills, setProjectSkills] = useState(null); // skills from posted project

  // Determine which skills to match against
  const searchSkills = useMemo(() => {
    const skills = [...activeFilters];

    // Add skills from search query
    if (searchQuery.trim()) {
      const queryLower = searchQuery.toLowerCase();
      filterSkills.forEach(skill => {
        if (skill.toLowerCase().includes(queryLower) && !skills.includes(skill)) {
          skills.push(skill);
        }
      });
    }

    // Add skills from posted project
    if (projectSkills) {
      projectSkills.forEach(skill => {
        if (!skills.includes(skill)) skills.push(skill);
      });
    }

    return skills;
  }, [activeFilters, searchQuery, projectSkills]);

  // Filter and score teammates
  const filteredTeammates = useMemo(() => {
    let results = teammates.map(teammate => {
      // Use searchSkills if available, otherwise fall back to current user's skills
      const skillsToMatch = searchSkills.length > 0 ? searchSkills : currentUser.skills;
      const score = calculateMatchScore(teammate.skills, skillsToMatch);
      return { ...teammate, matchScore: score || 10 };
    });

    // Filter by search query (name or skill text match)
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      results = results.filter(t =>
        t.name.toLowerCase().includes(q) ||
        t.branch.toLowerCase().includes(q) ||
        t.skills.some(s => s.toLowerCase().includes(q))
      );
    }

    // Filter by active skill chips
    if (activeFilters.length > 0) {
      results = results.filter(t =>
        activeFilters.some(filter =>
          t.skills.some(s => s.toLowerCase() === filter.toLowerCase())
        )
      );
    }

    // Sort
    if (sortBy === 'match') {
      results.sort((a, b) => b.matchScore - a.matchScore);
    } else if (sortBy === 'connections') {
      results.sort((a, b) => b.connections - a.connections);
    } else {
      results.sort((a, b) => a.name.localeCompare(b.name));
    }

    return results;
  }, [searchQuery, activeFilters, searchSkills, sortBy]);

  const toggleFilter = (skill) => {
    setActiveFilters(prev =>
      prev.includes(skill) ? prev.filter(s => s !== skill) : [...prev, skill]
    );
  };

  const handleProjectPost = (project) => {
    setProjectSkills(project.skills);
    setActiveFilters([]);
    setSearchQuery('');
  };

  const clearAllFilters = () => {
    setActiveFilters([]);
    setSearchQuery('');
    setProjectSkills(null);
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
        {/* Page Header */}
        <motion.div
          className="mb-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white">
            Find <span className="text-gradient">Teammates</span>
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            Discover the perfect collaborators for your next project
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-[300px_1fr] gap-6">
          {/* ── Left Panel ── */}
          <div className="space-y-4">
            {/* Post a Project Form */}
            <PostProjectForm onProjectPost={handleProjectPost} />

            {/* Active Project Skills */}
            <AnimatePresence>
              {projectSkills && (
                <motion.div
                  className="glass-card p-4"
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                >
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="text-xs font-bold text-white flex items-center gap-1.5">
                      <div className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                      Matching for your project
                    </h4>
                    <button
                      onClick={() => setProjectSkills(null)}
                      className="text-[10px] text-slate-500 hover:text-red-400 transition-colors cursor-pointer"
                    >
                      Clear
                    </button>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {projectSkills.map(skill => (
                      <span
                        key={skill}
                        className="px-2 py-0.5 rounded-md text-[10px] font-medium bg-green-500/15 text-green-400 border border-green-500/25"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Quick Stats */}
            <motion.div
              className="glass-card p-4"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
            >
              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">
                Community Stats
              </h4>
              <div className="space-y-3">
                {[
                  { label: 'Active Members', value: '2,847', icon: '👥' },
                  { label: 'Open Projects', value: '156', icon: '🚀' },
                  { label: 'Matches Made', value: '1,203', icon: '🤝' },
                  { label: 'Skills Listed', value: '89', icon: '⚡' },
                ].map((stat) => (
                  <div key={stat.label} className="flex items-center justify-between">
                    <span className="text-xs text-slate-400 flex items-center gap-2">
                      <span>{stat.icon}</span>
                      {stat.label}
                    </span>
                    <span className="text-sm font-bold text-white">{stat.value}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* ── Right: Search, Filters & Results ── */}
          <div className="space-y-5">
            {/* Search Bar */}
            <motion.div
              className="relative"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.1 }}
            >
              <svg
                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500"
                width="20" height="20" viewBox="0 0 20 20" fill="none"
              >
                <circle cx="8.5" cy="8.5" r="5.5" stroke="currentColor" strokeWidth="1.5"/>
                <path d="M13 13L17 17" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
              </svg>
              <input
                id="teammate-search"
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="What skills are you looking for?"
                className="w-full pl-12 pr-4 py-3.5 rounded-2xl text-sm bg-white/5 border border-white/10 text-slate-200 placeholder-slate-500 outline-none transition-all focus:border-electric/50 focus:bg-white/8 focus:shadow-[0_0_0_4px_rgba(37,99,235,0.1)]"
                style={{ fontFamily: 'var(--font-sans)' }}
              />
            </motion.div>

            {/* Filter Chips */}
            <motion.div
              className="flex flex-wrap gap-2"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              {filterSkills.slice(0, 12).map((skill, i) => (
                <motion.button
                  key={skill}
                  onClick={() => toggleFilter(skill)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-all cursor-pointer border ${
                    activeFilters.includes(skill)
                      ? 'bg-electric/20 text-electric-light border-electric/40 shadow-[0_0_12px_rgba(37,99,235,0.15)]'
                      : 'bg-white/5 text-slate-400 border-white/10 hover:border-white/20 hover:text-slate-300'
                  }`}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.15 + i * 0.02 }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {activeFilters.includes(skill) && '✓ '}{skill}
                </motion.button>
              ))}

              {(activeFilters.length > 0 || projectSkills) && (
                <motion.button
                  onClick={clearAllFilters}
                  className="px-3 py-1.5 rounded-xl text-xs font-medium text-red-400/70 bg-red-500/5 border border-red-500/15 hover:bg-red-500/10 hover:text-red-400 transition-all cursor-pointer"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  whileHover={{ scale: 1.05 }}
                >
                  ✕ Clear all
                </motion.button>
              )}
            </motion.div>

            {/* Results Header */}
            <div className="flex items-center justify-between">
              <motion.p
                className="text-sm text-slate-400"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
              >
                <span className="text-white font-bold">{filteredTeammates.length}</span>{' '}
                {filteredTeammates.length === 1 ? 'teammate' : 'teammates'} found
                {searchSkills.length > 0 && (
                  <span className="text-electric-light"> matching your criteria</span>
                )}
              </motion.p>

              {/* Sort Dropdown */}
              <div className="flex items-center gap-2">
                <span className="text-[11px] text-slate-500">Sort by:</span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="text-xs bg-white/5 border border-white/10 text-slate-300 rounded-lg px-2 py-1.5 outline-none cursor-pointer focus:border-electric/30"
                  style={{ fontFamily: 'var(--font-sans)' }}
                >
                  <option value="match">Best Match</option>
                  <option value="connections">Connections</option>
                  <option value="name">Name</option>
                </select>
              </div>
            </div>

            {/* Results Grid */}
            <motion.div
              className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4"
              layout
            >
              <AnimatePresence mode="popLayout">
                {filteredTeammates.map((teammate, index) => (
                  <TeammateCard
                    key={teammate.id}
                    teammate={teammate}
                    matchScore={teammate.matchScore}
                    index={index}
                    searchSkills={searchSkills}
                  />
                ))}
              </AnimatePresence>

              {filteredTeammates.length === 0 && (
                <motion.div
                  className="col-span-full text-center py-16"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                >
                  <div className="w-16 h-16 mx-auto rounded-2xl bg-white/5 flex items-center justify-center mb-4">
                    <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
                      <circle cx="12" cy="12" r="8" stroke="#64748b" strokeWidth="2"/>
                      <path d="M18 18L24 24" stroke="#64748b" strokeWidth="2" strokeLinecap="round"/>
                    </svg>
                  </div>
                  <h3 className="text-lg font-bold text-white mb-1">No matches found</h3>
                  <p className="text-sm text-slate-400">Try adjusting your filters or search query</p>
                  <button
                    onClick={clearAllFilters}
                    className="mt-4 px-4 py-2 rounded-xl text-sm font-medium text-electric-light border border-electric/20 hover:bg-electric/10 transition-all cursor-pointer"
                  >
                    Clear all filters
                  </button>
                </motion.div>
              )}
            </motion.div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
