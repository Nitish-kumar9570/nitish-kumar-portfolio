/**
 * App - Main Editorial Portfolio Application for Nitish Kumar
 * Integrates:
 * - Real-time scroll progress indicator and scroll-reveal entrance animations
 * - Instant bidirectional theme switching (Warm Cream <-> Deep Navy)
 * - 3D AI Robot Developer Procedural Workstation & Studio
 * - Direct EmailJS Contact Integration with Instant Verification
 * - Gemini AI Assistant with Google Search Grounding and High Thinking Mode
 * - Dynamic Projects & Certificate Carousels with Verified Credentials
 */

import React, { useState, useEffect } from 'react';
import { motion, useScroll, useSpring } from 'motion/react';
import { ArrowUp } from 'lucide-react';
import { Navbar } from './components/Navbar.tsx';
import { HeroSection } from './components/HeroSection.tsx';
import { AboutSection } from './components/AboutSection.tsx';
import { SelectedWorkSection } from './components/SelectedWorkSection.tsx';
import { ToolsRow } from './components/ToolsRow.tsx';
import { CertificationsSection } from './components/CertificationsSection.tsx';
import { ContactSection } from './components/ContactSection.tsx';
import { Footer } from './components/Footer.tsx';
import { ScrollReveal } from './components/ScrollReveal.tsx';

// Interactive Modals
import { ThreeStudioModal } from './components/ThreeStudioModal.tsx';
import { GeminiChatbot } from './components/GeminiChatbot.tsx';
import { ResumeModal } from './components/ResumeModal.tsx';
import { ProjectDetailModal } from './components/ProjectDetailModal.tsx';
import { CertificateModal } from './components/CertificateModal.tsx';
import { ProjectsPage } from './components/ProjectsPage.tsx';

export default function App() {
  // Theme state: defaults to saved preference or system preference
  const [isDarkMode, setIsDarkMode] = useState<boolean>(() => {
    const saved = localStorage.getItem('nk_portfolio_theme');
    if (saved) return saved === 'dark';
    return (
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-color-scheme: dark)').matches
    );
  });

  // Dedicated view routing: 'home' | 'projects'
  const [currentView, setCurrentView] = useState<'home' | 'projects'>(() => {
    if (typeof window !== 'undefined') {
      const path = window.location.pathname;
      const hash = window.location.hash;
      if (path === '/projects' || hash === '#/projects' || hash === '#projects-all') {
        return 'projects';
      }
    }
    return 'home';
  });

  // Handle browser back/forward history navigation
  useEffect(() => {
    const handlePopState = () => {
      const path = window.location.pathname;
      const hash = window.location.hash;
      if (path === '/projects' || hash === '#/projects' || hash === '#projects-all') {
        setCurrentView('projects');
      } else {
        setCurrentView('home');
      }
    };

    window.addEventListener('popstate', handlePopState);
    window.addEventListener('hashchange', handlePopState);
    return () => {
      window.removeEventListener('popstate', handlePopState);
      window.removeEventListener('hashchange', handlePopState);
    };
  }, []);

  const navigateToProjects = () => {
    setCurrentView('projects');
    try {
      window.history.pushState(null, '', '#/projects');
    } catch (e) {}
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateToHome = () => {
    setCurrentView('home');
    try {
      window.history.pushState(null, '', '/');
    } catch (e) {}
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const [showBackToTop, setShowBackToTop] = useState(false);

  // Modal states
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [isStudioOpen, setIsStudioOpen] = useState(false);
  const [isResumeOpen, setIsResumeOpen] = useState(false);

  // Project detail modal state
  const [projectModal, setProjectModal] = useState<{
    isOpen: boolean;
    selectedId: string;
  }>({
    isOpen: false,
    selectedId: 'car-price-prediction',
  });

  // Certificate modal state
  const [certModal, setCertModal] = useState<{
    isOpen: boolean;
    selectedId: string;
  }>({
    isOpen: false,
    selectedId: 'cyber-security',
  });

  // Scroll Progress Bar with Spring Smoothing
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001,
  });

  // Track scroll depth for Back-To-Top button
  useEffect(() => {
    const onScroll = () => {
      setShowBackToTop(window.scrollY > 400);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Sync theme with html & body classes + localStorage
  useEffect(() => {
    const root = document.documentElement;
    const body = document.body;

    if (isDarkMode) {
      root.classList.add('dark');
      body.classList.add('dark');
      localStorage.setItem('nk_portfolio_theme', 'dark');
    } else {
      root.classList.remove('dark');
      body.classList.remove('dark');
      localStorage.setItem('nk_portfolio_theme', 'light');
    }
  }, [isDarkMode]);

  const toggleTheme = () => {
    setIsDarkMode((prev) => !prev);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#F6F3EB] text-[#1C1B18] dark:bg-[#0B1320] dark:text-[#F3F4F6] selection:bg-[#1764E8] selection:text-white transition-colors duration-300 relative">
      {/* Scroll Progress Bar at very top */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-[3px] bg-[#1764E8] origin-left z-50 pointer-events-none"
        style={{ scaleX }}
      />

      {currentView === 'projects' ? (
        <ProjectsPage
          isDarkMode={isDarkMode}
          onToggleTheme={toggleTheme}
          onBackToHome={navigateToHome}
          onOpenChat={() => setIsChatOpen(true)}
          onOpenResume={() => setIsResumeOpen(true)}
        />
      ) : (
        <>
          {/* Top Fixed Header Navigation */}
          <Navbar
            isDarkMode={isDarkMode}
            onToggleTheme={toggleTheme}
            onOpenChat={() => setIsChatOpen(true)}
            onOpenResume={() => setIsResumeOpen(true)}
          />

          {/* Main Portfolio Content with Scroll Animations */}
          <main>
            {/* 1. Hero Section with 3D AI Robot Developer */}
            <ScrollReveal direction="none" delay={0.1}>
              <HeroSection
                isDarkMode={isDarkMode}
                onOpenStudio={() => setIsStudioOpen(true)}
                onOpenChat={() => setIsChatOpen(true)}
                onOpenResume={() => setIsResumeOpen(true)}
              />
            </ScrollReveal>

            {/* 2. About Section with BCA Degree and Academic CV Trigger */}
            <ScrollReveal direction="up" delay={0.15}>
              <AboutSection onOpenResume={() => setIsResumeOpen(true)} />
            </ScrollReveal>

            {/* 3. Selected Work Section: Top 3 Projects + View All Projects CTA */}
            <ScrollReveal direction="up" delay={0.15}>
              <SelectedWorkSection onOpenAllProjects={navigateToProjects} />
            </ScrollReveal>

            {/* 4. Tools I Work With Belt */}
            <ScrollReveal direction="up" delay={0.1}>
              <ToolsRow />
            </ScrollReveal>

            {/* 5. Professional Certifications Carousel Section (Google, Meta, AWS, etc.) */}
            <ScrollReveal direction="up" delay={0.15}>
              <CertificationsSection
                onOpenCert={(id) => setCertModal({ isOpen: true, selectedId: id })}
                onOpenAllCerts={() => setCertModal({ isOpen: true, selectedId: 'cyber-security' })}
              />
            </ScrollReveal>

            {/* 6. Contact Section with Direct EmailJS Integration */}
            <ScrollReveal direction="up" delay={0.15}>
              <ContactSection />
            </ScrollReveal>
          </main>

          {/* Site Footer */}
          <Footer
            onToggleTheme={toggleTheme}
            isDarkMode={isDarkMode}
          />
        </>
      )}

      {/* Floating Back To Top Button on Scroll */}
      {showBackToTop && (
        <motion.button
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.8 }}
          onClick={scrollToTop}
          aria-label="Back to top"
          className="fixed bottom-24 left-6 z-40 w-11 h-11 rounded-full bg-white dark:bg-[#152136] border border-[#DEDCD4] dark:border-[#22324A] text-[#1C1B18] dark:text-white flex items-center justify-center shadow-lg hover:bg-[#EBE7DC] dark:hover:bg-[#1E2C42] hover:scale-105 active:scale-95 transition-all cursor-pointer"
        >
          <ArrowUp className="w-5 h-5 text-[#1764E8]" />
        </motion.button>
      )}

      {/* Full-Screen 3D Procedural Studio Modal */}
      <ThreeStudioModal
        isOpen={isStudioOpen}
        onClose={() => setIsStudioOpen(false)}
        isDarkMode={isDarkMode}
      />

      {/* Multi-Turn AI Dev Assistant with Search Grounding & High Thinking */}
      <GeminiChatbot
        isOpen={isChatOpen}
        onToggle={() => setIsChatOpen((prev) => !prev)}
        isDarkMode={isDarkMode}
      />

      {/* Academic CV & Coursework Modal with PDF Attachment & Viewer */}
      <ResumeModal
        isOpen={isResumeOpen}
        onClose={() => setIsResumeOpen(false)}
      />

      {/* Project Deep-Dive & Live Simulator Modal */}
      <ProjectDetailModal
        isOpen={projectModal.isOpen}
        onClose={() => setProjectModal((prev) => ({ ...prev, isOpen: false }))}
        selectedProjectId={projectModal.selectedId}
        onSelectProject={(id) => setProjectModal({ isOpen: true, selectedId: id })}
      />

      {/* Official Certificate Verification Modal */}
      <CertificateModal
        isOpen={certModal.isOpen}
        onClose={() => setCertModal((prev) => ({ ...prev, isOpen: false }))}
        selectedCertId={certModal.selectedId}
        onSelectCert={(id) => setCertModal({ isOpen: true, selectedId: id })}
      />
    </div>
  );
}
