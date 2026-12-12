/**
 * CertificationsSection - Complete Interactive Scroll System for Credentials
 * Features:
 * 1. Smooth Horizontal Scroll Track (Never overflows or pushes page down)
 * 2. Dedicated Left & Right Scroll Buttons with disabled boundaries detection
 * 3. Mouse Drag-to-Scroll & Touch Swipe support with smooth physics
 * 4. Interactive Live Scroll Progress Bar with percentage indicator
 * 5. View Mode Toggle: "Horizontal Scroll" (default) & "Expanded Grid"
 * 6. Domain Category Filters (All, Web, Data, Cloud, AI) with dynamic counts
 * 7. "+ Add Certificate" modal support with instant scroll-to-start
 * 8. Recurring Scroll Entrance Animations (viewport: once: false)
 */

import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import {
  Calendar,
  Eye,
  ChevronLeft,
  ChevronRight,
  Grid,
  Award,
  MoveHorizontal,
} from 'lucide-react';
import type { CertificateItem } from '../lib/certificatesData.ts';
import { getStoredCertificates } from '../lib/certificatesData.ts';

interface CertificationsSectionProps {
  onOpenCert: (certId: string) => void;
  onOpenAllCerts: () => void;
}

export const CertificationsSection: React.FC<CertificationsSectionProps> = ({
  onOpenCert,
  onOpenAllCerts,
}) => {
  const [certificates, setCertificates] = useState<CertificateItem[]>([]);
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [viewMode, setViewMode] = useState<'scroll' | 'grid'>('scroll');

  // Scroll Track state & refs
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const [scrollProgress, setScrollProgress] = useState(0);

  // Drag-to-scroll interaction states
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeftPos, setScrollLeftPos] = useState(0);
  const [hasDragged, setHasDragged] = useState(false);

  useEffect(() => {
    setCertificates(getStoredCertificates());
  }, []);

  // Filter certificates by active category
  const filteredCerts = certificates.filter((c) => {
    if (activeCategory === 'all') return true;
    return c.category === activeCategory;
  });

  // Calculate scroll boundaries & progress
  const updateScrollState = () => {
    const el = scrollContainerRef.current;
    if (!el) return;
    const { scrollLeft, scrollWidth, clientWidth } = el;
    setCanScrollLeft(scrollLeft > 15);
    setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 15);
    const maxScroll = scrollWidth - clientWidth;
    if (maxScroll > 0) {
      setScrollProgress(Math.min(100, Math.max(0, (scrollLeft / maxScroll) * 100)));
    } else {
      setScrollProgress(100);
      setCanScrollLeft(false);
      setCanScrollRight(false);
    }
  };

  useEffect(() => {
    const el = scrollContainerRef.current;
    if (!el) return;

    // Reset scroll to 0 when category changes
    el.scrollTo({ left: 0, behavior: 'smooth' });
    updateScrollState();

    const handleResize = () => updateScrollState();
    el.addEventListener('scroll', updateScrollState, { passive: true });
    window.addEventListener('resize', handleResize);

    return () => {
      el.removeEventListener('scroll', updateScrollState);
      window.removeEventListener('resize', handleResize);
    };
  }, [activeCategory, viewMode, filteredCerts.length]);

  // Smooth scroll handler
  const handleScroll = (direction: 'left' | 'right') => {
    const el = scrollContainerRef.current;
    if (!el) return;
    const cardWidth = el.clientWidth > 768 ? 390 : 320;
    const scrollAmount = direction === 'left' ? -cardWidth : cardWidth;
    el.scrollBy({ left: scrollAmount, behavior: 'smooth' });
  };

  // Mouse Drag to Scroll handlers
  const handleMouseDown = (e: React.MouseEvent) => {
    const el = scrollContainerRef.current;
    if (!el || viewMode !== 'scroll') return;
    setIsDragging(true);
    setHasDragged(false);
    setStartX(e.pageX - el.offsetLeft);
    setScrollLeftPos(el.scrollLeft);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging || !scrollContainerRef.current || viewMode !== 'scroll') return;
    const el = scrollContainerRef.current;
    const x = e.pageX - el.offsetLeft;
    const distance = Math.abs(x - startX);
    if (distance > 5) {
      setHasDragged(true);
    }
    const walk = (x - startX) * 1.3;
    el.scrollLeft = scrollLeftPos - walk;
  };

  const handleMouseUpOrLeave = () => {
    setIsDragging(false);
  };

  // Render organization logo
  const renderIssuerLogo = (cert: CertificateItem) => {
    if (cert.logoType === 'google') {
      return (
        <svg className="w-full h-full" viewBox="0 0 24 24">
          <path d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.8-2.4 3.65v3h3.88c2.27-2.09 3.665-5.17 3.665-9.09z" fill="#4285F4" />
          <path d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.1-6.72-4.93H1.25v3.1C3.28 21.44 7.35 24 12 24z" fill="#34A853" />
          <path d="M5.28 14.32c-.25-.72-.38-1.49-.38-2.32s.13-1.6.38-2.32V6.58H1.25C.45 8.18 0 10.03 0 12c0 1.97.45 3.82 1.25 5.42l4.03-3.1z" fill="#FBBC05" />
          <path d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.35 0 3.28 2.56 1.25 6.58l4.03 3.1c.95-2.83 3.6-4.93 6.72-4.93z" fill="#EA4335" />
        </svg>
      );
    }
    if (cert.logoType === 'meta') {
      return (
        <svg className="w-full h-full text-[#0668E1]" fill="currentColor" viewBox="0 0 24 24">
          <path d="M16.997 3.5c-2.316 0-4.347 1.258-5.002 3.096-.656-1.838-2.686-3.096-5.003-3.096C3.123 3.5 0 6.643 0 10.534c0 4.966 4.316 9.479 10.995 10.966a2.97 2.97 0 002.01 0C19.684 20.013 24 15.5 24 10.534c0-3.891-3.123-7.034-7.003-7.034zm-9.992 11.23c-2.126 0-3.849-1.879-3.849-4.196 0-2.317 1.723-4.196 3.849-4.196 1.714 0 3.197 1.218 3.69 2.912a5.526 5.526 0 00-.007 2.568c-.496 1.696-1.981 2.912-3.683 2.912zm9.99 0c-1.702 0-3.187-1.216-3.683-2.912a5.527 5.527 0 00-.007-2.568c.493-1.694 1.976-2.912 3.69-2.912 2.126 0 3.849 1.879 3.849 4.196 0 2.317-1.723 4.196-3.849 4.196z" />
        </svg>
      );
    }
    if (cert.logoType === 'udemy') {
      return (
        <svg className="w-full h-full text-[#A435F0]" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 2L4 7v6.5C4 18.3 7.4 22 12 22s8-3.7 8-8.5V7l-8-5zm5 11.5c0 3-2.2 5.5-5 5.5s-5-2.5-5-5.5V9h2.5v4.5c0 1.7 1.1 3 2.5 3s2.5-1.3 2.5-3V9H17v4.5z" />
        </svg>
      );
    }
    if (cert.logoType === 'aws') {
      return (
        <div className="w-full h-full flex items-center justify-center font-bold text-[#FF9900] text-xs font-mono">
          AWS
        </div>
      );
    }
    if (cert.logoType === 'ibm') {
      return (
        <div className="w-full h-full flex items-center justify-center font-bold text-[#0F62FE] text-xs font-mono">
          IBM
        </div>
      );
    }
    if (cert.logoType === 'harvard') {
      return (
        <div className="w-full h-full flex items-center justify-center font-serif font-bold text-[#A51C30] text-xs">
          CS50
        </div>
      );
    }
    return (
      <div className="w-full h-full flex items-center justify-center font-bold text-emerald-600 text-xs">
        <Award className="w-5 h-5" />
      </div>
    );
  };

  const categories = [
    { id: 'all', label: 'All Credentials', count: certificates.length },
    { id: 'web', label: 'Web & Full-Stack', count: certificates.filter((c) => c.category === 'web').length },
    { id: 'data', label: 'Data & Analytics', count: certificates.filter((c) => c.category === 'data').length },
    { id: 'cloud', label: 'Cloud & DevOps', count: certificates.filter((c) => c.category === 'cloud').length },
    { id: 'ai', label: 'AI & Machine Learning', count: certificates.filter((c) => c.category === 'ai').length },
  ];

  return (
    <section
      className="py-20 md:py-28 border-t border-[#DEDCD4] dark:border-[#22324A] transition-colors duration-300 font-sans"
      id="certifications"
    >
      <div className="max-w-[1440px] mx-auto px-6 sm:px-8 lg:px-14">
        {/* Editorial Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pb-8 border-b border-[#DEDCD4] dark:border-[#22324A]">
          {/* Left: Badge + Large Headline */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.15 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 space-y-4"
          >
            <div className="flex items-center space-x-3">
              <span className="w-6 h-[2px] bg-[#1764E8]"></span>
              <span className="text-xs uppercase font-bold tracking-[0.2em] text-[#1764E8]">
                CERTIFICATIONS
              </span>
            </div>
            <h2 className="text-4xl md:text-5xl font-serif text-[#141310] dark:text-white tracking-tight leading-[1.12]">
              Credentials that
              <br />
              validate my{' '}
              <span className="font-serif-italic font-normal text-[#1764E8]">learning.</span>
            </h2>
          </motion.div>

          {/* Center: Descriptive text with Scroll Guide */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.15 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-4 lg:pb-1"
          >
            <p className="text-base text-[#58554F] dark:text-[#94A3B8] leading-relaxed max-w-md">
              A dynamic credential library. Scroll horizontally through verified credentials from Google, Meta, AWS, and leading universities.
            </p>
          </motion.div>

          {/* Right: Add Certificate Button + View All */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.15 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="lg:col-span-3 flex flex-wrap lg:justify-end items-center gap-3 lg:pb-1"
          >
            <button
              onClick={onOpenAllCerts}
              className="inline-flex items-center text-[15px] font-semibold text-[#1764E8] hover:text-[#0F4FC0] dark:hover:text-blue-400 transition-colors group cursor-pointer"
            >
              <span>View all certifications</span>
              <span className="ml-1.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                ↗
              </span>
            </button>
          </motion.div>
        </div>

        {/* Toolbar: Category Filters + Scroll Controls + View Toggle */}
        <div className="py-6 flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#E8E5DD] dark:border-[#1E2C42]">
          {/* Category Filter Pills */}
          <div className="flex items-center space-x-2 overflow-x-auto no-scrollbar py-1">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-3 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all cursor-pointer flex items-center space-x-1.5 ${
                  activeCategory === cat.id
                    ? 'bg-[#1764E8] text-white shadow-xs'
                    : 'bg-[#FAF8F3] dark:bg-[#152136] text-[#58554F] dark:text-[#94A3B8] border border-[#DEDCD4] dark:border-[#22324A] hover:border-[#1764E8]'
                }`}
              >
                <span>{cat.label}</span>
                <span
                  className={`text-[10px] px-1.5 py-0.2 rounded-full ${
                    activeCategory === cat.id
                      ? 'bg-white/20 text-white'
                      : 'bg-black/5 dark:bg-white/10 text-[#7C7A73] dark:text-[#8E9BB0]'
                  }`}
                >
                  {cat.count}
                </span>
              </button>
            ))}
          </div>

          {/* Right Toolbar: View Mode Toggle & Smooth Scroll Controls */}
          <div className="flex items-center space-x-3 sm:space-x-4 self-end md:self-auto">
            {/* View Mode Toggle: Horizontal Scroll vs Grid */}
            <div className="flex items-center p-0.5 rounded-lg bg-[#FAF8F3] dark:bg-[#152136] border border-[#DEDCD4] dark:border-[#22324A] text-xs">
              <button
                onClick={() => setViewMode('scroll')}
                className={`px-2.5 py-1 rounded-md font-medium flex items-center space-x-1 transition-colors cursor-pointer ${
                  viewMode === 'scroll'
                    ? 'bg-white dark:bg-[#101827] text-[#1764E8] font-bold shadow-xs'
                    : 'text-[#7C7A73] dark:text-[#8E9BB0] hover:text-black dark:hover:text-white'
                }`}
                title="Horizontal Scroll View (Prevents page from expanding down)"
              >
                <MoveHorizontal className="w-3.5 h-3.5" />
                <span>Scroll View</span>
              </button>
              <button
                onClick={() => setViewMode('grid')}
                className={`px-2.5 py-1 rounded-md font-medium flex items-center space-x-1 transition-colors cursor-pointer ${
                  viewMode === 'grid'
                    ? 'bg-white dark:bg-[#101827] text-[#1764E8] font-bold shadow-xs'
                    : 'text-[#7C7A73] dark:text-[#8E9BB0] hover:text-black dark:hover:text-white'
                }`}
                title="Expanded Grid View"
              >
                <Grid className="w-3.5 h-3.5" />
                <span>Grid View</span>
              </button>
            </div>

            {/* Scroll Navigation Arrows (Scroll Left / Scroll Right) */}
            {viewMode === 'scroll' && filteredCerts.length > 1 && (
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => handleScroll('left')}
                  disabled={!canScrollLeft}
                  className={`w-9 h-9 rounded-full border border-[#DEDCD4] dark:border-[#22324A] bg-white dark:bg-[#152136] text-[#1C1B18] dark:text-white flex items-center justify-center transition-all shadow-xs cursor-pointer ${
                    canScrollLeft
                      ? 'hover:bg-[#1764E8] hover:text-white hover:border-[#1764E8] active:scale-95'
                      : 'opacity-40 cursor-not-allowed'
                  }`}
                  aria-label="Scroll certificates left"
                  title="Scroll left"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  onClick={() => handleScroll('right')}
                  disabled={!canScrollRight}
                  className={`w-9 h-9 rounded-full border border-[#DEDCD4] dark:border-[#22324A] bg-white dark:bg-[#152136] text-[#1C1B18] dark:text-white flex items-center justify-center transition-all shadow-xs cursor-pointer ${
                    canScrollRight
                      ? 'hover:bg-[#1764E8] hover:text-white hover:border-[#1764E8] active:scale-95'
                      : 'opacity-40 cursor-not-allowed'
                  }`}
                  aria-label="Scroll certificates right"
                  title="Scroll right"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Content Area: Horizontal Scroll Track or Grid */}
        <div className="pt-8 relative">
          {/* Subtle Side Fade Indicators in Scroll View */}
          {viewMode === 'scroll' && (
            <>
              {canScrollLeft && (
                <div className="pointer-events-none absolute left-0 top-8 bottom-8 w-12 bg-gradient-to-r from-[#F6F3EB] dark:from-[#0B1320] to-transparent z-10 transition-opacity" />
              )}
              {canScrollRight && (
                <div className="pointer-events-none absolute right-0 top-8 bottom-8 w-12 bg-gradient-to-l from-[#F6F3EB] dark:from-[#0B1320] to-transparent z-10 transition-opacity" />
              )}
            </>
          )}

          {viewMode === 'scroll' ? (
            /* ================= HORIZONTAL SCROLL TRACK ================= */
            <div
              ref={scrollContainerRef}
              onMouseDown={handleMouseDown}
              onMouseMove={handleMouseMove}
              onMouseUp={handleMouseUpOrLeave}
              onMouseLeave={handleMouseUpOrLeave}
              className={`flex gap-6 overflow-x-auto pb-6 pt-2 scroll-smooth snap-x snap-mandatory select-none ${
                isDragging ? 'cursor-grabbing' : 'cursor-grab'
              } custom-horizontal-scrollbar`}
              style={{
                scrollbarWidth: 'thin',
                WebkitOverflowScrolling: 'touch',
              }}
            >
              {filteredCerts.map((cert, index) => (
                <motion.article
                  key={cert.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: false, amount: 0.15 }}
                  transition={{ duration: 0.5, delay: index * 0.05 }}
                  onClick={() => {
                    if (!hasDragged) {
                      onOpenCert(cert.id);
                    }
                  }}
                  className="flex-shrink-0 w-[300px] sm:w-[360px] md:w-[380px] snap-start bg-[#FAF8F3] dark:bg-[#101827] border border-[#DEDCD4] dark:border-[#22324A] rounded-xl p-6 sm:p-7 flex flex-col justify-between hover:border-[#1764E8] dark:hover:border-[#384D6F] group shadow-[0_2px_4px_rgba(0,0,0,0.02)] cursor-pointer transition-all hover:shadow-md"
                >
                  {/* Top Area */}
                  <div>
                    <div className="flex items-start justify-between">
                      {/* Organization Logo */}
                      <div className="w-12 h-12 rounded-full bg-white dark:bg-[#1A263C] shadow-sm border border-gray-100 dark:border-gray-800 flex items-center justify-center p-2.5">
                        {renderIssuerLogo(cert)}
                      </div>

                      <div className="flex items-center space-x-1.5">
                        {cert.isCustom && (
                          <span className="text-[10px] font-bold text-emerald-700 dark:text-emerald-300 bg-emerald-100 dark:bg-emerald-950/60 px-2 py-0.5 rounded-full">
                            Custom Added
                          </span>
                        )}
                        <span className="inline-flex items-center space-x-1 text-[11px] font-semibold text-[#1764E8] dark:text-blue-400 bg-[#EBF2FE] dark:bg-[#192841] px-2.5 py-0.5 rounded-full">
                          <Eye className="w-3 h-3" />
                          <span>View Image</span>
                        </span>
                      </div>
                    </div>

                    {/* Title & Provider */}
                    <div className="mt-6 mb-3">
                      <h3 className="font-serif text-[20px] sm:text-[22px] leading-snug font-medium text-[#141310] dark:text-white group-hover:text-[#1764E8] dark:group-hover:text-blue-400 transition-colors">
                        {cert.title}
                      </h3>
                      <p className="text-[13px] font-medium text-[#7C7A73] dark:text-[#8E9BB0] mt-1">
                        {cert.issuer}
                      </p>
                    </div>

                    {/* Description */}
                    <p className="text-[14px] text-[#58554F] dark:text-[#94A3B8] leading-relaxed line-clamp-3">
                      {cert.description}
                    </p>

                    {/* Skills pills */}
                    <div className="flex flex-wrap gap-1.5 mt-4">
                      {cert.skills.slice(0, 3).map((s) => (
                        <span
                          key={s}
                          className="px-2.5 py-0.5 text-[11px] font-medium rounded bg-[#EAE7DC] dark:bg-[#152136] text-[#44423E] dark:text-[#CBD5E1]"
                        >
                          {s}
                        </span>
                      ))}
                      {cert.skills.length > 3 && (
                        <span className="px-2 py-0.5 text-[11px] font-medium rounded bg-[#EAE7DC] dark:bg-[#152136] text-[#7C7A73] dark:text-[#8E9BB0]">
                          +{cert.skills.length - 3} more
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Bottom Footer Area */}
                  <div className="pt-6">
                    <div className="border-t border-[#E8E5DD] dark:border-[#1E2C42] pt-4 flex items-center justify-between text-xs">
                      <div className="flex items-center space-x-2 text-[#7C7A73] dark:text-[#8E9BB0]">
                        <Calendar className="w-4 h-4" />
                        <span className="font-medium">{cert.year}</span>
                      </div>
                      <span className="font-semibold text-[#1764E8] dark:text-blue-400 hover:underline flex items-center">
                        View Certificate Document <span className="ml-1 text-[11px]">↗</span>
                      </span>
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>
          ) : (
            /* ================= EXPANDED GRID VIEW ================= */
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredCerts.map((cert, index) => (
                <motion.article
                  key={cert.id}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: false, amount: 0.15 }}
                  transition={{ duration: 0.5, delay: index * 0.06 }}
                  onClick={() => onOpenCert(cert.id)}
                  className="cert-card-hover bg-[#FAF8F3] dark:bg-[#101827] border border-[#DEDCD4] dark:border-[#22324A] rounded-xl p-7 flex flex-col justify-between hover:border-[#1764E8] dark:hover:border-[#384D6F] group shadow-[0_2px_4px_rgba(0,0,0,0.02)] cursor-pointer transition-all hover:shadow-md"
                >
                  <div>
                    <div className="flex items-start justify-between">
                      <div className="w-12 h-12 rounded-full bg-white dark:bg-[#1A263C] shadow-sm border border-gray-100 dark:border-gray-800 flex items-center justify-center p-2.5">
                        {renderIssuerLogo(cert)}
                      </div>
                      <div className="flex items-center space-x-1.5">
                        {cert.isCustom && (
                          <span className="text-[10px] font-bold text-emerald-700 dark:text-emerald-300 bg-emerald-100 dark:bg-emerald-950/60 px-2 py-0.5 rounded-full">
                            Custom Added
                          </span>
                        )}
                        <span className="inline-flex items-center space-x-1 text-[11px] font-semibold text-[#1764E8] dark:text-blue-400 bg-[#EBF2FE] dark:bg-[#192841] px-2.5 py-0.5 rounded-full">
                          <Eye className="w-3 h-3" />
                          <span>View Image</span>
                        </span>
                      </div>
                    </div>

                    <div className="mt-6 mb-3">
                      <h3 className="font-serif text-[22px] leading-snug font-medium text-[#141310] dark:text-white group-hover:text-[#1764E8] dark:group-hover:text-blue-400 transition-colors">
                        {cert.title}
                      </h3>
                      <p className="text-[13px] font-medium text-[#7C7A73] dark:text-[#8E9BB0] mt-1">
                        {cert.issuer}
                      </p>
                    </div>

                    <p className="text-[14px] text-[#58554F] dark:text-[#94A3B8] leading-relaxed line-clamp-3">
                      {cert.description}
                    </p>

                    <div className="flex flex-wrap gap-1.5 mt-4">
                      {cert.skills.slice(0, 3).map((s) => (
                        <span
                          key={s}
                          className="px-2.5 py-0.5 text-[11px] font-medium rounded bg-[#EAE7DC] dark:bg-[#152136] text-[#44423E] dark:text-[#CBD5E1]"
                        >
                          {s}
                        </span>
                      ))}
                      {cert.skills.length > 3 && (
                        <span className="px-2 py-0.5 text-[11px] font-medium rounded bg-[#EAE7DC] dark:bg-[#152136] text-[#7C7A73] dark:text-[#8E9BB0]">
                          +{cert.skills.length - 3} more
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="pt-6">
                    <div className="border-t border-[#E8E5DD] dark:border-[#1E2C42] pt-4 flex items-center justify-between text-xs">
                      <div className="flex items-center space-x-2 text-[#7C7A73] dark:text-[#8E9BB0]">
                        <Calendar className="w-4 h-4" />
                        <span className="font-medium">{cert.year}</span>
                      </div>
                      <span className="font-semibold text-[#1764E8] dark:text-blue-400 hover:underline flex items-center">
                        View Certificate Document <span className="ml-1 text-[11px]">↗</span>
                      </span>
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>
          )}
        </div>

        {/* Live Scroll Functionality Footer Bar (in Scroll View) */}
        {viewMode === 'scroll' && filteredCerts.length > 1 && (
          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#7C7A73] dark:text-[#8E9BB0]">
            {/* Scroll Navigation Helper Info */}
            <div className="flex items-center space-x-2">
              <span className="w-2 h-2 rounded-full bg-[#1764E8] animate-pulse"></span>
              <span>
                Scroll or swipe horizontally to explore all{' '}
                <strong className="text-[#1C1B18] dark:text-white font-semibold">
                  {filteredCerts.length}
                </strong> credentials
              </span>
            </div>

            {/* Scroll Progress Bar & Controls */}
            <div className="flex items-center space-x-3 w-full sm:w-auto justify-end">
              <span className="text-[11px] font-mono text-[#7C7A73] dark:text-[#8E9BB0]">
                {Math.round(scrollProgress)}%
              </span>
              <div className="w-28 sm:w-40 h-1.5 bg-[#DEDCD4] dark:bg-[#22324A] rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#1764E8] transition-all duration-150 rounded-full"
                  style={{ width: `${Math.max(10, scrollProgress)}%` }}
                />
              </div>

              {/* Quick Jump Buttons */}
              <button
                onClick={() => handleScroll('left')}
                disabled={!canScrollLeft}
                className={`p-1 rounded-md border border-[#DEDCD4] dark:border-[#22324A] hover:border-[#1764E8] transition-colors cursor-pointer ${
                  !canScrollLeft ? 'opacity-30 cursor-not-allowed' : ''
                }`}
                title="Scroll left"
              >
                <ChevronLeft className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={() => handleScroll('right')}
                disabled={!canScrollRight}
                className={`p-1 rounded-md border border-[#DEDCD4] dark:border-[#22324A] hover:border-[#1764E8] transition-colors cursor-pointer ${
                  !canScrollRight ? 'opacity-30 cursor-not-allowed' : ''
                }`}
                title="Scroll right"
              >
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        )}
      </div>

    </section>
  );
};
