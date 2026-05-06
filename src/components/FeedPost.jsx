import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { currentUser, calculateMatchScore } from '../data/mockData';

export default function FeedPost({ post, index }) {
  const [liked, setLiked] = useState(post.isLiked);
  const [likeCount, setLikeCount] = useState(post.likes);

  const matchScore = useMemo(() => {
    if (post.type !== 'project' || !post.requiredSkills) return null;
    return calculateMatchScore(currentUser.skills, post.requiredSkills);
  }, [post]);

  const handleLike = () => {
    setLiked(!liked);
    setLikeCount(prev => liked ? prev - 1 : prev + 1);
  };

  const getInitials = (name) => name.split(' ').map(n => n[0]).join('');

  const avatarGradients = [
    'linear-gradient(135deg, #2563eb, #06b6d4)',
    'linear-gradient(135deg, #7c3aed, #ec4899)',
    'linear-gradient(135deg, #059669, #2563eb)',
    'linear-gradient(135deg, #dc2626, #f59e0b)',
    'linear-gradient(135deg, #7c3aed, #2563eb)',
  ];

  return (
    <motion.article
      className="glass-card glass-card-hover overflow-hidden"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1, ease: [0.4, 0, 0.2, 1] }}
    >
      {/* AI Match Badge — project posts only */}
      {matchScore !== null && (
        <div className="relative">
          <motion.div
            className="absolute top-4 right-4 z-10"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.1 + 0.3, type: 'spring' }}
          >
            <div
              className="relative flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold"
              style={{
                background: matchScore >= 70
                  ? 'linear-gradient(135deg, rgba(34,197,94,0.15), rgba(16,185,129,0.15))'
                  : matchScore >= 40
                    ? 'linear-gradient(135deg, rgba(245,158,11,0.15), rgba(251,191,36,0.15))'
                    : 'linear-gradient(135deg, rgba(100,116,139,0.15), rgba(148,163,184,0.15))',
                border: `1px solid ${
                  matchScore >= 70 ? 'rgba(34,197,94,0.3)' : matchScore >= 40 ? 'rgba(245,158,11,0.3)' : 'rgba(100,116,139,0.3)'
                }`,
                boxShadow: matchScore >= 70
                  ? '0 0 20px rgba(34,197,94,0.15)'
                  : matchScore >= 40
                    ? '0 0 20px rgba(245,158,11,0.1)'
                    : 'none',
              }}
            >
              {/* Pulsing glow dot */}
              <motion.div
                className="w-1.5 h-1.5 rounded-full"
                style={{
                  background: matchScore >= 70 ? '#22c55e' : matchScore >= 40 ? '#f59e0b' : '#94a3b8',
                }}
                animate={{
                  boxShadow: [
                    `0 0 0px ${matchScore >= 70 ? '#22c55e' : '#f59e0b'}`,
                    `0 0 8px ${matchScore >= 70 ? '#22c55e' : '#f59e0b'}`,
                    `0 0 0px ${matchScore >= 70 ? '#22c55e' : '#f59e0b'}`,
                  ],
                }}
                transition={{ duration: 2, repeat: Infinity }}
              />
              <span style={{
                color: matchScore >= 70 ? '#4ade80' : matchScore >= 40 ? '#fbbf24' : '#94a3b8',
              }}>
                AI Match: {matchScore}%
              </span>
            </div>
          </motion.div>
        </div>
      )}

      <div className="p-5">
        {/* Author Header */}
        <div className="flex items-start gap-3 mb-4">
          <motion.div
            className="w-11 h-11 rounded-xl flex items-center justify-center text-sm font-bold text-white shrink-0"
            style={{ background: avatarGradients[index % avatarGradients.length] }}
            whileHover={{ scale: 1.1 }}
          >
            {getInitials(post.author.name)}
          </motion.div>

          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2">
              <h3 className="text-sm font-bold text-white truncate">{post.author.name}</h3>
              {post.author.company && (
                <span className="text-[10px] px-2 py-0.5 rounded-md bg-electric/10 text-electric-light font-medium border border-electric/20">
                  {post.author.company}
                </span>
              )}
            </div>
            <p className="text-xs text-slate-400 truncate">
              {post.author.branch}
              {post.author.role && ` • ${post.author.role}`}
            </p>
            <p className="text-[11px] text-slate-600">{post.timeAgo}</p>
          </div>

          {/* More Options */}
          <button className="text-slate-500 hover:text-slate-300 transition-colors p-1 cursor-pointer">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <circle cx="8" cy="3" r="1.2" fill="currentColor"/>
              <circle cx="8" cy="8" r="1.2" fill="currentColor"/>
              <circle cx="8" cy="13" r="1.2" fill="currentColor"/>
            </svg>
          </button>
        </div>

        {/* Project Badge (for project posts) */}
        {post.type === 'project' && post.projectTitle && (
          <motion.div
            className="mb-3 p-3 rounded-xl border border-electric/15 bg-electric/5"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: index * 0.1 + 0.2 }}
          >
            <div className="flex items-center justify-between flex-wrap gap-2">
              <div className="flex items-center gap-2">
                <span className="text-base">🚀</span>
                <span className="text-sm font-semibold text-electric-light">{post.projectTitle}</span>
              </div>
              <div className="flex items-center gap-3 text-[11px] text-slate-500">
                <span className="flex items-center gap-1">
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                    <circle cx="6" cy="4" r="2" stroke="currentColor" strokeWidth="1.2"/>
                    <path d="M2 10C2 8 4 7 6 7C8 7 10 8 10 10" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
                  </svg>
                  {post.teamSize}
                </span>
                <span className="flex items-center gap-1">
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                    <rect x="1.5" y="2" width="9" height="8" rx="1.5" stroke="currentColor" strokeWidth="1.2"/>
                    <path d="M1.5 5H10.5" stroke="currentColor" strokeWidth="1.2"/>
                    <path d="M4 1V3" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
                    <path d="M8 1V3" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
                  </svg>
                  {post.deadline}
                </span>
              </div>
            </div>

            {/* Required Skills */}
            {post.requiredSkills && (
              <div className="flex flex-wrap gap-1.5 mt-2.5">
                {post.requiredSkills.map((skill) => {
                  const isMatch = currentUser.skills.some(
                    s => s.toLowerCase() === skill.toLowerCase()
                  );
                  return (
                    <span
                      key={skill}
                      className={`px-2 py-0.5 rounded-md text-[10px] font-medium ${
                        isMatch
                          ? 'bg-green-500/15 text-green-400 border border-green-500/25'
                          : 'bg-white/5 text-slate-400 border border-white/10'
                      }`}
                    >
                      {isMatch && '✓ '}{skill}
                    </span>
                  );
                })}
              </div>
            )}
          </motion.div>
        )}

        {/* Post Content */}
        <p className="text-sm text-slate-300 leading-relaxed whitespace-pre-line">
          {post.content}
        </p>

        {/* Engagement Stats */}
        <div className="flex items-center justify-between mt-4 pt-3 border-t border-white/5 text-xs text-slate-500">
          <div className="flex items-center gap-1.5">
            <div className="flex -space-x-1">
              <div className="w-4 h-4 rounded-full bg-electric flex items-center justify-center">
                <svg width="8" height="8" viewBox="0 0 8 8" fill="none">
                  <path d="M4 1C2.5 1 1.5 2 1.5 3C1.5 5.5 4 7 4 7C4 7 6.5 5.5 6.5 3C6.5 2 5.5 1 4 1Z" fill="white"/>
                </svg>
              </div>
              <div className="w-4 h-4 rounded-full bg-purple-500 flex items-center justify-center">
                <span className="text-[6px]">👏</span>
              </div>
            </div>
            <span>{likeCount}</span>
          </div>
          <span>{post.comments} comments • {post.shares} shares</span>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-1 mt-3 pt-3 border-t border-white/5">
          {[
            {
              id: 'like',
              label: 'Like',
              active: liked,
              onClick: handleLike,
              icon: (
                <svg width="18" height="18" viewBox="0 0 18 18" fill={liked ? '#3b82f6' : 'none'}>
                  <path d="M9 3.5C7.5 1.5 4.5 1.5 3 3.5C1.5 5.5 2 8 5 10.5L9 14L13 10.5C16 8 16.5 5.5 15 3.5C13.5 1.5 10.5 1.5 9 3.5Z" stroke={liked ? '#3b82f6' : 'currentColor'} strokeWidth="1.3" strokeLinejoin="round"/>
                </svg>
              ),
            },
            {
              id: 'comment',
              label: 'Comment',
              icon: (
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                  <path d="M3 4C3 3.45 3.45 3 4 3H14C14.55 3 15 3.45 15 4V11C15 11.55 14.55 12 14 12H6L3 15V4Z" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round"/>
                </svg>
              ),
            },
            {
              id: 'share',
              label: 'Share',
              icon: (
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                  <path d="M3 9V14C3 14.55 3.45 15 4 15H14C14.55 15 15 14.55 15 14V9" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M9 3V11" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/>
                  <path d="M6 6L9 3L12 6" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              ),
            },
          ].map((action) => (
            <motion.button
              key={action.id}
              id={`btn-${action.id}-${post.id}`}
              onClick={action.onClick}
              className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-xl text-xs font-medium transition-all cursor-pointer ${
                action.active
                  ? 'text-electric-light bg-electric/10'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-white/5'
              }`}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              {action.icon}
              <span>{action.label}</span>
            </motion.button>
          ))}
        </div>
      </div>
    </motion.article>
  );
}
