import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Navbar from '../components/Navbar';
import LeftSidebar from '../components/LeftSidebar';
import FeedPost from '../components/FeedPost';
import RightSidebar from '../components/RightSidebar';
import { feedPosts } from '../data/mockData';
import { DashboardSkeleton } from '../components/SkeletonLoader';

export default function DashboardPage() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 1200);
    return () => clearTimeout(timer);
  }, []);

  return (
    <motion.div
      className="min-h-screen bg-navy-950"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
    >
      <Navbar />

      <AnimatePresence mode="wait">
        {isLoading ? (
          <motion.div
            key="skeleton"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <DashboardSkeleton />
          </motion.div>
        ) : (
          <motion.div
            key="content"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            {/* Main 3-Column Layout */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-20 pb-24 md:pb-8">
              <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr_300px] gap-6">
                {/* Left Sidebar — hidden on mobile */}
                <div className="hidden lg:block">
                  <div className="sticky top-20">
                    <LeftSidebar />
                  </div>
                </div>

                {/* Center Feed */}
                <div className="space-y-4">
                  {/* Create Post Box */}
                  <motion.div
                    className="glass-card p-4"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4 }}
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className="w-10 h-10 rounded-xl flex items-center justify-center text-sm font-bold text-white shrink-0"
                        style={{ background: 'linear-gradient(135deg, #2563eb, #7c3aed)' }}
                      >
                        AS
                      </div>
                      <button
                        id="btn-create-post"
                        className="flex-1 text-left px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-sm text-slate-500 hover:border-electric/30 hover:text-slate-400 transition-all cursor-pointer"
                      >
                        Start a post, share a project idea...
                      </button>
                    </div>

                    <div className="flex items-center gap-2 mt-3 pt-3 border-t border-white/5">
                      {[
                        { icon: '📸', label: 'Photo', color: '#22c55e' },
                        { icon: '🚀', label: 'Project', color: '#3b82f6' },
                        { icon: '📝', label: 'Article', color: '#f59e0b' },
                        { icon: '🎉', label: 'Event', color: '#ec4899' },
                      ].map((action) => (
                        <motion.button
                          key={action.label}
                          className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg text-xs font-medium text-slate-400 hover:text-white hover:bg-white/5 transition-all cursor-pointer"
                          whileHover={{ scale: 1.03 }}
                          whileTap={{ scale: 0.97 }}
                        >
                          <span>{action.icon}</span>
                          <span className="hidden sm:inline">{action.label}</span>
                        </motion.button>
                      ))}
                    </div>
                  </motion.div>

                  {/* Feed Posts */}
                  {feedPosts.map((post, index) => (
                    <FeedPost key={post.id} post={post} index={index} />
                  ))}

                  {/* Load More */}
                  <motion.div
                    className="text-center py-6"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.8 }}
                  >
                    <button className="px-6 py-2.5 rounded-xl text-sm font-medium text-electric-light border border-electric/20 hover:bg-electric/10 hover:border-electric/40 transition-all cursor-pointer">
                      Load more posts
                    </button>
                  </motion.div>
                </div>

                {/* Right Sidebar — hidden on mobile */}
                <div className="hidden lg:block">
                  <div className="sticky top-20">
                    <RightSidebar />
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

