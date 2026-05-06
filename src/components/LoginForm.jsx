import React, { useState, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

const DOMAIN = '@gbpuat.ac.in';

export default function LoginForm({ role, onBack, onVerified }) {
  const navigate = useNavigate();
  const [step, setStep] = useState(1); // 1=email, 2=otp, 3=upload, 4=verified
  const [email, setEmail] = useState('');
  const [emailError, setEmailError] = useState('');
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [otpError, setOtpError] = useState('');
  const [fileName, setFileName] = useState('');
  const [isDragging, setIsDragging] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef(null);
  const otpRefs = useRef([]);

  const roleLabel = role === 'student' ? 'Student' : 'Alumni';

  // ── Email Step ──
  const handleEmailSubmit = (e) => {
    e.preventDefault();
    if (!email.endsWith(DOMAIN)) {
      setEmailError(`Only ${DOMAIN} emails are allowed`);
      return;
    }
    if (email.replace(DOMAIN, '').length < 2) {
      setEmailError('Please enter a valid email');
      return;
    }
    setEmailError('');
    setStep(2);
  };

  // ── OTP Step ──
  const handleOtpChange = (index, value) => {
    if (!/^\d?$/.test(value)) return;
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);
    setOtpError('');

    if (value && index < 5) {
      otpRefs.current[index + 1]?.focus();
    }
  };

  const handleOtpKeyDown = (index, e) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      otpRefs.current[index - 1]?.focus();
    }
  };

  const handleOtpSubmit = (e) => {
    e.preventDefault();
    const code = otp.join('');
    if (code.length !== 6) {
      setOtpError('Please enter all 6 digits');
      return;
    }
    // Mock OTP validation — accept any 6-digit code
    setOtpError('');
    setStep(3);
  };

  // ── File Upload Step ──
  const simulateUpload = useCallback((file) => {
    setFileName(file.name);
    setIsUploading(true);
    setUploadProgress(0);

    let progress = 0;
    const interval = setInterval(() => {
      progress += Math.random() * 25 + 10;
      if (progress >= 100) {
        progress = 100;
        clearInterval(interval);
        setTimeout(() => {
          setIsUploading(false);
          setStep(4);
          if (onVerified) onVerified();
        }, 400);
      }
      setUploadProgress(Math.min(progress, 100));
    }, 300);
  }, [onVerified]);

  const handleFileDrop = useCallback((e) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer?.files?.[0] || e.target?.files?.[0];
    if (file) {
      simulateUpload(file);
    }
  }, [simulateUpload]);

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  // ── Step Animations ──
  const stepVariants = {
    enter: { opacity: 0, x: 60, scale: 0.98 },
    center: { opacity: 1, x: 0, scale: 1 },
    exit: { opacity: 0, x: -60, scale: 0.98 },
  };

  return (
    <motion.div
      className="w-full max-w-md mx-auto"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <motion.button
          id="btn-back"
          onClick={onBack}
          className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors cursor-pointer"
          whileHover={{ x: -4 }}
          whileTap={{ scale: 0.95 }}
        >
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <path d="M13 4L7 10L13 16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <span className="text-sm font-medium">Back</span>
        </motion.button>

        <div className="flex items-center gap-2">
          <span className="text-xs text-slate-500 font-medium uppercase tracking-wider">{roleLabel}</span>
          <div className={`w-2 h-2 rounded-full ${role === 'student' ? 'bg-blue-500' : 'bg-purple-500'}`} />
        </div>
      </div>

      {/* Progress Indicator */}
      <div className="flex items-center gap-2 mb-8">
        {[1, 2, 3, 4].map((s) => (
          <div key={s} className="flex-1 relative">
            <div className="h-1 rounded-full bg-navy-700 overflow-hidden">
              <motion.div
                className="h-full rounded-full"
                style={{
                  background: s <= step
                    ? 'linear-gradient(90deg, #2563eb, #3b82f6)'
                    : 'transparent',
                }}
                initial={{ width: '0%' }}
                animate={{ width: s <= step ? '100%' : '0%' }}
                transition={{ duration: 0.4, ease: 'easeOut' }}
              />
            </div>
          </div>
        ))}
      </div>

      {/* Step Content */}
      <AnimatePresence mode="wait">
        {/* ── Step 1: Email ── */}
        {step === 1 && (
          <motion.form
            key="email-step"
            variants={stepVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.35, ease: [0.4, 0, 0.2, 1] }}
            onSubmit={handleEmailSubmit}
            className="space-y-6"
          >
            <div>
              <h2 className="text-2xl font-bold text-white mb-2">Enter your email</h2>
              <p className="text-slate-400 text-sm">
                Use your official GBPUAT email to get started
              </p>
            </div>

            <div className="space-y-2">
              <label htmlFor="email" className="text-sm font-medium text-slate-300">
                University Email
              </label>
              <div className="relative">
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setEmailError('');
                  }}
                  placeholder={`your.name${DOMAIN}`}
                  className="input-dark pr-36"
                  autoComplete="email"
                  autoFocus
                />
                <span className="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-electric-light font-medium bg-navy-800 px-2 py-1 rounded-md">
                  {DOMAIN}
                </span>
              </div>
              <AnimatePresence>
                {emailError && (
                  <motion.p
                    initial={{ opacity: 0, y: -5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -5 }}
                    className="text-red-400 text-xs mt-1 flex items-center gap-1"
                  >
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                      <circle cx="7" cy="7" r="6" stroke="currentColor" strokeWidth="1.5" />
                      <path d="M7 4V8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                      <circle cx="7" cy="10" r="0.75" fill="currentColor" />
                    </svg>
                    {emailError}
                  </motion.p>
                )}
              </AnimatePresence>
            </div>

            <button id="btn-send-otp" type="submit" className="btn-electric w-full">
              <span>Send OTP</span>
            </button>
          </motion.form>
        )}

        {/* ── Step 2: OTP ── */}
        {step === 2 && (
          <motion.form
            key="otp-step"
            variants={stepVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.35, ease: [0.4, 0, 0.2, 1] }}
            onSubmit={handleOtpSubmit}
            className="space-y-6"
          >
            <div>
              <h2 className="text-2xl font-bold text-white mb-2">Verify OTP</h2>
              <p className="text-slate-400 text-sm">
                We've sent a 6-digit code to <span className="text-electric-light font-medium">{email}</span>
              </p>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-300">Enter Code</label>
              <div className="flex gap-3 justify-center">
                {otp.map((digit, i) => (
                  <motion.input
                    key={i}
                    ref={(el) => (otpRefs.current[i] = el)}
                    id={`otp-${i}`}
                    type="text"
                    inputMode="numeric"
                    maxLength={1}
                    value={digit}
                    onChange={(e) => handleOtpChange(i, e.target.value)}
                    onKeyDown={(e) => handleOtpKeyDown(i, e)}
                    className="input-dark w-12 h-14 text-center text-xl font-bold tracking-wide"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.05 + 0.1 }}
                    autoFocus={i === 0}
                  />
                ))}
              </div>
              <AnimatePresence>
                {otpError && (
                  <motion.p
                    initial={{ opacity: 0, y: -5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -5 }}
                    className="text-red-400 text-xs text-center mt-2"
                  >
                    {otpError}
                  </motion.p>
                )}
              </AnimatePresence>
            </div>

            <button id="btn-verify-otp" type="submit" className="btn-electric w-full">
              <span>Verify Code</span>
            </button>

            <p className="text-center text-sm text-slate-500">
              Didn't receive it?{' '}
              <button
                type="button"
                className="text-electric-light hover:text-white transition-colors font-medium cursor-pointer"
                onClick={() => {/* mock resend */}}
              >
                Resend OTP
              </button>
            </p>
          </motion.form>
        )}

        {/* ── Step 3: Upload ── */}
        {step === 3 && (
          <motion.div
            key="upload-step"
            variants={stepVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.35, ease: [0.4, 0, 0.2, 1] }}
            className="space-y-6"
          >
            <div>
              <h2 className="text-2xl font-bold text-white mb-2">Upload University ID</h2>
              <p className="text-slate-400 text-sm">
                Upload your {roleLabel.toLowerCase()} ID card for verification
              </p>
            </div>

            <div
              className={`drop-zone p-10 text-center cursor-pointer ${isDragging ? 'active' : ''}`}
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleFileDrop}
              onClick={() => fileInputRef.current?.click()}
            >
              <input
                ref={fileInputRef}
                id="file-upload"
                type="file"
                accept="image/*,.pdf"
                onChange={handleFileDrop}
                className="hidden"
              />

              {isUploading ? (
                <div className="space-y-4">
                  <motion.div
                    className="w-16 h-16 mx-auto rounded-xl bg-electric/20 flex items-center justify-center"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                  >
                    <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
                      <path d="M14 4V10" stroke="#3b82f6" strokeWidth="2" strokeLinecap="round" />
                      <path d="M14 18V24" stroke="#3b82f640" strokeWidth="2" strokeLinecap="round" />
                      <path d="M4 14H10" stroke="#3b82f680" strokeWidth="2" strokeLinecap="round" />
                      <path d="M18 14H24" stroke="#3b82f6c0" strokeWidth="2" strokeLinecap="round" />
                    </svg>
                  </motion.div>
                  <p className="text-sm text-slate-300 font-medium">{fileName}</p>
                  <div className="w-full bg-navy-800 rounded-full h-2 overflow-hidden">
                    <motion.div
                      className="h-full rounded-full bg-gradient-to-r from-electric to-electric-light"
                      style={{ width: `${uploadProgress}%` }}
                      transition={{ duration: 0.2 }}
                    />
                  </div>
                  <p className="text-xs text-slate-500">{Math.round(uploadProgress)}% uploaded</p>
                </div>
              ) : (
                <div className="space-y-4">
                  <motion.div
                    className="w-16 h-16 mx-auto rounded-xl bg-navy-800 flex items-center justify-center border border-navy-600"
                    animate={isDragging ? { scale: 1.1, borderColor: '#2563eb' } : {}}
                  >
                    <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
                      <path d="M14 18V6" stroke="#60a5fa" strokeWidth="2" strokeLinecap="round" />
                      <path d="M9 10L14 5L19 10" stroke="#60a5fa" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      <path d="M4 18V22C4 23.1 4.9 24 6 24H22C23.1 24 24 23.1 24 22V18" stroke="#64748b" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </motion.div>
                  <div>
                    <p className="text-slate-300 font-medium">
                      {isDragging ? 'Drop your file here' : 'Drag & drop your ID card'}
                    </p>
                    <p className="text-xs text-slate-500 mt-1">or click to browse • PNG, JPG, PDF up to 5MB</p>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        )}

        {/* ── Step 4: Verified ── */}
        {step === 4 && (
          <motion.div
            key="verified-step"
            variants={stepVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.35, ease: [0.4, 0, 0.2, 1] }}
            className="text-center space-y-6 py-8"
          >
            {/* Verified Badge */}
            <div className="relative inline-block">
              {/* Glow rings */}
              <motion.div
                className="absolute inset-0 rounded-full"
                style={{ background: 'radial-gradient(circle, rgba(34,197,94,0.2) 0%, transparent 70%)' }}
                animate={{
                  scale: [1, 1.8, 1],
                  opacity: [0.5, 0, 0.5],
                }}
                transition={{ duration: 2, repeat: Infinity }}
              />
              <motion.div
                className="absolute inset-0 rounded-full"
                style={{ background: 'radial-gradient(circle, rgba(34,197,94,0.15) 0%, transparent 70%)' }}
                animate={{
                  scale: [1, 2.2, 1],
                  opacity: [0.3, 0, 0.3],
                }}
                transition={{ duration: 2, repeat: Infinity, delay: 0.3 }}
              />

              <motion.div
                className="relative w-24 h-24 mx-auto rounded-full flex items-center justify-center"
                style={{
                  background: 'linear-gradient(135deg, #22c55e 0%, #16a34a 100%)',
                  boxShadow: '0 0 60px rgba(34, 197, 94, 0.4)',
                }}
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ type: 'spring', stiffness: 200, damping: 15, delay: 0.2 }}
              >
                <motion.svg
                  width="40"
                  height="40"
                  viewBox="0 0 40 40"
                  fill="none"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                >
                  <motion.path
                    d="M10 20L17 27L30 13"
                    stroke="white"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    fill="none"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ delay: 0.5, duration: 0.5, ease: 'easeOut' }}
                  />
                </motion.svg>
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
              className="space-y-2"
            >
              <h2 className="text-3xl font-bold text-white">Verified!</h2>
              <p className="text-slate-400">
                Welcome to <span className="text-electric-light font-semibold">Pantnagar Connect X</span>
              </p>
              <motion.div
                className="inline-flex items-center gap-2 bg-green-500/10 border border-green-500/30 text-green-400 px-4 py-2 rounded-full text-sm font-medium mt-3"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1 }}
              >
                <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                Verified {roleLabel} • {email}
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.2 }}
            >
              <button
                id="btn-continue"
                className="btn-electric w-full mt-4"
                style={{
                  background: 'linear-gradient(135deg, #22c55e 0%, #16a34a 100%)',
                }}
                onClick={() => navigate('/onboarding')}
              >
                <span>Set Up Your Profile →</span>
              </button>
            </motion.div>

            {/* Confetti-like particles */}
            {[...Array(12)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-2 h-2 rounded-full"
                style={{
                  background: ['#22c55e', '#3b82f6', '#a855f7', '#f59e0b'][i % 4],
                  left: `${20 + Math.random() * 60}%`,
                  top: `${20 + Math.random() * 40}%`,
                }}
                initial={{ opacity: 0, scale: 0 }}
                animate={{
                  opacity: [0, 1, 0],
                  scale: [0, 1.5, 0],
                  y: [0, -60 - Math.random() * 80],
                  x: [(Math.random() - 0.5) * 100],
                }}
                transition={{
                  duration: 1.2,
                  delay: 0.3 + i * 0.08,
                  ease: 'easeOut',
                }}
              />
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
