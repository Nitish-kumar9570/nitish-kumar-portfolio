/**
 * Footer - Monogram signature, copyright notice, social links, bottom theme control
 */

import React from 'react';
import { Sun, Moon } from 'lucide-react';

interface FooterProps {
  onToggleTheme?: () => void;
  isDarkMode?: boolean;
}

export const Footer: React.FC<FooterProps> = ({
  onToggleTheme,
  isDarkMode,
}) => {
  const handleScrollTop = (e: React.MouseEvent) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="max-w-[1440px] mx-auto px-8 lg:px-14 py-10 border-t border-[#DEDCD4] dark:border-[#22324A] flex flex-col md:flex-row items-center justify-between text-xs text-[#7C7A73] dark:text-[#8E9BB0] gap-4 font-sans">
      <div className="flex items-center space-x-2">
        <span className="font-['Alex_Brush',cursive] text-2xl text-[#1C1B18] dark:text-white select-none">Nitish Kumar</span>
        <span>© {new Date().getFullYear()} Nitish Kumar. Crafted with precision, data science, and security.</span>
      </div>
      <div className="flex flex-wrap items-center gap-6 font-medium">
        <a
          className="hover:text-[#1764E8] dark:hover:text-blue-400 transition-colors"
          href="https://github.com/Nitish-kumar9570"
          rel="noopener noreferrer"
          target="_blank"
        >
          GitHub ↗
        </a>
        <a
          className="hover:text-[#1764E8] dark:hover:text-blue-400 transition-colors"
          href="https://www.linkedin.com/in/nitishkumar7654/"
          rel="noopener noreferrer"
          target="_blank"
        >
          LinkedIn ↗
        </a>
        <a
          className="hover:text-[#1764E8] dark:hover:text-blue-400 transition-colors"
          href="https://unstop.com/u/nitiskum77560"
          rel="noopener noreferrer"
          target="_blank"
        >
          Unstop ↗
        </a>
        <a
          className="hover:text-[#1764E8] dark:hover:text-blue-400 transition-colors"
          href="https://www.instagram.com/nitish_raj__95?igsh=MXAyMnBjcHczaWdjag=="
          rel="noopener noreferrer"
          target="_blank"
        >
          Instagram ↗
        </a>

        {onToggleTheme && (
          <button
            onClick={onToggleTheme}
            className="flex items-center space-x-1.5 px-3 py-1.5 rounded-full border border-[#DEDCD4] dark:border-[#22324A] hover:text-[#1764E8] hover:border-[#1764E8] dark:hover:text-blue-400 dark:hover:border-blue-400 transition-colors cursor-pointer"
            title="Toggle color theme"
          >
            {isDarkMode ? (
              <>
                <Sun className="w-3.5 h-3.5 text-amber-300" />
                <span>Light Theme</span>
              </>
            ) : (
              <>
                <Moon className="w-3.5 h-3.5" />
                <span>Dark Theme</span>
              </>
            )}
          </button>
        )}

        <button
          onClick={handleScrollTop}
          className="hover:text-[#1764E8] dark:hover:text-blue-400 transition-colors cursor-pointer"
        >
          Back to top ↑
        </button>
      </div>
    </footer>
  );
};
