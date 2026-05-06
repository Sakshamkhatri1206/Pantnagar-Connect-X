import React from 'react';
import { motion } from 'framer-motion';

/* Reusable shimmer block */
function Shimmer({ className, style }) {
  return (
    <motion.div
      className={`rounded-lg relative overflow-hidden ${className}`}
      style={{ background: 'rgba(255,255,255,0.04)', ...style }}
    >
      <motion.div
        className="absolute inset-0"
        style={{
          background: 'linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.05) 50%, transparent 100%)',
        }}
        animate={{ x: ['-100%', '200%'] }}
        transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
      />
    </motion.div>
  );
}

/* Feed Post Skeleton */
export function FeedPostSkeleton({ index = 0 }) {
  return (
    <motion.div
      className="glass-card p-5"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.08, duration: 0.4 }}
    >
      {/* Header */}
      <div className="flex items-center gap-3 mb-4">
        <Shimmer className="w-11 h-11 rounded-2xl" />
        <div className="flex-1 space-y-2">
          <Shimmer className="h-3.5 w-32" />
          <Shimmer className="h-2.5 w-20" />
        </div>
        <Shimmer className="h-6 w-20 rounded-full" />
      </div>

      {/* Content */}
      <div className="space-y-2.5 mb-4">
        <Shimmer className="h-3 w-full" />
        <Shimmer className="h-3 w-[90%]" />
        <Shimmer className="h-3 w-[75%]" />
      </div>

      {/* Tags */}
      <div className="flex gap-2 mb-4">
        <Shimmer className="h-6 w-16 rounded-md" />
        <Shimmer className="h-6 w-20 rounded-md" />
        <Shimmer className="h-6 w-14 rounded-md" />
        <Shimmer className="h-6 w-18 rounded-md" />
      </div>

      {/* Actions */}
      <div className="flex gap-4 pt-3 border-t border-white/5">
        <Shimmer className="h-8 w-20 rounded-lg" />
        <Shimmer className="h-8 w-24 rounded-lg" />
        <Shimmer className="h-8 w-16 rounded-lg" />
      </div>
    </motion.div>
  );
}

/* Profile Card Skeleton */
export function ProfileCardSkeleton() {
  return (
    <motion.div
      className="glass-card overflow-hidden"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      <Shimmer className="h-28 w-full rounded-none" />
      <div className="p-5 -mt-10">
        <Shimmer className="w-16 h-16 rounded-2xl mb-3" />
        <Shimmer className="h-4 w-28 mb-2" />
        <Shimmer className="h-3 w-40 mb-1" />
        <Shimmer className="h-2.5 w-32 mb-4" />
        <div className="flex gap-2 mb-4">
          <Shimmer className="h-5 w-14 rounded-md" />
          <Shimmer className="h-5 w-16 rounded-md" />
          <Shimmer className="h-5 w-12 rounded-md" />
        </div>
        <div className="flex justify-between pt-3 border-t border-white/5">
          <Shimmer className="h-8 w-16" />
          <Shimmer className="h-8 w-16" />
          <Shimmer className="h-8 w-16" />
        </div>
      </div>
    </motion.div>
  );
}

/* Sidebar Item Skeleton */
export function SidebarItemSkeleton({ count = 3 }) {
  return (
    <motion.div className="glass-card p-4" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <Shimmer className="h-4 w-36 mb-4" />
      {[...Array(count)].map((_, i) => (
        <div key={i} className="flex items-center gap-3 mb-3">
          <Shimmer className="w-9 h-9 rounded-xl" />
          <div className="flex-1 space-y-1.5">
            <Shimmer className="h-3 w-24" />
            <Shimmer className="h-2 w-16" />
          </div>
          <Shimmer className="h-7 w-16 rounded-lg" />
        </div>
      ))}
    </motion.div>
  );
}

/* Full Dashboard Skeleton */
export function DashboardSkeleton() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-20 pb-8">
      <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr_300px] gap-6">
        {/* Left */}
        <div className="hidden lg:block">
          <ProfileCardSkeleton />
        </div>
        {/* Center */}
        <div className="space-y-4">
          {[0, 1, 2].map(i => (
            <FeedPostSkeleton key={i} index={i} />
          ))}
        </div>
        {/* Right */}
        <div className="hidden lg:block space-y-4">
          <SidebarItemSkeleton count={4} />
          <SidebarItemSkeleton count={3} />
        </div>
      </div>
    </div>
  );
}

export default Shimmer;
