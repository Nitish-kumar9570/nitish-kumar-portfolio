/**
 * SelectedWorkSection - Showcase for authentic projects of Nitish Kumar
 * - Public visitors can view verified projects and visit their direct GitHub / Live URLs
 * - All scroll animations trigger repeatedly on every page scroll (viewport: once: false)
 */

import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Github, ExternalLink, ArrowUpRight } from 'lucide-react';
import type { ProjectItem } from '../lib/projectsData.ts';
import { getStoredProjects } from '../lib/projectsData.ts';

interface SelectedWorkSectionProps {
  onOpenAllProjects?: () => void;
}

export const SelectedWorkSection: React.FC<SelectedWorkSectionProps> = ({
  onOpenAllProjects,
}) => {
  const [projects, setProjects] = useState<ProjectItem[]>([]);

  useEffect(() => {
    setProjects(getStoredProjects());
  }, []);

  // Show only first 3 projects (4th project is hidden from the main page)
  const visibleProjects = projects.slice(0, 3);

  return (
    <section
      className="max-w-[1440px] mx-auto px-8 lg:px-14 py-20 border-t border-[#DEDCD4] dark:border-[#22324A] transition-colors duration-300 font-sans"
      id="selected-work"
    >
      {/* Editorial Section Header */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pb-12">
        {/* Left: Eyebrow + Large Serif Headline */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-5 space-y-3"
        >
          <div className="flex items-center space-x-3">
            <span className="w-6 h-[2px] bg-[#1764E8]"></span>
            <h2 className="text-xs uppercase font-bold tracking-[0.2em] text-[#1764E8]">
              SELECTED WORK
            </h2>
          </div>
          <h3 className="text-4xl md:text-5xl lg:text-[54px] font-serif text-[#141310] dark:text-white tracking-tight leading-[1.1]">
            Selected{' '}
            <span className="font-serif-italic font-normal text-[#1764E8] dark:text-[#4C91FF]">
              projects.
            </span>
          </h3>
        </motion.div>

        {/* Middle: Description */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="lg:col-span-4 lg:pb-1"
        >
          <p className="text-[15px] text-[#58554F] dark:text-[#94A3B8] leading-relaxed max-w-md">
            A curated collection of web applications, platforms, and developer tooling.
            Crafted with precision, high performance, and disciplined UX engineering.
          </p>
        </motion.div>

        {/* Right: Direct GitHub Link */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="lg:col-span-3 flex flex-wrap lg:justify-end items-center gap-3 lg:pb-1"
        >
          <a
            href="https://github.com/Nitish-kumar9570?tab=repositories"
            target="_blank"
            rel="noopener noreferrer"
            title="View all github projects on GitHub profile"
            className="inline-flex items-center text-[15px] font-semibold text-[#1764E8] hover:text-[#0F4FC0] dark:text-[#4C91FF] dark:hover:text-blue-300 transition-colors group cursor-pointer"
          >
            <span>View all github projects</span>
            <span className="ml-1.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
              ↗
            </span>
          </a>
        </motion.div>
      </div>

      {/* Alternating Projects Showcase (First 3 projects) */}
      <div className="space-y-16 lg:space-y-24 pt-6">
        {visibleProjects.map((project, idx) => {
          const isEven = idx % 2 === 0;
          const targetUrl = project.liveUrl && project.liveUrl !== '#' ? project.liveUrl : project.githubUrl;

          return (
            <motion.article
              key={project.id}
              id={`project-${project.id}`}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.15 }}
              transition={{ duration: 0.7 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center"
            >
              {/* Mockup Frame Container */}
              <div
                onClick={() => window.open(targetUrl, '_blank', 'noopener,noreferrer')}
                title={`Click to open ${project.title}`}
                className={`lg:col-span-7 bg-white dark:bg-[#101827] border border-[#DEDCD4] dark:border-[#22324A] rounded-xl overflow-hidden shadow-sm aspect-[16/10] flex flex-col justify-between cursor-pointer hover:border-[#1764E8] transition-all hover:shadow-md group ${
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
                    <span>{project.title.toLowerCase().replace(/\s+/g, '')}.app</span>
                    <ArrowUpRight className="w-3 h-3 text-[#1764E8] opacity-0 group-hover:opacity-100 transition-opacity" />
                  </span>
                  <div className="w-4"></div>
                </div>

                {/* Main App UI Container: Real Screenshot Image or Stylized Mockup */}
                {project.image ? (
                  <div className="relative flex-1 overflow-hidden group/img bg-[#0B1320] flex items-center justify-center">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover/img:scale-105"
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
                ) : project.mockupType === 'portfolio' ? (
                  /* Dark Portfolio Hero Mockup */
                  <div className="flex-1 p-6 flex flex-col justify-between relative overflow-hidden bg-gradient-to-br from-[#0B1320] to-[#101827] text-white">
                    <div className="relative z-10 space-y-3 max-w-sm">
                      <h4 className="text-lg md:text-xl font-serif font-medium leading-snug text-white">
                        Hi, I'm Nitish Kumar
                        <br />
                        <span className="text-[#1764E8] font-sans font-semibold text-base">
                          Data Science &amp; Cybersecurity
                        </span>
                      </h4>
                      <p className="text-[11px] text-[#94A3B8] leading-relaxed max-w-xs">
                        {project.description}
                      </p>
                    </div>

                    <div className="relative z-10 flex items-center space-x-2 pt-4">
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="px-3 py-1.5 text-[10px] font-semibold bg-[#1764E8] text-white rounded cursor-pointer hover:bg-[#0F4FC0] transition-colors"
                      >
                        View Project
                      </a>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          window.scrollTo({ top: 0, behavior: 'smooth' });
                        }}
                        className="px-3 py-1.5 text-[10px] font-medium bg-[#1A263C] text-slate-300 rounded border border-[#2B3A52] cursor-pointer hover:bg-[#253552] transition-colors"
                      >
                        Explore Live
                      </button>
                    </div>
                  </div>
                ) : (
                  /* Generic Workspace Mockup */
                  <div className="flex-1 flex overflow-hidden bg-[#FAFAF8] dark:bg-[#0E1726]">
                    <div className="w-32 border-r border-[#EBE8E0] dark:border-[#1E2C42] bg-white dark:bg-[#101827] p-3.5 flex flex-col justify-between select-none">
                      <div className="space-y-4">
                        <div className="flex items-center space-x-2">
                          <div className="w-5 h-5 rounded bg-[#1764E8] flex items-center justify-center text-[11px] text-white font-bold">
                            {project.title[0]}
                          </div>
                          <span className="text-xs font-bold text-[#141310] dark:text-white truncate">
                            {project.title}
                          </span>
                        </div>
                        <div className="space-y-1.5 text-[11px] font-medium text-[#7C7A73] dark:text-[#8E9BB0]">
                          <div className="px-2 py-1.5 bg-[#EBF2FE] dark:bg-[#192841] text-[#1764E8] dark:text-blue-300 rounded font-semibold">
                            Overview
                          </div>
                          <div className="px-2 py-1">Dashboard</div>
                          <div className="px-2 py-1">Analytics</div>
                        </div>
                      </div>
                    </div>

                    <div className="flex-1 p-5 flex flex-col justify-between overflow-hidden bg-[#FAFAF8] dark:bg-[#0E1726]">
                      <div>
                        <div className="flex items-center justify-between pb-3 border-b border-[#EBE8E0] dark:border-[#1E2C42]">
                          <span className="text-xs font-medium text-[#7C7A73] dark:text-[#8E9BB0]">
                            Active Project Workspace
                          </span>
                          <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                        </div>
                        <div className="mt-5 max-w-sm">
                          <h4 className="text-base font-bold text-[#141310] dark:text-white leading-tight">
                            {project.title}
                          </h4>
                          <p className="text-xs text-[#7C7A73] dark:text-[#8E9BB0] mt-1 line-clamp-2">
                            {project.description}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Text Content & Actions */}
              <div
                className={`lg:col-span-5 space-y-6 ${
                  !isEven ? 'order-2 lg:order-1' : ''
                }`}
              >
                <div className="space-y-3">
                  <div className="flex items-center space-x-2">
                    <span className="text-xs uppercase font-semibold text-[#1764E8] dark:text-[#4C91FF] tracking-[0.18em] block">
                      {project.number} / {project.category}
                    </span>
                    {project.isCustom && (
                      <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300 font-bold">
                        New
                      </span>
                    )}
                  </div>
                  <h3 className="text-3xl md:text-4xl font-serif font-medium text-[#141310] dark:text-white tracking-tight">
                    {project.title}
                  </h3>
                  <p className="text-base text-[#58554F] dark:text-[#94A3B8] leading-relaxed pt-1">
                    {project.description}
                  </p>
                </div>

                {/* Tech Badges */}
                <div className="flex flex-wrap gap-2.5 pt-1">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="px-3.5 py-1 text-xs font-medium rounded-full bg-[#EAE7DC] dark:bg-[#152136] text-[#44423E] dark:text-[#CBD5E1] border border-transparent dark:border-[#22324A]"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                {/* Action Links */}
                <div className="pt-4 flex items-center justify-between text-sm">
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-[#1764E8] dark:text-[#4C91FF] hover:underline flex items-center cursor-pointer group"
                    title={`Directly opens ${project.title} on GitHub`}
                  >
                    <span>View project</span>
                    <span className="ml-1.5 text-xs transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                      ↗
                    </span>
                  </a>
                  <div className="flex items-center space-x-6 text-[#58554F] dark:text-[#94A3B8]">
                    <a
                      className="hover:text-[#1764E8] dark:hover:text-white transition-colors flex items-center font-medium"
                      href={project.githubUrl}
                      rel="noopener noreferrer"
                      target="_blank"
                    >
                      <Github className="w-4 h-4 mr-1.5" />
                      <span>GitHub</span>
                      <span className="ml-0.5 text-xs">↗</span>
                    </a>
                    {project.liveUrl && project.liveUrl !== '#' ? (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-[#1764E8] dark:hover:text-white transition-colors flex items-center font-medium cursor-pointer"
                      >
                        <ExternalLink className="w-4 h-4 mr-1.5" />
                        <span>Live Demo</span>
                        <span className="ml-0.5 text-xs">↗</span>
                      </a>
                    ) : (
                      <button
                        onClick={() => {
                          window.scrollTo({ top: 0, behavior: 'smooth' });
                        }}
                        className="hover:text-[#1764E8] dark:hover:text-white transition-colors flex items-center font-medium cursor-pointer"
                      >
                        <ExternalLink className="w-4 h-4 mr-1.5" />
                        <span>Live Demo</span>
                        <span className="ml-0.5 text-xs">↗</span>
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </motion.article>
          );
        })}
      </div>

      {/* View All Projects Button below 3rd project (exact same design as View all github projects) */}
      <div className="pt-14 pb-2 flex flex-col items-center justify-center text-center">
        <motion.button
          onClick={onOpenAllProjects}
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          title="View all projects in dedicated page"
          className="inline-flex items-center text-[15px] font-semibold text-[#1764E8] hover:text-[#0F4FC0] dark:text-[#4C91FF] dark:hover:text-blue-300 transition-colors group cursor-pointer"
        >
          <span>View all projects</span>
          <span className="ml-1.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
            ↗
          </span>
        </motion.button>
        <p className="text-xs text-[#7C7A73] dark:text-[#8E9BB0] mt-2.5">
          Browse the complete dedicated projects archive
        </p>
      </div>
    </section>
  );
};
