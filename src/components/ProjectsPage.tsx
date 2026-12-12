/**
 * ProjectsPage - Dedicated Full-Page Projects Showcase for Nitish Kumar
 * - Inherits the exact same design background, typography, and light/dark theme
 * - Displays all authentic projects with filters, search, live demos, and GitHub links
 */

import React, { useState, useMemo, useEffect } from 'react';
import { motion } from 'motion/react';
import {
  ArrowLeft,
  ExternalLink,
  Github,
  Search,
  X,
  Sparkles,
  ArrowUpRight,
  Sun,
  Moon,
  FileText,
  Code2,
  Terminal,
  Cpu,
} from 'lucide-react';
import { getStoredProjects, ProjectItem } from '../lib/projectsData.ts';

interface ProjectsPageProps {
  isDarkMode: boolean;
  onToggleTheme: () => void;
  onBackToHome: () => void;
  onOpenChat: () => void;
  onOpenResume: () => void;
}

export const ProjectsPage: React.FC<ProjectsPageProps> = ({
  isDarkMode,
  onToggleTheme,
  onBackToHome,
  onOpenChat,
  onOpenResume,
}) => {
  const [projects] = useState<ProjectItem[]>(() => getStoredProjects());
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<'all' | 'ml' | 'cli' | 'web'>('all');

  // Scroll to top on mount
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  // Filter projects by category and search query
  const filteredProjects = useMemo(() => {
    return projects.filter((project) => {
      // Category filter
      const categoryUpper = project.category.toUpperCase();
      let matchesCat = true;
      if (activeCategory === 'ml') {
        matchesCat = categoryUpper.includes('MACHINE LEARNING') || categoryUpper.includes('ANALYTICS');
      } else if (activeCategory === 'cli') {
        matchesCat = categoryUpper.includes('CLI') || categoryUpper.includes('ALGORITHM');
      } else if (activeCategory === 'web') {
        matchesCat = categoryUpper.includes('FRONTEND') || categoryUpper.includes('WEB') || categoryUpper.includes('3D');
      }

      if (!matchesCat) return false;

      // Search query filter
      if (!searchQuery.trim()) return true;
      const query = searchQuery.toLowerCase();
      const inTitle = project.title.toLowerCase().includes(query);
      const inDesc = project.description.toLowerCase().includes(query);
      const inTech = project.tech.some((t) => t.toLowerCase().includes(query));
      const inCat = project.category.toLowerCase().includes(query);

      return inTitle || inDesc || inTech || inCat;
    });
  }, [projects, activeCategory, searchQuery]);

  return (
    <div className="min-h-screen bg-[#F6F3EB] text-[#1C1B18] dark:bg-[#0B1320] dark:text-[#F3F4F6] selection:bg-[#1764E8] selection:text-white transition-colors duration-300 font-sans">
      {/* Top Fixed Header with Back to Home & Brand */}
      <header className="sticky top-0 z-40 bg-[#F6F3EB]/90 dark:bg-[#0B1320]/90 backdrop-blur-md border-b border-[#DEDCD4] dark:border-[#22324A] transition-colors duration-300">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-8 lg:px-14 h-20 flex items-center justify-between">
          {/* Back button and Brand */}
          <div className="flex items-center space-x-4 sm:space-x-6">
            <button
              onClick={onBackToHome}
              className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-full border border-[#DEDCD4] dark:border-[#22324A] bg-white dark:bg-[#152136] text-xs font-semibold text-[#1C1B18] dark:text-[#CBD5E1] hover:border-[#1764E8] hover:text-[#1764E8] dark:hover:text-blue-400 dark:hover:border-blue-400 transition-all cursor-pointer group shadow-2xs hover:shadow-xs active:scale-95"
              title="Return to Portfolio Home"
            >
              <ArrowLeft className="w-3.5 h-3.5 transition-transform group-hover:-translate-x-0.5" />
              <span>Back to Home</span>
            </button>

            <button
              onClick={onBackToHome}
              className="group flex items-baseline space-x-1 py-1 transition-all cursor-pointer"
              title="Nitish Kumar Home"
            >
              <span className="font-['Alex_Brush',cursive] text-2xl sm:text-3xl text-[#1C1B18] dark:text-white font-normal tracking-wide group-hover:text-[#1764E8] dark:group-hover:text-blue-400 transition-colors select-none">
                Nitish Kumar
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-[#1764E8] self-center -ml-0.5 group-hover:scale-125 transition-transform" />
            </button>
          </div>

          {/* Right Action Controls: AI Chat, Resume, Theme Toggle */}
          <div className="flex items-center space-x-2.5 sm:space-x-3">
            <button
              onClick={onOpenChat}
              className="hidden sm:inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-full bg-[#EBF2FE] dark:bg-[#192841] text-xs font-semibold text-[#1764E8] dark:text-blue-300 hover:bg-[#d8e6fd] dark:hover:bg-[#223659] transition-colors cursor-pointer"
              title="Ask Nitish AI Assistant"
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-500" />
              <span>Ask AI</span>
            </button>

            <a
              href="/resume/"
              className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-full border border-[#DEDCD4] dark:border-[#22324A] bg-white dark:bg-[#152136] text-xs font-semibold text-[#1C1B18] dark:text-[#CBD5E1] hover:border-[#1764E8] hover:text-[#1764E8] dark:hover:text-blue-400 dark:hover:border-blue-400 shadow-2xs hover:shadow-xs active:scale-95 transition-all cursor-pointer"
              title="View Resume"
            >
              <FileText className="w-3.5 h-3.5 text-[#1764E8] dark:text-blue-400" />
              <span className="hidden sm:inline">Resume</span>
              <span className="text-[10px] text-[#7C7A73] dark:text-[#8E9BB0] font-sans">→</span>
            </a>

            {/* Theme Toggle Button */}
            <button
              aria-label={isDarkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              title={isDarkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              onClick={onToggleTheme}
              className="w-10 h-10 rounded-full border border-[#DEDCD4] dark:border-[#22324A] bg-white dark:bg-[#152136] flex items-center justify-center text-[#1C1B18] dark:text-amber-300 hover:bg-[#EBE7DC] dark:hover:bg-[#1E2C42] hover:scale-105 active:scale-95 transition-all cursor-pointer shadow-xs"
              type="button"
            >
              {isDarkMode ? (
                <Sun className="w-5 h-5 text-amber-300 transition-transform duration-300 rotate-0 hover:rotate-45" />
              ) : (
                <Moon className="w-5 h-5 text-[#1C1B18] transition-transform duration-300 -rotate-12 hover:rotate-0" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Main Dedicated Page Content */}
      <main className="max-w-[1440px] mx-auto px-6 sm:px-8 lg:px-14 py-12 lg:py-16">
        {/* Page Header Hero */}
        <div className="mb-12">
          {/* Eyebrow */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex items-center space-x-3 mb-4"
          >
            <span className="w-6 h-[2px] bg-[#1764E8]"></span>
            <span className="text-xs uppercase font-bold tracking-[0.2em] text-[#1764E8]">
              COMPLETE ARCHIVE · NITISH KUMAR
            </span>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="lg:col-span-8"
            >
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif text-[#141310] dark:text-white tracking-tight leading-[1.15]">
                All Projects &amp;{' '}
                <span className="font-serif-italic font-normal text-[#1764E8]">Applications.</span>
              </h1>
              <p className="mt-4 text-base md:text-lg text-[#58554F] dark:text-[#94A3B8] max-w-2xl leading-relaxed">
                A dedicated catalog of all machine learning models, predictive analytics dashboards,
                CLI systems, and modern web platforms engineered by Nitish Kumar.
              </p>
            </motion.div>

            {/* Quick Metrics & GitHub Link */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col lg:items-end justify-between gap-4"
            >
              <div className="flex items-center space-x-4 text-xs font-mono text-[#7C7A73] dark:text-[#8E9BB0]">
                <div className="px-3 py-1.5 rounded-lg bg-white dark:bg-[#152136] border border-[#DEDCD4] dark:border-[#22324A]">
                  <span className="font-bold text-[#1764E8]">{projects.length}</span> Total Projects
                </div>
                <div className="px-3 py-1.5 rounded-lg bg-white dark:bg-[#152136] border border-[#DEDCD4] dark:border-[#22324A]">
                  <span className="font-bold text-emerald-500">100%</span> Verified &amp; Open Source
                </div>
              </div>

              <a
                href="https://github.com/Nitish-kumar9570?tab=repositories"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center space-x-1.5 text-sm font-semibold text-[#1764E8] hover:text-[#0F4FC0] dark:text-[#4C91FF] dark:hover:text-blue-300 transition-colors group cursor-pointer"
              >
                <Github className="w-4 h-4" />
                <span>View all github projects</span>
                <span className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                  ↗
                </span>
              </a>
            </motion.div>
          </div>
        </div>

        {/* Filter Tabs & Search Bar */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.25 }}
          className="pb-8 mb-10 border-b border-[#DEDCD4] dark:border-[#22324A] flex flex-col md:flex-row md:items-center justify-between gap-4"
        >
          {/* Category Filter Pills */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => setActiveCategory('all')}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                activeCategory === 'all'
                  ? 'bg-[#1764E8] text-white shadow-sm'
                  : 'bg-white dark:bg-[#152136] text-[#58554F] dark:text-[#94A3B8] border border-[#DEDCD4] dark:border-[#22324A] hover:border-[#1764E8]'
              }`}
            >
              All Projects ({projects.length})
            </button>
            <button
              onClick={() => setActiveCategory('ml')}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer flex items-center space-x-1.5 ${
                activeCategory === 'ml'
                  ? 'bg-[#1764E8] text-white shadow-sm'
                  : 'bg-white dark:bg-[#152136] text-[#58554F] dark:text-[#94A3B8] border border-[#DEDCD4] dark:border-[#22324A] hover:border-[#1764E8]'
              }`}
            >
              <Cpu className="w-3 h-3" />
              <span>Machine Learning &amp; AI</span>
            </button>
            <button
              onClick={() => setActiveCategory('cli')}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer flex items-center space-x-1.5 ${
                activeCategory === 'cli'
                  ? 'bg-[#1764E8] text-white shadow-sm'
                  : 'bg-white dark:bg-[#152136] text-[#58554F] dark:text-[#94A3B8] border border-[#DEDCD4] dark:border-[#22324A] hover:border-[#1764E8]'
              }`}
            >
              <Terminal className="w-3 h-3" />
              <span>CLI &amp; Algorithms</span>
            </button>
            <button
              onClick={() => setActiveCategory('web')}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer flex items-center space-x-1.5 ${
                activeCategory === 'web'
                  ? 'bg-[#1764E8] text-white shadow-sm'
                  : 'bg-white dark:bg-[#152136] text-[#58554F] dark:text-[#94A3B8] border border-[#DEDCD4] dark:border-[#22324A] hover:border-[#1764E8]'
              }`}
            >
              <Code2 className="w-3 h-3" />
              <span>Web &amp; 3D Engineering</span>
            </button>
          </div>

          {/* Instant Search Bar */}
          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-[#7C7A73] dark:text-[#8E9BB0] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by tech or keyword..."
              className="w-full pl-9 pr-8 py-2 bg-white dark:bg-[#152136] border border-[#DEDCD4] dark:border-[#22324A] rounded-full text-xs text-[#1C1B18] dark:text-white placeholder-[#9A9890] dark:placeholder-[#64748B] focus:outline-none focus:ring-1 focus:ring-[#1764E8] transition-all"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-0.5 rounded-full hover:bg-neutral-200 dark:hover:bg-neutral-700 text-[#7C7A73] dark:text-[#8E9BB0]"
              >
                <X className="w-3 h-3" />
              </button>
            )}
          </div>
        </motion.div>

        {/* Project Cards Grid */}
        {filteredProjects.length === 0 ? (
          <div className="py-20 text-center space-y-4">
            <div className="w-12 h-12 mx-auto rounded-full bg-white dark:bg-[#152136] border border-[#DEDCD4] dark:border-[#22324A] flex items-center justify-center text-[#7C7A73] dark:text-[#8E9BB0]">
              <Search className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-serif font-medium text-[#141310] dark:text-white">
              No matching projects found
            </h3>
            <p className="text-xs text-[#7C7A73] dark:text-[#8E9BB0] max-w-sm mx-auto">
              No projects match "{searchQuery}". Try searching for Python, Streamlit, Machine Learning, or clear your filters.
            </p>
            <button
              onClick={() => {
                setSearchQuery('');
                setActiveCategory('all');
              }}
              className="px-4 py-2 rounded-full bg-[#1764E8] text-white text-xs font-semibold cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="space-y-16 lg:space-y-20">
            {filteredProjects.map((project, idx) => {
              const isEven = idx % 2 === 0;
              const targetUrl = project.liveUrl && project.liveUrl !== '#' ? project.liveUrl : project.githubUrl;

              return (
                <motion.article
                  key={project.id}
                  id={`project-${project.id}`}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: false, amount: 0.15 }}
                  transition={{ duration: 0.6 }}
                  className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center bg-[#FAF8F3] dark:bg-[#101827] border border-[#DEDCD4] dark:border-[#22324A] rounded-2xl p-6 lg:p-8 shadow-xs hover:border-[#1764E8]/50 transition-colors"
                >
                  {/* Browser Mockup Window Frame */}
                  <div
                    onClick={() => window.open(targetUrl, '_blank', 'noopener,noreferrer')}
                    title={`Click to open ${project.title}`}
                    className={`lg:col-span-7 bg-white dark:bg-[#0B1320] border border-[#DEDCD4] dark:border-[#22324A] rounded-xl overflow-hidden shadow-sm aspect-[16/10] flex flex-col justify-between cursor-pointer hover:border-[#1764E8] transition-all hover:shadow-md group ${
                      !isEven ? 'order-1 lg:order-2' : ''
                    }`}
                  >
                    {/* Window Navigation Bar */}
                    <div className="h-8 bg-[#FAF8F3] dark:bg-[#152136] border-b border-[#EBE8E0] dark:border-[#22324A] px-4 flex items-center justify-between text-xs select-none">
                      <div className="flex items-center space-x-2">
                        <span className="w-2.5 h-2.5 rounded-full bg-red-400 inline-block"></span>
                        <span className="w-2.5 h-2.5 rounded-full bg-amber-400 inline-block"></span>
                        <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 inline-block"></span>
                      </div>
                      <span className="text-[11px] text-[#9A9890] dark:text-[#64748B] font-mono tracking-wide flex items-center space-x-1">
                        <span>{project.title.toLowerCase().replace(/[^a-z0-9]+/g, '')}.app</span>
                        <ArrowUpRight className="w-3 h-3 text-[#1764E8] opacity-0 group-hover:opacity-100 transition-opacity" />
                      </span>
                      <div className="w-4"></div>
                    </div>

                    {/* Screenshot Image or Mockup */}
                    {project.image ? (
                      <div className="relative flex-1 overflow-hidden group/img bg-[#0B1320] flex items-center justify-center">
                        <img
                          src={project.image}
                          alt={project.title}
                          className="w-full h-full object-cover object-top transition-transform duration-500 group-hover/img:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover/img:opacity-100 transition-opacity flex items-end p-4">
                          <div className="flex items-center space-x-2">
                            <span className="text-xs font-semibold text-white bg-[#1764E8] px-3 py-1 rounded shadow-md">
                              Launch Application ↗
                            </span>
                            {project.liveUrl && project.liveUrl !== '#' && (
                              <span className="text-xs font-medium text-emerald-300 bg-emerald-950/80 px-2.5 py-1 rounded border border-emerald-700/50">
                                Live Demo
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                    ) : (
                      <div className="flex-1 p-6 flex flex-col justify-between bg-gradient-to-br from-[#0B1320] to-[#152136] text-white">
                        <div className="space-y-2">
                          <span className="text-xs text-[#1764E8] font-mono uppercase tracking-wider">
                            {project.category}
                          </span>
                          <h4 className="text-xl font-serif text-white">{project.title}</h4>
                          <p className="text-xs text-slate-300 line-clamp-3">{project.description}</p>
                        </div>
                        <div className="pt-4 flex items-center space-x-2">
                          <span className="px-3 py-1 text-xs font-semibold bg-[#1764E8] text-white rounded">
                            Launch Project ↗
                          </span>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Project Details and Metadata */}
                  <div className={`lg:col-span-5 space-y-6 ${!isEven ? 'order-2 lg:order-1' : ''}`}>
                    <div className="space-y-2">
                      <div className="flex items-center space-x-3 text-xs font-mono">
                        <span className="text-2xl font-serif text-[#1764E8] font-bold">
                          {project.number}
                        </span>
                        <span className="text-[#9A9890] dark:text-[#64748B]">/</span>
                        <span className="uppercase tracking-widest text-xs font-semibold text-[#1764E8]">
                          {project.category}
                        </span>
                      </div>
                      <h2 className="text-2xl md:text-3xl font-serif font-medium text-[#141310] dark:text-white leading-tight">
                        {project.title}
                      </h2>
                    </div>

                    <p className="text-sm md:text-base text-[#58554F] dark:text-[#94A3B8] leading-relaxed">
                      {project.description}
                    </p>

                    {/* Tech Stack Badges */}
                    <div className="space-y-2">
                      <span className="text-[11px] uppercase tracking-wider font-semibold text-[#7C7A73] dark:text-[#8E9BB0]">
                        Technologies Used:
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {project.tech.map((tech) => (
                          <span
                            key={tech}
                            className="text-xs font-medium px-2.5 py-1 rounded bg-[#F0EDE6] dark:bg-[#152136] text-[#403E3A] dark:text-[#CBD5E1] border border-[#E0DDCF] dark:border-[#22324A]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Direct Action Links */}
                    <div className="pt-2 flex flex-wrap items-center gap-4 text-sm">
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center space-x-1.5 px-4 py-2 rounded-lg bg-white dark:bg-[#152136] border border-[#DEDCD4] dark:border-[#22324A] text-[#1C1B18] dark:text-white hover:border-[#1764E8] hover:text-[#1764E8] dark:hover:text-blue-400 font-semibold transition-all shadow-2xs hover:shadow-xs"
                      >
                        <Github className="w-4 h-4" />
                        <span>Source Code</span>
                        <span className="text-xs">↗</span>
                      </a>

                      {project.liveUrl && project.liveUrl !== '#' ? (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center space-x-1.5 px-4 py-2 rounded-lg bg-[#1764E8] hover:bg-[#0F4FC0] text-white font-semibold transition-all shadow-sm hover:shadow-md cursor-pointer"
                        >
                          <ExternalLink className="w-4 h-4" />
                          <span>Live Demo</span>
                          <span className="text-xs">↗</span>
                        </a>
                      ) : (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center space-x-1.5 px-4 py-2 rounded-lg bg-[#1764E8] hover:bg-[#0F4FC0] text-white font-semibold transition-all shadow-sm hover:shadow-md cursor-pointer"
                        >
                          <ExternalLink className="w-4 h-4" />
                          <span>View on GitHub</span>
                          <span className="text-xs">↗</span>
                        </a>
                      )}
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        )}

        {/* Bottom Navigation & Contact CTA */}
        <div className="mt-20 pt-12 border-t border-[#DEDCD4] dark:border-[#22324A] flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-xl font-serif font-medium text-[#141310] dark:text-white">
              Interested in collaborating or building something together?
            </h3>
            <p className="text-xs text-[#58554F] dark:text-[#94A3B8] mt-1">
              Nitish is open for research internships, software development, and freelance projects.
            </p>
          </div>

          <div className="flex items-center space-x-3 shrink-0">
            <button
              onClick={onBackToHome}
              className="px-5 py-2.5 rounded-full border border-[#DEDCD4] dark:border-[#22324A] bg-white dark:bg-[#152136] text-xs font-semibold text-[#1C1B18] dark:text-white hover:border-[#1764E8] transition-all cursor-pointer"
            >
              ← Back to Portfolio
            </button>
            <a
              href="mailto:nk765435@gmail.com"
              className="px-5 py-2.5 rounded-full bg-[#1764E8] hover:bg-[#0F4FC0] text-white text-xs font-semibold shadow-md transition-all hover:scale-105 active:scale-95 cursor-pointer"
            >
              Get in Touch →
            </a>
          </div>
        </div>
      </main>

      {/* Dedicated Projects Page Footer */}
      <footer className="border-t border-[#DEDCD4] dark:border-[#22324A] bg-[#FAF8F3] dark:bg-[#101827] py-8 text-center text-xs text-[#7C7A73] dark:text-[#8E9BB0]">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>© {new Date().getFullYear()} Nitish Kumar. All projects authentic &amp; verified.</p>
          <div className="flex items-center space-x-6">
            <a
              href="https://github.com/Nitish-kumar9570"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#1764E8] dark:hover:text-white transition-colors"
            >
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/nitishkumar7654/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#1764E8] dark:hover:text-white transition-colors"
            >
              LinkedIn
            </a>
            <button
              onClick={onBackToHome}
              className="hover:text-[#1764E8] dark:hover:text-white transition-colors cursor-pointer"
            >
              Home
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
};
