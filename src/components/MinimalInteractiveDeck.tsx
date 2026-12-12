import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  Terminal,
  Activity,
  Layers,
  Sparkles,
  ArrowRight,
  Code2,
  Database,
  Network,
  Cpu,
  Shield,
  CheckCircle2,
  ExternalLink,
} from 'lucide-react';

interface TechStackPill {
  name: string;
  category: string;
  icon: string;
}

const techStack: TechStackPill[] = [
  { name: 'Python', category: 'ML & Automation', icon: '🐍' },
  { name: 'Scikit-learn', category: 'Data Science', icon: '📈' },
  { name: 'Streamlit', category: 'Web Apps', icon: '⚡' },
  { name: 'React & TS', category: 'Frontend', icon: '⚛️' },
  { name: 'Kali Linux', category: 'Cyber Security', icon: '🐉' },
  { name: 'Computer Networks', category: 'Protocols & Routing', icon: '🖧' },
  { name: 'SQL & DBMS', category: 'Relational DB', icon: '🗄️' },
  { name: 'Git & GitHub', category: 'Version Control', icon: '🐙' },
];

interface MinimalInteractiveDeckProps {
  isDarkMode: boolean;
  onOpenChat?: () => void;
  onOpenResume?: () => void;
}

export const MinimalInteractiveDeck: React.FC<MinimalInteractiveDeckProps> = ({
  isDarkMode,
  onOpenChat,
  onOpenResume,
}) => {
  const [activeTab, setActiveTab] = useState<'stack' | 'terminal' | 'focus'>('stack');

  return (
    <div className="w-full max-w-xl mx-auto">
      {/* Editorial Minimalist Container */}
      <div className="relative rounded-2xl border border-[#DEDCD4] dark:border-[#22324A] bg-[#FAF8F3] dark:bg-[#0E1726] shadow-sm hover:shadow-md transition-all duration-300 overflow-hidden font-sans">
        {/* Subtle status indicator header */}
        <div className="px-6 py-4 border-b border-[#E8E5DD] dark:border-[#1E2C42] flex items-center justify-between">
          <div className="flex items-center space-x-2.5">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-xs uppercase font-bold tracking-[0.16em] text-[#141310] dark:text-white">
              System Console &amp; Tech Stack
            </span>
          </div>

          <div className="flex items-center space-x-1.5 bg-white dark:bg-[#152136] p-1 rounded-lg border border-[#E8E5DD] dark:border-[#22324A]">
            <button
              onClick={() => setActiveTab('stack')}
              className={`px-2.5 py-1 text-xs font-semibold rounded-md transition-all cursor-pointer ${
                activeTab === 'stack'
                  ? 'bg-[#1764E8] text-white shadow-2xs'
                  : 'text-[#58554F] dark:text-[#94A3B8] hover:text-[#1764E8] dark:hover:text-white'
              }`}
            >
              Stack
            </button>
            <button
              onClick={() => setActiveTab('terminal')}
              className={`px-2.5 py-1 text-xs font-semibold rounded-md transition-all cursor-pointer ${
                activeTab === 'terminal'
                  ? 'bg-[#1764E8] text-white shadow-2xs'
                  : 'text-[#58554F] dark:text-[#94A3B8] hover:text-[#1764E8] dark:hover:text-white'
              }`}
            >
              Console
            </button>
            <button
              onClick={() => setActiveTab('focus')}
              className={`px-2.5 py-1 text-xs font-semibold rounded-md transition-all cursor-pointer ${
                activeTab === 'focus'
                  ? 'bg-[#1764E8] text-white shadow-2xs'
                  : 'text-[#58554F] dark:text-[#94A3B8] hover:text-[#1764E8] dark:hover:text-white'
              }`}
            >
              Focus
            </button>
          </div>
        </div>

        {/* Tab 1: Clean Minimal Tech Stack Grid */}
        {activeTab === 'stack' && (
          <div className="p-6 space-y-5">
            <div>
              <p className="text-xs uppercase font-bold tracking-[0.15em] text-[#1764E8] dark:text-blue-400 mb-1">
                Active Core Toolkit
              </p>
              <h4 className="text-base font-serif font-medium text-[#141310] dark:text-white">
                Technologies applied in current projects &amp; academic research
              </h4>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              {techStack.map((item, idx) => (
                <div
                  key={idx}
                  className="flex items-center space-x-3 p-2.5 rounded-xl bg-white dark:bg-[#152136] border border-[#E8E5DD] dark:border-[#22324A] hover:border-[#1764E8] dark:hover:border-blue-400 transition-colors group cursor-default"
                >
                  <span className="text-lg group-hover:scale-110 transition-transform">{item.icon}</span>
                  <div className="min-w-0">
                    <span className="block text-xs font-semibold text-[#141310] dark:text-white truncate">
                      {item.name}
                    </span>
                    <span className="block text-[10px] text-[#7C7A73] dark:text-[#8E9BB0] truncate">
                      {item.category}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 2: Clean Developer Terminal */}
        {activeTab === 'terminal' && (
          <div className="p-6 font-mono text-xs space-y-3 bg-[#111827] text-slate-200">
            <div className="flex items-center justify-between text-[11px] text-slate-400 pb-2 border-b border-slate-800">
              <span className="flex items-center space-x-1.5">
                <Terminal className="w-3.5 h-3.5 text-emerald-400" />
                <span>nitish@m-univ:~/portfolio$</span>
              </span>
              <span className="text-emerald-400 text-[10px]">Active Session</span>
            </div>

            <div className="space-y-1.5 pt-1 text-[11px] leading-relaxed">
              <p className="text-emerald-400">
                $ nitish --skills --verbose
              </p>
              <p className="text-slate-300">
                &gt; BCA 2nd Year @ Mangalayatan University (Aligarh)
              </p>
              <p className="text-slate-300">
                &gt; Specializing in Data Science pipelines &amp; Machine Learning
              </p>
              <p className="text-slate-300">
                &gt; Cyber Security auditor (Bug Bounty / Vulnerability Assessment)
              </p>
              <p className="text-cyan-300">
                &gt; Top Project: Car Price Prediction (Random Forest Regressor)
              </p>
              <p className="text-cyan-300">
                &gt; Top Project: Sales Prediction Dashboard (Streamlit &amp; Regression)
              </p>
              <p className="text-amber-300">
                $ contact --email
              </p>
              <p className="text-slate-400">
                &gt; nk765435@gmail.com | github.com/Nitish-kumar9570
              </p>
            </div>
          </div>
        )}

        {/* Tab 3: Current Focus Areas */}
        {activeTab === 'focus' && (
          <div className="p-6 space-y-4">
            <div>
              <p className="text-xs uppercase font-bold tracking-[0.15em] text-[#1764E8] dark:text-blue-400 mb-1">
                2026 Core Objectives
              </p>
              <h4 className="text-base font-serif font-medium text-[#141310] dark:text-white">
                What I am currently engineering and exploring
              </h4>
            </div>

            <div className="space-y-2.5">
              <div className="p-3 rounded-xl bg-white dark:bg-[#152136] border border-[#E8E5DD] dark:border-[#22324A] flex items-start space-x-3">
                <span className="w-7 h-7 rounded-lg bg-blue-50 dark:bg-blue-900/40 text-[#1764E8] dark:text-blue-300 flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">
                  01
                </span>
                <div>
                  <h5 className="text-xs font-bold text-[#141310] dark:text-white">
                    Predictive Machine Learning Pipelines
                  </h5>
                  <p className="text-[11px] text-[#58554F] dark:text-[#94A3B8] mt-0.5 leading-relaxed">
                    Building practical regression and classification apps with Python, Scikit-learn, and Streamlit.
                  </p>
                </div>
              </div>

              <div className="p-3 rounded-xl bg-white dark:bg-[#152136] border border-[#E8E5DD] dark:border-[#22324A] flex items-start space-x-3">
                <span className="w-7 h-7 rounded-lg bg-emerald-50 dark:bg-emerald-900/40 text-emerald-600 dark:text-emerald-400 flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">
                  02
                </span>
                <div>
                  <h5 className="text-xs font-bold text-[#141310] dark:text-white">
                    Network Architecture &amp; Security Audits
                  </h5>
                  <p className="text-[11px] text-[#58554F] dark:text-[#94A3B8] mt-0.5 leading-relaxed">
                    Analyzing network protocols, routing fundamentals, and conducting security vulnerability assessments.
                  </p>
                </div>
              </div>

              <div className="p-3 rounded-xl bg-white dark:bg-[#152136] border border-[#E8E5DD] dark:border-[#22324A] flex items-start space-x-3">
                <span className="w-7 h-7 rounded-lg bg-purple-50 dark:bg-purple-900/40 text-purple-600 dark:text-purple-400 flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">
                  03
                </span>
                <div>
                  <h5 className="text-xs font-bold text-[#141310] dark:text-white">
                    Full-Stack Web Systems &amp; Modern UI
                  </h5>
                  <p className="text-[11px] text-[#58554F] dark:text-[#94A3B8] mt-0.5 leading-relaxed">
                    Crafting clean, responsive web experiences with React, TypeScript, and clean architecture.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Minimal Footer Row */}
        <div className="px-6 py-3.5 bg-[#F4F1EA] dark:bg-[#0B1320] border-t border-[#E8E5DD] dark:border-[#1E2C42] flex items-center justify-between text-xs text-[#58554F] dark:text-[#94A3B8]">
          <div className="flex items-center space-x-2">
            <span className="font-semibold text-[#141310] dark:text-white">Nitish Kumar</span>
            <span>·</span>
            <span>Mangalayatan University</span>
          </div>

          <a
            href="#selected-work"
            className="inline-flex items-center text-[#1764E8] dark:text-blue-400 font-semibold hover:underline"
          >
            <span>View Projects</span>
            <ArrowRight className="w-3.5 h-3.5 ml-1" />
          </a>
        </div>
      </div>
    </div>
  );
};
