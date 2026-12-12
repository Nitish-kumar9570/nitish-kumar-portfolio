import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  FileText,
  Download,
  Eye,
  CheckCircle2,
  Sparkles,
  ShieldCheck,
  Terminal,
  Database,
  Briefcase,
  GraduationCap,
  Award,
  ExternalLink,
  Copy,
  Check,
  Zap,
} from 'lucide-react';
import { downloadResumePdf } from '../lib/resumeStorage.ts';

interface RecruiterSummaryCardProps {
  isDarkMode: boolean;
  onOpenResume?: () => void;
  onOpenChat?: () => void;
}

export const RecruiterSummaryCard: React.FC<RecruiterSummaryCardProps> = ({
  isDarkMode,
  onOpenResume,
  onOpenChat,
}) => {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText('nk765435@gmail.com');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const atsKeywords = [
    'Python',
    'Machine Learning',
    'Scikit-learn',
    'Streamlit',
    'Cyber Security',
    'Bug Bounty',
    'Kali Linux',
    'Computer Networks',
    'React & TypeScript',
    'SQL / DBMS',
  ];

  return (
    <div className="w-full max-w-xl mx-auto">
      {/* Outer Executive Frame */}
      <div className="relative rounded-2xl border border-slate-200/80 dark:border-slate-800 bg-white/95 dark:bg-[#0c1424]/95 shadow-xl hover:shadow-2xl transition-all duration-300 backdrop-blur-md overflow-hidden">
        {/* Top Accent Gradient Bar */}
        <div className="h-1.5 w-full bg-gradient-to-r from-blue-600 via-indigo-600 to-sky-400" />

        {/* Card Header: ATS Verified & Status */}
        <div className="p-5 sm:p-6 pb-4 border-b border-slate-100 dark:border-slate-800/80">
          <div className="flex items-start justify-between gap-3">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-bold uppercase tracking-wider bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800/60">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  Available for Hire / Internships
                </span>
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800/60">
                  <ShieldCheck className="w-3 h-3 text-blue-600 dark:text-blue-400" />
                  ATS-Parsed 98%
                </span>
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                Recruiter & Hiring Snapshot
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Targeting: Software Developer • ML Engineer • Cyber Security Analyst
              </p>
            </div>

            {/* Quick 1-Click Resume Download */}
            <button
              onClick={() => downloadResumePdf()}
              title="Instant Download ATS Resume (PDF)"
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 active:scale-95 text-white text-xs font-semibold shadow-sm transition-all cursor-pointer shrink-0"
            >
              <Download className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Download CV</span>
              <span className="sm:hidden">CV</span>
            </button>
          </div>
        </div>

        {/* Candidate Stats Metrics Bar */}
        <div className="grid grid-cols-3 divide-x divide-slate-100 dark:divide-slate-800 bg-slate-50/70 dark:bg-[#080e1c]/60 border-b border-slate-100 dark:border-slate-800 text-center py-2.5">
          <div className="px-2">
            <span className="block text-xs font-semibold text-slate-500 dark:text-slate-400">Education</span>
            <span className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white">BCA (2024-Present)</span>
          </div>
          <div className="px-2">
            <span className="block text-xs font-semibold text-slate-500 dark:text-slate-400">Core Domain</span>
            <span className="text-xs sm:text-sm font-bold text-blue-600 dark:text-blue-400">Data Science & ML</span>
          </div>
          <div className="px-2">
            <span className="block text-xs font-semibold text-slate-500 dark:text-slate-400">Secondary</span>
            <span className="text-xs sm:text-sm font-bold text-emerald-600 dark:text-emerald-400">Cyber Security</span>
          </div>
        </div>

        {/* Card Body: Highlights & Keywords */}
        <div className="p-5 sm:p-6 space-y-4">
          {/* Key Competencies Matrix */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs font-semibold text-slate-700 dark:text-slate-300">
              <span className="flex items-center gap-1.5">
                <Terminal className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
                ATS Highlighted Keywords & Skills
              </span>
              <span className="text-[11px] text-slate-400 dark:text-slate-500">Tech Stack Match</span>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {atsKeywords.map((kw, i) => (
                <span
                  key={i}
                  className="px-2.5 py-1 text-xs font-medium rounded-lg bg-slate-100 dark:bg-slate-800/90 text-slate-800 dark:text-slate-200 border border-slate-200/60 dark:border-slate-700/60 hover:border-blue-400 dark:hover:border-blue-500 transition-colors"
                >
                  {kw}
                </span>
              ))}
            </div>
          </div>

          {/* Key Verified Projects for HR / ATS */}
          <div className="space-y-2 pt-1">
            <span className="flex items-center gap-1.5 text-xs font-semibold text-slate-700 dark:text-slate-300">
              <Briefcase className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
              Production & Research Deliverables
            </span>

            <div className="space-y-2">
              <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-[#121c2e] border border-slate-200/60 dark:border-slate-800/80 flex items-start justify-between gap-3">
                <div className="space-y-0.5">
                  <div className="flex items-center gap-1.5">
                    <span className="font-semibold text-xs text-slate-900 dark:text-white">
                      Car Price Prediction App
                    </span>
                    <span className="text-[10px] px-1.5 py-0.2 rounded bg-blue-100 dark:bg-blue-900/60 text-blue-700 dark:text-blue-300 font-medium">
                      ML • Random Forest
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
                    Trained regression model with Scikit-learn + interactive Streamlit UI predicting automobile values.
                  </p>
                </div>
              </div>

              <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-[#121c2e] border border-slate-200/60 dark:border-slate-800/80 flex items-start justify-between gap-3">
                <div className="space-y-0.5">
                  <div className="flex items-center gap-1.5">
                    <span className="font-semibold text-xs text-slate-900 dark:text-white">
                      Sales Prediction Dashboard
                    </span>
                    <span className="text-[10px] px-1.5 py-0.2 rounded bg-emerald-100 dark:bg-emerald-900/60 text-emerald-700 dark:text-emerald-300 font-medium">
                      Analytics • Regression
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
                    Multi-channel marketing revenue forecasting with feature correlation and trend visualizer.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Verified Certifications Pill Row */}
          <div className="pt-1 flex items-center justify-between text-[11px] text-slate-600 dark:text-slate-400 bg-slate-50/80 dark:bg-[#0e1729]/70 p-2.5 rounded-xl border border-slate-200/50 dark:border-slate-800/70">
            <div className="flex items-center gap-1.5">
              <Award className="w-4 h-4 text-amber-500 shrink-0" />
              <span>Certified: <strong>Skill India Cyber Security</strong> & <strong>GenAI (2026)</strong></span>
            </div>
            <a
              href="#credentials"
              className="text-blue-600 dark:text-blue-400 hover:underline font-semibold flex items-center gap-0.5"
            >
              Verify <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>

        {/* Card Footer: Action Hub for Recruiters & HR */}
        <div className="p-4 sm:p-5 bg-slate-50 dark:bg-[#091120] border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            {onOpenResume && (
              <button
                onClick={onOpenResume}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs font-semibold text-slate-800 dark:text-slate-200 hover:border-blue-600 hover:text-blue-600 dark:hover:text-blue-400 transition-all cursor-pointer shadow-xs"
              >
                <Eye className="w-3.5 h-3.5" />
                <span>Full Tech Resume</span>
              </button>
            )}

            <button
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700/70 bg-white dark:bg-slate-800 text-xs font-medium text-slate-700 dark:text-slate-300 hover:border-slate-400 transition-all cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-600" />
                  <span className="text-emerald-600 font-semibold">Email Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>Copy HR Email</span>
                </>
              )}
            </button>
          </div>

          {onOpenChat && (
            <button
              onClick={onOpenChat}
              className="inline-flex items-center gap-1 text-xs font-semibold text-blue-600 dark:text-blue-400 hover:underline cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
              <span>Ask AI Chatbot</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
