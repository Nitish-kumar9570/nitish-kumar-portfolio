/**
 * Navbar - Monogram brand, navigation links, 3D Studio launcher, theme switcher & CTA
 */

import React from 'react';
import { Sun, Moon, Sparkles, FileText } from 'lucide-react';

interface NavbarProps {
  isDarkMode: boolean;
  onToggleTheme: () => void;
  onOpenChat: () => void;
  onOpenStudio?: () => void;
  onOpenResume: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  isDarkMode,
  onToggleTheme,
  onOpenChat,
  onOpenResume,
}) => {
  return (
    <header className="sticky top-0 z-40 bg-[#F6F3EB]/90 dark:bg-[#0B1320]/90 backdrop-blur-md border-b border-[#DEDCD4] dark:border-[#22324A] transition-colors duration-300 font-sans">
      <nav
        aria-label="Main Navigation"
        className="max-w-[1440px] mx-auto px-8 lg:px-14 h-20 flex items-center justify-between"
      >
        {/* Signature Brand Logo */}
        <a
          aria-label="Nitish Kumar Home"
          className="group flex items-baseline space-x-1 py-1 transition-all"
          href="#"
        >
          <span className="font-['Alex_Brush',cursive] text-3xl sm:text-4xl text-[#1C1B18] dark:text-white font-normal tracking-wide group-hover:text-[#1764E8] dark:group-hover:text-blue-400 transition-colors select-none">
            Nitish Kumar
          </span>
          <span className="w-1.5 h-1.5 rounded-full bg-[#1764E8] self-center -ml-0.5 group-hover:scale-125 transition-transform" />
        </a>

        {/* Desktop Navigation Links */}
        <div className="hidden md:flex items-center space-x-10 text-[15px] font-medium text-[#4D4B46] dark:text-[#94A3B8]">
          <a
            className="hover:text-[#1764E8] dark:hover:text-white transition-colors"
            href="#about"
          >
            About
          </a>
          <a
            className="hover:text-[#1764E8] dark:hover:text-white transition-colors"
            href="#selected-work"
          >
            Selected Work
          </a>
          <a
            className="hover:text-[#1764E8] dark:hover:text-white transition-colors"
            href="#skills"
          >
            Skills
          </a>
          <a
            className="hover:text-[#1764E8] dark:hover:text-white transition-colors"
            href="#certifications"
          >
            Certifications
          </a>
          <a
            className="hover:text-[#1764E8] dark:hover:text-white transition-colors"
            href="#contact"
          >
            Contact
          </a>
        </div>

        {/* Actions: AI Chat, Resume, Theme Switcher & Let's Talk CTA */}
        <div className="flex items-center space-x-3 sm:space-x-4">

          {/* AI Assistant Quick Trigger */}
          <button
            onClick={onOpenChat}
            className="hidden sm:inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-full bg-[#EBF2FE] dark:bg-[#192841] text-xs font-semibold text-[#1764E8] dark:text-blue-300 hover:bg-[#d8e6fd] dark:hover:bg-[#223659] transition-colors cursor-pointer"
            title="Ask Nitish AI Dev Assistant"
          >
            <Sparkles className="w-3.5 h-3.5 text-amber-500" />
            <span>Ask AI</span>
          </button>

          {/* Academic CV & Professional Resume Website Trigger (Same-Tab Navigation) */}
          <a
            href="/resume/"
            className="inline-flex items-center space-x-1.5 px-3 sm:px-3.5 py-1.5 rounded-full border border-[#DEDCD4] dark:border-[#22324A] bg-white dark:bg-[#152136] text-xs font-semibold text-[#1C1B18] dark:text-[#CBD5E1] hover:border-[#1764E8] hover:text-[#1764E8] dark:hover:text-blue-400 dark:hover:border-blue-400 shadow-2xs hover:shadow-xs active:scale-95 transition-all cursor-pointer"
            title="View Nitish Kumar's Resume Website (/resume)"
          >
            <FileText className="w-3.5 h-3.5 text-[#1764E8] dark:text-blue-400" />
            <span>Resume</span>
            <span className="text-[10px] text-[#7C7A73] dark:text-[#8E9BB0] font-sans">→</span>
          </a>

          {/* Interactive Theme Toggle Button */}
          <button
            aria-label={isDarkMode ? 'Switch to Warm Cream (Light Mode)' : 'Switch to Deep Navy (Dark Mode)'}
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

          {/* Primary CTA Button */}
          <a
            className="inline-flex items-center justify-center px-5 sm:px-6 py-2.5 rounded-full border border-[#1C1B18] dark:border-white text-[14px] sm:text-[15px] font-medium text-[#1C1B18] dark:text-white hover:bg-[#1C1B18] hover:text-white dark:hover:bg-white dark:hover:text-[#0B1320] transition-colors"
            href="#contact"
          >
            <span>Let's talk</span>
            <span className="ml-1 text-sm font-sans">↗</span>
          </a>
        </div>
      </nav>
    </header>
  );
};
