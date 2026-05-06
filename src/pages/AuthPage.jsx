import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import AnimatedLogo from '../components/AnimatedLogo';
import RoleSelector from '../components/RoleSelector';
import LoginForm from '../components/LoginForm';
import ParticleBackground from '../components/ParticleBackground';

export default function AuthPage() {
  const [phase, setPhase] = useState('splash'); // 'splash' | 'select' | 'login'
  const [selectedRole, setSelectedRole] = useState(null);

  // Auto-advance from splash → select after 2.5s
  React.useEffect(() => {
    const timer = setTimeout(() => {
      setPhase('select');
    }, 2500);
    return () => clearTimeout(timer);
  }, []);

  const handleRoleSelect = (role) => {
    setSelectedRole(role);
    setPhase('login');
  };

  const handleBack = () => {
    setPhase('select');
    setSelectedRole(null);
  };

  const pageVariants = {
    initial: { opacity: 0, y: 30, scale: 0.97 },
    animate: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration: 0.6, ease: [0.4, 0, 0.2, 1] },
    },
    exit: {
      opacity: 0,
      y: -20,
      scale: 0.97,
      transition: { duration: 0.3 },
    },
  };

  return (
    <motion.div
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <ParticleBackground />

      {/* Main Content */}
      <div className="relative z-10 w-full max-w-xl mx-auto px-6 py-12">
        <AnimatePresence mode="wait">
          {/* ── Splash Phase ── */}
          {phase === 'splash' && (
            <motion.div
              key="splash"
              className="flex flex-col items-center justify-center min-h-[60vh]"
              variants={pageVariants}
              initial="initial"
              animate="animate"
              exit="exit"
            >
              <AnimatedLogo size="lg" />

              {/* Loading indicator */}
              <motion.div
                className="mt-12 flex items-center gap-2"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.2 }}
              >
                <div className="flex gap-1">
                  {[0, 1, 2].map((i) => (
                    <motion.div
                      key={i}
                      className="w-2 h-2 rounded-full bg-electric"
                      animate={{
                        scale: [1, 1.5, 1],
                        opacity: [0.3, 1, 0.3],
                      }}
                      transition={{
                        duration: 1,
                        repeat: Infinity,
                        delay: i * 0.2,
                      }}
                    />
                  ))}
                </div>
              </motion.div>
            </motion.div>
          )}

          {/* ── Select Phase ── */}
          {phase === 'select' && (
            <motion.div
              key="select"
              className="space-y-10"
              variants={pageVariants}
              initial="initial"
              animate="animate"
              exit="exit"
            >
              <AnimatedLogo size="md" />
              <RoleSelector onSelect={handleRoleSelect} />

              {/* Footer */}
              <motion.p
                className="text-center text-xs text-slate-600 mt-8"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8 }}
              >
                Exclusively for G.B. Pant University of Agriculture & Technology
              </motion.p>
            </motion.div>
          )}

          {/* ── Login Phase ── */}
          {phase === 'login' && (
            <motion.div
              key="login"
              className="glass-card p-8 sm:p-10"
              variants={pageVariants}
              initial="initial"
              animate="animate"
              exit="exit"
            >
              <LoginForm
                role={selectedRole}
                onBack={handleBack}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Bottom gradient fade */}
      <div
        className="fixed bottom-0 left-0 right-0 h-32 pointer-events-none z-5"
        style={{
          background: 'linear-gradient(to top, #0a1628 0%, transparent 100%)',
        }}
      />
    </motion.div>
  );
}
