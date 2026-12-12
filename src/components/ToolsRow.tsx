/**
 * ToolsRow - Tech stack and developer tool belt with recurring scroll animation
 */

import React, { useState } from 'react';
import { motion } from 'motion/react';

const TOOLS = [
  { name: 'Python', desc: 'Core language for machine learning pipelines, automation scripts, and analytics' },
  { name: 'NumPy & Pandas', desc: 'High-performance data manipulation, matrix computation, and cleaning' },
  { name: 'Scikit-Learn', desc: 'Predictive modeling, regression, random forests, and machine learning' },
  { name: 'Streamlit', desc: 'Interactive web applications for data science and machine learning models' },
  { name: 'Kali Linux', desc: 'Penetration testing environment, network audits, and security toolsets' },
  { name: 'Parrot OS', desc: 'Security assessment, digital forensics, and privacy-focused computing' },
  { name: 'Computer Networking', desc: 'TCP/IP protocols, OSI model, subnetting, routing, and network defense' },
  { name: 'SQL & DBMS', desc: 'Relational database schema modeling, queries, and integrity controls' },
  { name: 'Power BI', desc: 'Business intelligence dashboards, metric KPIs, and visual analytics' },
  { name: 'OpenCV', desc: 'Computer vision, image processing, and visual neural network integration' },
  { name: 'Git & GitHub', desc: 'Version control, open source repos, and collaborative code management' },
  { name: 'C++', desc: 'Algorithmic logic, data structures, and foundational systems programming' },
];

export const ToolsRow: React.FC = () => {
  const [activeTool, setActiveTool] = useState<string | null>(null);

  return (
    <section
      className="max-w-[1440px] mx-auto px-8 lg:px-14 py-8 border-t border-[#DEDCD4] dark:border-[#22324A] transition-colors font-sans"
      id="skills"
    >
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.2 }}
        transition={{ duration: 0.5 }}
        className="flex flex-col md:flex-row md:items-center justify-between gap-6 text-sm"
      >
        {/* Eyebrow */}
        <div className="flex items-center space-x-3 shrink-0">
          <span className="w-6 h-[2px] bg-[#1764E8]"></span>
          <span className="text-xs uppercase font-bold tracking-[0.2em] text-[#1764E8]">
            TOOLS I WORK WITH
          </span>
        </div>

        {/* Tools Badges */}
        <div className="flex flex-wrap items-center gap-x-8 gap-y-3 text-[#58554F] dark:text-[#94A3B8] font-medium">
          {TOOLS.map((tool, idx) => (
            <motion.div
              key={tool.name}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: false, amount: 0.2 }}
              transition={{ duration: 0.35, delay: idx * 0.03 }}
              className="relative group"
            >
              <span
                onMouseEnter={() => setActiveTool(tool.name)}
                onMouseLeave={() => setActiveTool(null)}
                className="hover:text-[#1764E8] dark:hover:text-white cursor-pointer transition-colors"
              >
                {tool.name}
              </span>

              {/* Tooltip on hover */}
              {activeTool === tool.name && (
                <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-48 p-2 rounded-lg bg-[#141310] text-white text-[11px] leading-snug shadow-xl pointer-events-none z-30 text-center font-normal">
                  {tool.desc}
                </div>
              )}
            </motion.div>
          ))}
        </div>

        {/* Decorative Glyph */}
        <div className="hidden lg:block text-[#1C1B18] dark:text-white font-mono select-none">
          ✶
        </div>
      </motion.div>
    </section>
  );
};
