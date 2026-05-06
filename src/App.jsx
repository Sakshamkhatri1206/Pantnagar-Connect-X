import React from 'react';
import { Routes, Route, useLocation, Navigate } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import AuthPage from './pages/AuthPage';
import DashboardPage from './pages/DashboardPage';
import FindTeammatesPage from './pages/FindTeammatesPage';
import AlumniRoadmapPage from './pages/AlumniRoadmapPage';
import ProfilePage from './pages/ProfilePage';
import MessagesPage from './pages/MessagesPage';
import OnboardingPage from './pages/OnboardingPage';

export default function App() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<AuthPage />} />
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/find-teammates" element={<FindTeammatesPage />} />
        <Route path="/network" element={<FindTeammatesPage />} />
        <Route path="/alumni-roadmap" element={<AlumniRoadmapPage />} />
        <Route path="/projects" element={<AlumniRoadmapPage />} />
        <Route path="/profile" element={<ProfilePage />} />
        <Route path="/messages" element={<MessagesPage />} />
        <Route path="/onboarding" element={<OnboardingPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </AnimatePresence>
  );
}
