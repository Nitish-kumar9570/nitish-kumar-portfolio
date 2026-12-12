/**
 * HeroSection - Reference-Inspired Centered Introduction + Preserved 3D Interactive Ecosystem
 * 
 * Features:
 * 1. Typewriter Scroll Animation (Perfected Pace): Deliberate, realistic character-by-character backspace (65ms)
 *    and rhythmic re-typing (110ms) with a 300ms pause when empty ("pura mit ke fir se likhna").
 * 2. Interactive Cursor Hover Animation: Glowing neon cyan morph, pulse expansion, and click-to-retype interaction.
 * 3. Clean Background Social Icons: Circular card backgrounds & borders completely removed for LinkedIn, GitHub, and Email.
 * 4. Micro Badges: "🖧 Computer Networking", "🐍 Python & Data Science", "🛡️ Cyber Security & Kali".
 * 5. Transparent Look for PROJECTS button: Frosted glass backdrop, royal-blue neon border, subtle inner sheen, hover light sweep.
 * 6. Visual Polish: Luxury editorial styling, ambient royal-blue radial glow, subtle micro-grid, and seamless connection to 3D ecosystem.
 */

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'motion/react';
import { MinimalInteractiveDeck } from './MinimalInteractiveDeck.tsx';
import { Sparkles, ArrowRight, Github, Linkedin, Mail } from 'lucide-react';

interface HeroSectionProps {
  isDarkMode: boolean;
  onOpenStudio?: () => void;
  onOpenChat: () => void;
  onOpenResume?: () => void;
}

const TARGET_NAME = 'NITISH KUMAR';

const dynamicRoles = [
  'FULL-STACK WEB DEVELOPER',
  'COMPUTER NETWORKING SPECIALIST',
  'BCA SCHOLAR (MANGALAYATAN UNIV)',
  'DATA SCIENCE & PYTHON ENTHUSIAST',
  'CYBER DEFENDER & SYSTEM BUILDER',
  'CREATIVE PROBLEM SOLVER',
];

export const HeroSection: React.FC<HeroSectionProps> = ({
  isDarkMode,
  onOpenStudio,
  onOpenChat,
  onOpenResume,
}) => {
  // Typewriter re-writing state ("pura mit ke fir se likhna")
  const [displayedName, setDisplayedName] = useState(TARGET_NAME);
  const [isReWriting, setIsReWriting] = useState(false);
  const [isCursorHovered, setIsCursorHovered] = useState(false);
  const reWritingLockRef = useRef(false);

  // Dynamic cycling titles & scroll pulse
  const [roleIndex, setRoleIndex] = useState(0);
  const [isScrolling, setIsScrolling] = useState(false);
  const scrollTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Framer Motion continuous scroll parallax hooks
  const { scrollY } = useScroll();
  const bgY = useTransform(scrollY, [0, 800], [0, 130]);
  const bgScale = useTransform(scrollY, [0, 600], [1, 1.2]);
  const heroParallax = useTransform(scrollY, [0, 600], [0, 35]);
  const badgesParallax = useTransform(scrollY, [0, 600], [0, 18]);
  const buttonParallax = useTransform(scrollY, [0, 600], [0, 14]);

  /**
   * Erase completely and re-write character-by-character at a natural, readable pace
   * "scrolling animation ko eise feel ho ho pura mit ke pir se likhna ho"
   */
  const triggerEraseAndReWrite = () => {
    if (reWritingLockRef.current) return;
    reWritingLockRef.current = true;
    setIsReWriting(true);

    // Phase 1: Erase text backwards character-by-character (deliberate backspacing)
    let currentLen = TARGET_NAME.length;
    const eraseTimer = setInterval(() => {
      currentLen -= 1;
      if (currentLen >= 0) {
        setDisplayedName(TARGET_NAME.slice(0, currentLen));
      } else {
        clearInterval(eraseTimer);
        // Phase 2: Meaningful pause at empty state with blinking cursor (pura mit gaya)
        setTimeout(() => {
          // Phase 3: Type back forward character-by-character from 0 to full length (fir se likhna)
          let typeLen = 0;
          const typeTimer = setInterval(() => {
            typeLen += 1;
            if (typeLen <= TARGET_NAME.length) {
              setDisplayedName(TARGET_NAME.slice(0, typeLen));
            } else {
              clearInterval(typeTimer);
              reWritingLockRef.current = false;
              setIsReWriting(false);
            }
          }, 110); // natural, deliberate, rhythmic typing pace
        }, 300); // 300ms pause so empty state is clearly felt
      }
    }, 65); // 65ms per character erase so backspacing is distinctly visible
  };

  // Scroll listener: on every page scroll, trigger complete erase and re-type animation
  useEffect(() => {
    let lastY = typeof window !== 'undefined' ? window.scrollY : 0;
    let ticking = false;

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const currentY = window.scrollY;
          const delta = Math.abs(currentY - lastY);

          // If scrolled more than 25px, trigger the erase-and-retype typewriter effect!
          if (delta > 25) {
            triggerEraseAndReWrite();
            setRoleIndex((prev) => (prev + 1) % dynamicRoles.length);
            setIsScrolling(true);
            lastY = currentY;

            if (scrollTimeoutRef.current) {
              clearTimeout(scrollTimeoutRef.current);
            }
            scrollTimeoutRef.current = setTimeout(() => {
              setIsScrolling(false);
            }, 350);
          }
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (scrollTimeoutRef.current) {
        clearTimeout(scrollTimeoutRef.current);
      }
    };
  }, []);

  // Idle fallback: cycle roles smoothly if reader is stationary
  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % dynamicRoles.length);
    }, 3800);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="font-sans">
      {/* ========================================================= */}
      {/* PART 1: PREMIUM CENTERED INTRODUCTION SECTION             */}
      {/* Editorial Luxury Design with Re-Typing Scroll Animation   */}
      {/* ========================================================= */}
      <section className="relative overflow-hidden pt-16 pb-20 md:pt-24 md:pb-28 border-b border-[#DEDCD4]/70 dark:border-[#22324A]/70">
        {/* Ambient Royal-Blue Glow + Subtle Decorative Dot Grid */}
        <motion.div
          style={{ y: bgY, scale: bgScale }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[820px] h-[520px] pointer-events-none rounded-full blur-3xl -z-10"
        >
          <div
            className="w-full h-full rounded-full"
            style={{
              background: isDarkMode
                ? 'radial-gradient(circle, rgba(23, 100, 232, 0.22) 0%, rgba(56, 189, 248, 0.08) 45%, rgba(11, 19, 32, 0) 70%)'
                : 'radial-gradient(circle, rgba(23, 100, 232, 0.12) 0%, rgba(56, 189, 248, 0.05) 45%, rgba(246, 243, 235, 0) 70%)',
            }}
          />
        </motion.div>

        {/* Delicate decorative background grid */}
        <div
          className="absolute inset-0 pointer-events-none opacity-[0.035] dark:opacity-[0.045] -z-10"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, ${isDarkMode ? '#38BDF8' : '#1764E8'} 1px, transparent 0)`,
            backgroundSize: '36px 36px',
          }}
        />

        <div className="max-w-[1280px] mx-auto px-6 sm:px-8 text-center flex flex-col items-center justify-center">
          {/* Main Animated Container */}
          <motion.div
            style={{ y: heroParallax }}
            initial={{ opacity: 0, y: 35, scale: 0.98 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: false, amount: 0.15 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-3xl flex flex-col items-center space-y-6 sm:space-y-7"
          >
            {/* Status Pill Badge */}
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.15 }}
              transition={{ duration: 0.5, delay: 0.05 }}
              className={`inline-flex items-center space-x-2 px-4 py-1.5 rounded-full transition-all duration-300 backdrop-blur-md shadow-2xs ${
                isReWriting || isScrolling
                  ? 'bg-blue-100/90 dark:bg-blue-900/60 border border-blue-400 dark:border-blue-500 scale-105'
                  : 'bg-[#EBF2FE]/90 dark:bg-[#192841]/90 border border-blue-200/80 dark:border-blue-900/60'
              }`}
            >
              <span
                className={`w-2 h-2 rounded-full transition-colors ${
                  isReWriting || isScrolling ? 'bg-emerald-500 animate-ping' : 'bg-[#1764E8] animate-pulse'
                }`}
              ></span>
              <span className="text-[11px] sm:text-xs tracking-[0.24em] uppercase font-bold text-[#1764E8] dark:text-blue-300 font-sans">
                {isReWriting ? '✦ RE-TYPING ON SCROLL ✦' : 'AVAILABLE FOR ROLES & INTERNSHIPS'}
              </span>
            </motion.div>

            {/* Large Bold Introduction Heading with Stable Two-Row Layout & Smooth Typewriter */}
            <motion.h1
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.15 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="flex flex-col items-center justify-center font-black tracking-tight uppercase font-sans select-none leading-tight"
            >
              {/* Row 1: Greeting */}
              <span className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-[#141310] dark:text-white tracking-wider mb-2">
                HEY, I'M
              </span>

              {/* Row 2: Dedicated Name Container with Fixed Height & No Awkward Line Wrapping */}
              <div
                className="relative flex items-center justify-center h-[1.3em] min-h-[1.3em] text-4xl sm:text-5xl md:text-6xl lg:text-[72px] text-[#1764E8] dark:text-[#38BDF8] group cursor-pointer"
                onClick={triggerEraseAndReWrite}
                title="Click or scroll to re-type name"
              >
                <span className="whitespace-nowrap tracking-tight font-black">
                  {displayedName}
                </span>

                {/* Interactive Blinking Cursor with Hover Animation */}
                <motion.span
                  onMouseEnter={() => setIsCursorHovered(true)}
                  onMouseLeave={() => setIsCursorHovered(false)}
                  animate={{
                    scaleY: isCursorHovered ? 1.3 : 1,
                    scaleX: isCursorHovered ? 1.6 : 1,
                    backgroundColor: isCursorHovered ? '#00E5FF' : isDarkMode ? '#38BDF8' : '#1764E8',
                    boxShadow: isCursorHovered
                      ? '0 0 20px #00E5FF, 0 0 35px rgba(23, 100, 232, 0.9)'
                      : '0 0 10px rgba(23, 100, 232, 0.6)',
                  }}
                  transition={{ duration: 0.2 }}
                  className="inline-block w-[3.5px] sm:w-[5px] h-[0.85em] ml-2 align-middle rounded-xs cursor-pointer animate-[pulse_0.8s_ease-in-out_infinite]"
                  aria-hidden="true"
                />

                {/* Stable Royal-Blue Gradient Underline */}
                <motion.span
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: false, amount: 0.15 }}
                  transition={{ duration: 0.7, delay: 0.25 }}
                  className="absolute -bottom-1.5 left-0 right-0 h-[3px] bg-gradient-to-r from-transparent via-[#1764E8] to-transparent dark:via-[#38BDF8] rounded-full"
                ></motion.span>
              </div>
            </motion.h1>

            {/* Multiple Dynamic Roles Ticker */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.15 }}
              transition={{ duration: 0.5, delay: 0.15 }}
              className="h-9 flex items-center justify-center overflow-hidden"
            >
              <AnimatePresence mode="wait">
                <motion.span
                  key={`role-${roleIndex}`}
                  initial={{ y: 22, opacity: 0, filter: 'blur(4px)', scale: 0.96 }}
                  animate={{ y: 0, opacity: 1, filter: 'blur(0px)', scale: 1 }}
                  exit={{ y: -22, opacity: 0, filter: 'blur(4px)', scale: 0.96 }}
                  transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
                  className="inline-flex items-center space-x-2 text-xs sm:text-sm font-mono font-bold tracking-[0.22em] text-[#1764E8] dark:text-[#38BDF8] uppercase bg-blue-50/90 dark:bg-blue-950/50 px-4 py-1.5 rounded-full border border-blue-200/80 dark:border-blue-800/60 shadow-2xs backdrop-blur-xs"
                >
                  <span className="text-[10px] text-amber-500">✦</span>
                  <span>{dynamicRoles[roleIndex]}</span>
                  <span className="text-[10px] text-amber-500">✦</span>
                </motion.span>
              </AnimatePresence>
            </motion.div>

            {/* Centered Editorial Description */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.15 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-base sm:text-lg md:text-xl text-[#58554F] dark:text-[#94A3B8] max-w-2xl sm:max-w-3xl font-normal leading-relaxed"
            >
              A <span className="font-semibold text-[#141310] dark:text-white">Full-Stack focused Web Developer</span> &amp;{' '}
              <span className="font-semibold text-[#141310] dark:text-white">BCA Student</span> building data-driven websites, cybersecurity tools, and networking applications that lead to the success of the overall product.
            </motion.p>

            {/* Tech Stack Micro Highlights: Replaced React with Computer Networking */}
            <motion.div
              style={{ y: badgesParallax }}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.15 }}
              transition={{ duration: 0.5, delay: 0.25 }}
              className="flex flex-wrap items-center justify-center gap-2.5 pt-1 text-xs"
            >
              <span className="px-4 py-1.5 rounded-full bg-[#FAF8F3]/90 dark:bg-[#152136]/90 border border-[#DEDCD4] dark:border-[#22324A] text-[#334155] dark:text-[#CBD5E1] font-medium shadow-2xs backdrop-blur-xs hover:border-[#1764E8] dark:hover:border-[#38BDF8] transition-colors">
                🖧 Computer Networking
              </span>
              <span className="px-4 py-1.5 rounded-full bg-[#FAF8F3]/90 dark:bg-[#152136]/90 border border-[#DEDCD4] dark:border-[#22324A] text-[#334155] dark:text-[#CBD5E1] font-medium shadow-2xs backdrop-blur-xs hover:border-[#1764E8] dark:hover:border-[#38BDF8] transition-colors">
                🐍 Python &amp; Data Science
              </span>
              <span className="px-4 py-1.5 rounded-full bg-[#FAF8F3]/90 dark:bg-[#152136]/90 border border-[#DEDCD4] dark:border-[#22324A] text-[#334155] dark:text-[#CBD5E1] font-medium shadow-2xs backdrop-blur-xs hover:border-[#1764E8] dark:hover:border-[#38BDF8] transition-colors">
                🛡️ Cyber Security &amp; Kali
              </span>
            </motion.div>

            {/* Clear Background Projects Button (Exactly matching 'View all projects' design) */}
            <motion.div
              style={{ y: buttonParallax }}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.15 }}
              transition={{ duration: 0.55, delay: 0.3 }}
              className="pt-2"
            >
              <a
                href="#selected-work"
                className="inline-flex items-center text-[16px] sm:text-[18px] font-semibold text-[#1764E8] hover:text-[#0F4FC0] dark:text-[#4C91FF] dark:hover:text-blue-300 transition-colors group cursor-pointer py-1.5"
                title="View all projects"
              >
                <span>View all projects</span>
                <span className="ml-1.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 font-bold text-lg">
                  ↗
                </span>
              </a>
            </motion.div>

            {/* Horizontally Aligned Social Media Icons: LinkedIn, GitHub, Email (CLEAN BACKGROUND - No circle background) */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.15 }}
              transition={{ duration: 0.5, delay: 0.35 }}
              className="flex items-center justify-center space-x-8 sm:space-x-10 pt-4"
            >
              {/* LinkedIn */}
              <a
                href="https://www.linkedin.com/in/nitishkumar7654/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile"
                className="p-1.5 text-[#141310] dark:text-white hover:text-[#1764E8] dark:hover:text-[#38BDF8] hover:scale-125 active:scale-95 transition-all duration-300"
                title="LinkedIn Profile"
              >
                <Linkedin className="w-6 h-6 sm:w-7 sm:h-7" />
              </a>

              {/* GitHub */}
              <a
                href="https://github.com/Nitish-kumar9570"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Profile"
                className="p-1.5 text-[#141310] dark:text-white hover:text-[#1764E8] dark:hover:text-[#38BDF8] hover:scale-125 active:scale-95 transition-all duration-300"
                title="GitHub Profile"
              >
                <Github className="w-6 h-6 sm:w-7 sm:h-7" />
              </a>

              {/* Email / Mail */}
              <a
                href="mailto:nk765435@gmail.com"
                aria-label="Email Nitish Kumar"
                className="p-1.5 text-[#141310] dark:text-white hover:text-[#1764E8] dark:hover:text-[#38BDF8] hover:scale-125 active:scale-95 transition-all duration-300"
                title="Email: nk765435@gmail.com"
              >
                <Mail className="w-6 h-6 sm:w-7 sm:h-7" />
              </a>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* PART 2: PRESERVED 3D INTERACTIVE WORKSTATION & BIO SECTION */}
      {/* Re-animates smoothly on EVERY scroll (once: false)        */}
      {/* ========================================================= */}
      <section className="relative overflow-hidden pt-12 pb-20 md:pt-16 md:pb-24 max-w-[1440px] mx-auto px-6 sm:px-8 lg:px-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* LEFT COLUMN: Bio, Title, Badges, CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.15 }}
            transition={{ duration: 0.65 }}
            className="lg:col-span-7 space-y-6 sm:space-y-7 text-left"
          >
            {/* Introductory Eyebrow Pill */}
            <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-[#EBF2FE] dark:bg-[#192841] border border-blue-200 dark:border-blue-900/50 shadow-2xs">
              <span className="w-2 h-2 rounded-full bg-[#1764E8] animate-pulse"></span>
              <span className="text-[11px] sm:text-xs tracking-[0.2em] uppercase font-bold text-[#1764E8] dark:text-blue-300">
                DATA SCIENCE · NETWORKING · BCA STUDENT
              </span>
            </div>

            {/* Main Heading */}
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-[54px] leading-[1.1] font-serif text-[#141310] dark:text-white tracking-tight">
              Building{' '}
              <span className="font-serif-italic font-normal text-[#1764E8] dark:text-[#38BDF8]">
                Digital Skills
              </span>
              <br />
              and Experience.
            </h2>

            {/* Bio Description */}
            <p className="text-base sm:text-lg text-[#58554F] dark:text-[#94A3B8] max-w-xl font-normal leading-relaxed">
              I am highly interested in data analysis, Networking (Network Technologies) and exploring new technologies to continuously improve my technical and problem-solving skills through real-world projects and practical learning.
            </p>

            {/* Skill & Identity Badges */}
            <div className="flex flex-wrap gap-2 sm:gap-2.5 pt-1 text-xs text-[#334155] dark:text-[#CBD5E1]">
              <span className="inline-flex items-center px-3.5 py-1.5 rounded-full bg-[#EBF2FE] dark:bg-[#192841] text-[#1764E8] dark:text-blue-300 font-semibold border border-blue-200 dark:border-blue-900/50 shadow-2xs">
                🎓 BCA Student (Mangalayatan University)
              </span>
              <span className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-full bg-[#FAF8F3] dark:bg-[#152136] border border-[#DEDCD4] dark:border-[#22324A] font-medium text-[#1E293B] dark:text-[#E2E8F0] shadow-2xs">
                <span className="font-mono text-[#8B5CF6] font-bold">&lt;/&gt;</span>
                <span>Creative Coder</span>
              </span>
              <span className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-full bg-[#FAF8F3] dark:bg-[#152136] border border-[#DEDCD4] dark:border-[#22324A] font-medium text-[#1E293B] dark:text-[#E2E8F0] shadow-2xs">
                <span>🐧</span>
                <span>Linux &amp; Kali</span>
              </span>
              <span className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-full bg-[#FAF8F3] dark:bg-[#152136] border border-[#DEDCD4] dark:border-[#22324A] font-medium text-[#1E293B] dark:text-[#E2E8F0] shadow-2xs">
                <span>🖧</span>
                <span>Networking</span>
              </span>
              <span className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-full bg-[#FAF8F3] dark:bg-[#152136] border border-[#DEDCD4] dark:border-[#22324A] font-medium text-[#1E293B] dark:text-[#E2E8F0] shadow-2xs">
                <span>📊</span>
                <span>Data Analysis Enthusiast</span>
              </span>
            </div>

            {/* Call-To-Action Row */}
            <div className="flex flex-wrap items-center gap-3 sm:gap-4 pt-2">
              <a
                className="inline-flex items-center px-7 py-3.5 bg-[#1764E8] hover:bg-[#0F4FC0] text-white text-sm font-semibold rounded-full transition-all shadow-md hover:shadow-lg active:scale-95 cursor-pointer"
                href="#selected-work"
              >
                <span>Explore My Projects</span>
                <ArrowRight className="w-4 h-4 ml-2" />
              </a>

              <a
                className="inline-flex items-center px-6 py-3.5 rounded-full border border-[#DEDCD4] dark:border-[#22324A] bg-white/80 dark:bg-[#152136]/80 text-sm font-semibold text-[#1C1B18] dark:text-white hover:text-[#1764E8] dark:hover:text-[#38BDF8] hover:border-[#1764E8] transition-all cursor-pointer shadow-2xs"
                href="#about"
              >
                <span>About My Journey</span>
                <span className="ml-1.5 text-xs">↗</span>
              </a>

              <button
                onClick={onOpenChat}
                className="inline-flex items-center text-xs sm:text-sm font-semibold px-4 py-3 rounded-full border border-[#DEDCD4] dark:border-[#22324A] bg-white/80 dark:bg-[#152136]/80 text-[#1C1B18] dark:text-[#CBD5E1] hover:border-[#1764E8] hover:text-[#1764E8] transition-all cursor-pointer shadow-2xs"
              >
                <Sparkles className="w-3.5 h-3.5 mr-1.5 text-[#1764E8] dark:text-[#38BDF8]" />
                <span>Ask AI Co-Pilot</span>
              </button>
            </div>
          </motion.div>

          {/* RIGHT COLUMN: Minimal Clean UI Tech Stack & Console Deck */}
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.98 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: false, amount: 0.15 }}
            transition={{ duration: 0.65, delay: 0.05 }}
            className="lg:col-span-5 relative flex flex-col items-center justify-center w-full"
          >
            <MinimalInteractiveDeck
              isDarkMode={isDarkMode}
              onOpenResume={onOpenResume}
              onOpenChat={onOpenChat}
            />
          </motion.div>
        </div>
      </section>
    </div>
  );
};
