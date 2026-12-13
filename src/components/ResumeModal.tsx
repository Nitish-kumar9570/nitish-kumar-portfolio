import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  X,
  Download,
  Printer,
  FileText,
  ExternalLink,
  Copy,
  Check,
  ZoomIn,
  ZoomOut,
  RotateCcw,
  ShieldCheck,
  GraduationCap,
  Briefcase,
  Award,
  Terminal,
  Code2,
  Network,
  Database,
  Mail,
  Phone,
  MapPin,
  Github,
  Linkedin,
  FileCode2,
  CheckCircle2,
} from 'lucide-react';
import {
  getAttachedResumePdf,
  getActiveResumePdfDataUrl,
  downloadResumePdf,
  AttachedResumePdf,
} from '../lib/resumeStorage.ts';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({
  isOpen,
  onClose,
}) => {
  const [activeTab, setActiveTab] = useState<'website' | 'interactive' | 'ats' | 'pdf'>('website');
  const [attachedPdf, setAttachedPdf] = useState<AttachedResumePdf | null>(null);
  const [pdfDataUrl, setPdfDataUrl] = useState<string>('');
  const [copiedField, setCopiedField] = useState<string>('');
  const [zoomLevel, setZoomLevel] = useState<number>(100); // 85 to 125%

  const resumePrintRef = useRef<HTMLDivElement>(null);
  const resumeIframeRef = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    if (isOpen) {
      const stored = getAttachedResumePdf();
      setAttachedPdf(stored);
      try {
        const url = getActiveResumePdfDataUrl(stored);
        setPdfDataUrl(url);
      } catch (e) {
        console.error('Error generating PDF data url:', e);
        setPdfDataUrl('/Nitish_Kumar_Resume.pdf');
      }
      // Reset zoom and set default to live resume website
      setZoomLevel(100);
      setActiveTab('website');
    }
  }, [isOpen]);

  // Keyboard accessibility: Close on Escape key
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleCopy = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(label);
    setTimeout(() => setCopiedField(''), 2500);
  };

  const handleDownload = () => {
    downloadResumePdf(attachedPdf);
  };

  const handlePrint = () => {
    if (activeTab === 'website' && resumeIframeRef.current?.contentWindow) {
      resumeIframeRef.current.contentWindow.focus();
      resumeIframeRef.current.contentWindow.print();
      return;
    }
    if (activeTab === 'pdf') {
      downloadResumePdf(attachedPdf);
      return;
    }
    window.print();
  };

  const handleZoomIn = () => setZoomLevel((prev) => Math.min(prev + 10, 130));
  const handleZoomOut = () => setZoomLevel((prev) => Math.max(prev - 10, 75));
  const handleZoomReset = () => setZoomLevel(100);

  const atsFormattedText = `===================================================================
NITISH KUMAR — CURRICULUM VITAE
Aligarh, Uttar Pradesh / Patna, Bihar, India
Phone: +91 9570170283 | Email: nk765435@gmail.com
LinkedIn: linkedin.com/in/nitishkumar7654 | GitHub: github.com/Nitish-kumar9570
Unstop: unstop.com/u/nitiskum77560
===================================================================

PROFESSIONAL PROFILE
Analytical and detail-oriented Bachelor of Computer Applications (BCA) undergraduate at Mangalayatan University with a core focus on Data Analysis and Computer Networking, complemented by Cyber Security fundamentals. Skilled in Python, SQL, Pandas, NumPy, Power BI, and Scikit-learn for data cleaning, Exploratory Data Analysis (EDA), KPI visualization, and predictive modeling. Grounded in TCP/IP protocols, the OSI model, routing fundamentals, network defense, and Linux environments (Kali Linux, Parrot OS), with part-time experience building practical web utilities.

EDUCATION
• Mangalayatan University, Aligarh, UP (2024 – Present)
  Bachelor of Computer Applications (BCA) — Final Year
  Key Coursework: Data Analysis, Computer Networking (TCP/IP, OSI Model, Routing), Relational DBMS (SQL), Data Structures & Algorithms, Operating Systems.

• Bihar School Examination Board (BSEB), Patna (2021 – 2023)
  Higher Secondary Certificate (12th Intermediate) — PCM Stream (Physics, Chemistry, Mathematics)

• Bihar School Examination Board (BSEB), Patna (2020 – 2021)
  Secondary School Certificate (10th Matriculation)

TECHNICAL SKILLS
• Data Analysis & Visualization: Python (Proficient), Pandas, NumPy, Power BI, SQL (DBMS), Exploratory Data Analysis (EDA), Matplotlib, Seaborn, Scikit-Learn
• Computer Networking & Security: TCP/IP & OSI Model, Subnetting & Routing, Network Protocols, Network Defense, Kali Linux, Parrot OS, Vulnerability Assessment, Threat Analysis
• Programming & Systems: Python, SQL, C++, JavaScript, HTML5/CSS3, Linux/Bash, Git & GitHub
• Tools & Side Utilities: Streamlit, Jupyter Notebook, MS Excel, VS Code, OpenCV, Next.js/React (Part-Time)

TECHNICAL PROJECTS
1. Sales Prediction & Marketing Analytics Dashboard (2026)
   Technologies: Python, Pandas, Linear Regression, Scikit-learn, Streamlit, Matplotlib, Seaborn
   • Analyzed multi-channel advertising and sales datasets through structured Exploratory Data Analysis (EDA) using Pandas, Matplotlib, and Seaborn to uncover key revenue drivers.
   • Built and trained a Linear Regression forecasting model in Scikit-learn to evaluate marketing ROI and predict future sales performance.
   • Deployed an interactive Streamlit analytics dashboard enabling real-time scenario analysis and data-backed marketing insights.

2. Car Price Prediction System (2026)
   Technologies: Python, Pandas, NumPy, Random Forest, Scikit-learn, Streamlit
   • Processed and cleaned historical automobile datasets using Pandas and NumPy, applying categorical encoding and feature engineering across age, mileage, fuel type, and transmission.
   • Trained and optimized a Random Forest Regressor in Scikit-learn to estimate used car resale valuations with reliable predictive accuracy.
   • Published an interactive Streamlit Cloud web app delivering instant, data-driven vehicle price estimations.

3. Cafe Management System (2025)
   Technologies: Python, CLI Application, Data Structures, Billing Logic
   • Built a terminal-based restaurant ordering and billing automation system using dynamic dictionary structures, multi-item cart workflows, strict input validation, and percentage-based discount invoicing.

4. OmniCraft — All-in-One Digital Utility Studio (Side Project) (2026)
   Technologies: Next.js, TypeScript, Tailwind CSS, Supabase, PDF-Lib
   Live: https://omni-craft-all-in-one-tool.vercel.app/
   • Created a privacy-focused web utility platform hosting 239+ browser-local tools (PDF, image, converters, calculators, developer & security utilities) with instant ⌘K search and zero server uploads.

CERTIFICATIONS
• Cyber Security — Skill India (NSDC) (2025)
• Certificate in Cyber Security Fundamentals — Grant Thornton Bharat (LearningGT) (April 2026)
• Marketing Automation E-learning Programme — Grant Thornton Bharat (LearningGT) (March 2026)
• Generative AI for Business E-learning Programme — Grant Thornton Bharat (LearningGT) (2026)
• Introduction to Artificial Intelligence — Simplilearn (2025)

LANGUAGES & COMPETENCIES
• Languages: English (Professional Proficiency), Hindi (Native / Bilingual)
• Core Competencies: Data Analysis & EDA, Power BI & Reporting, TCP/IP & OSI Networking, Network Defense & Linux Security
===================================================================`;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-black/80 backdrop-blur-md font-sans overflow-hidden print:p-0 print:bg-white print:static">
        
        {/* Print Stylesheet Hook */}
        <style dangerouslySetInnerHTML={{ __html: `
          @media print {
            body * {
              visibility: hidden;
            }
            #printable-resume, #printable-resume * {
              visibility: visible;
            }
            #printable-resume {
              position: absolute;
              left: 0;
              top: 0;
              width: 100%;
              margin: 0;
              padding: 0;
              box-shadow: none !important;
              border: none !important;
              background: white !important;
              color: black !important;
            }
            .no-print {
              display: none !important;
            }
          }
        `}} />

        {/* Modal Window Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          transition={{ duration: 0.2 }}
          className="bg-[#FAF9F5] dark:bg-[#0D1525] border border-[#E4E0D5] dark:border-[#1E2D44] rounded-2xl max-w-5xl w-full h-[95vh] flex flex-col shadow-2xl overflow-hidden print:border-none print:shadow-none print:h-auto print:max-w-none"
        >
          {/* ================= TOP MODERN CONTROL BAR ================= */}
          <div className="no-print p-3 sm:p-4 bg-white dark:bg-[#131D30] border-b border-[#E4E0D5] dark:border-[#1E2D44] flex flex-col md:flex-row md:items-center justify-between gap-3 shrink-0 shadow-xs">
            
            {/* Left: Applicant Identification & Status */}
            <div className="flex items-center space-x-3.5">
              <div className="w-10 h-10 rounded-xl bg-linear-to-br from-[#1764E8] to-[#0D44A6] text-white flex items-center justify-center shadow-sm shrink-0">
                <FileText className="w-5 h-5" />
              </div>
              <div>
                <div className="flex items-center space-x-2 flex-wrap">
                  <h3 className="text-base font-bold text-[#1C1B18] dark:text-white tracking-tight">
                    Nitish Kumar
                  </h3>
                  <span className="text-[11px] font-semibold text-[#1764E8] dark:text-blue-400 bg-blue-50 dark:bg-blue-950/60 px-2.5 py-0.5 rounded-full border border-blue-200 dark:border-blue-800/60">
                    Official LaTeX CV
                  </span>
                  <span className="hidden sm:inline-flex items-center space-x-1 text-[11px] font-medium text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60 px-2 py-0.5 rounded-full border border-emerald-200 dark:border-emerald-800/60">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    <span>Open to Roles (2026)</span>
                  </span>
                </div>
                <p className="text-xs text-[#737067] dark:text-[#8E9CB2] mt-0.5">
                  BCA Final Year · Data Analysis &amp; Computer Networking · Mangalayatan University
                </p>
              </div>
            </div>

            {/* Right: Controls & Actions */}
            <div className="flex items-center flex-wrap gap-2">
              
              {/* Tab Switcher: Website vs Sheet vs ATS vs PDF View */}
              <div className="flex items-center p-1 rounded-xl bg-[#F0EDE4] dark:bg-[#090F1C] border border-[#DDD9CE] dark:border-[#1A263B] text-xs font-semibold">
                <button
                  onClick={() => setActiveTab('website')}
                  className={`px-3 py-1.5 rounded-lg transition-all flex items-center space-x-1.5 cursor-pointer ${
                    activeTab === 'website'
                      ? 'bg-white dark:bg-[#1A263D] text-[#1764E8] dark:text-blue-400 shadow-xs'
                      : 'text-[#6C6A64] dark:text-[#8E9BB0] hover:text-[#1C1B18] dark:hover:text-white'
                  }`}
                  title="Live Resume Website"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>Resume Website</span>
                </button>

                <button
                  onClick={() => setActiveTab('interactive')}
                  className={`px-3 py-1.5 rounded-lg transition-all flex items-center space-x-1.5 cursor-pointer ${
                    activeTab === 'interactive'
                      ? 'bg-white dark:bg-[#1A263D] text-[#1764E8] dark:text-blue-400 shadow-xs'
                      : 'text-[#6C6A64] dark:text-[#8E9BB0] hover:text-[#1C1B18] dark:hover:text-white'
                  }`}
                  title="Interactive Typographic Resume View"
                >
                  <FileText className="w-3.5 h-3.5" />
                  <span>Sheet View</span>
                </button>

                <button
                  onClick={() => setActiveTab('ats')}
                  className={`px-3 py-1.5 rounded-lg transition-all flex items-center space-x-1.5 cursor-pointer ${
                    activeTab === 'ats'
                      ? 'bg-white dark:bg-[#1A263D] text-[#1764E8] dark:text-blue-400 shadow-xs'
                      : 'text-[#6C6A64] dark:text-[#8E9BB0] hover:text-[#1C1B18] dark:hover:text-white'
                  }`}
                  title="Plain Text for ATS Recruitment Portals"
                >
                  <FileCode2 className="w-3.5 h-3.5" />
                  <span>ATS Text</span>
                </button>

                <button
                  onClick={() => setActiveTab('pdf')}
                  className={`px-3 py-1.5 rounded-lg transition-all flex items-center space-x-1.5 cursor-pointer ${
                    activeTab === 'pdf'
                      ? 'bg-white dark:bg-[#1A263D] text-[#1764E8] dark:text-blue-400 shadow-xs'
                      : 'text-[#6C6A64] dark:text-[#8E9BB0] hover:text-[#1C1B18] dark:hover:text-white'
                  }`}
                  title="Native PDF Preview Document"
                >
                  <FileText className="w-3.5 h-3.5" />
                  <span>PDF Document</span>
                </button>
              </div>

              {/* Zoom Controls (Interactive Mode only) */}
              {activeTab === 'interactive' && (
                <div className="hidden lg:flex items-center space-x-1 px-1.5 py-1 rounded-xl bg-[#F0EDE4] dark:bg-[#090F1C] border border-[#DDD9CE] dark:border-[#1A263B] text-xs">
                  <button
                    onClick={handleZoomOut}
                    disabled={zoomLevel <= 75}
                    className="p-1 rounded-md hover:bg-white dark:hover:bg-[#1A263D] text-[#6C6A64] dark:text-[#8E9BB0] disabled:opacity-40 cursor-pointer"
                    title="Zoom Out"
                  >
                    <ZoomOut className="w-3.5 h-3.5" />
                  </button>
                  <span className="w-10 text-center text-[11px] font-mono font-semibold text-[#1C1B18] dark:text-white">
                    {zoomLevel}%
                  </span>
                  <button
                    onClick={handleZoomIn}
                    disabled={zoomLevel >= 130}
                    className="p-1 rounded-md hover:bg-white dark:hover:bg-[#1A263D] text-[#6C6A64] dark:text-[#8E9BB0] disabled:opacity-40 cursor-pointer"
                    title="Zoom In"
                  >
                    <ZoomIn className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={handleZoomReset}
                    className="p-1 rounded-md hover:bg-white dark:hover:bg-[#1A263D] text-[#6C6A64] dark:text-[#8E9BB0] cursor-pointer"
                    title="Reset Zoom"
                  >
                    <RotateCcw className="w-3 h-3" />
                  </button>
                </div>
              )}

              {/* Download PDF Button */}
              <button
                onClick={handleDownload}
                className="px-3.5 py-1.5 rounded-xl bg-[#1764E8] hover:bg-[#1150C2] text-white text-xs font-semibold flex items-center space-x-1.5 shadow-sm active:scale-95 transition-all cursor-pointer"
                title="Download official PDF copy"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download PDF</span>
              </button>

              {/* Standalone Website Link (Same Tab) */}
              <a
                href="/resume/"
                className="hidden sm:inline-flex items-center space-x-1.5 p-2 sm:px-3 sm:py-1.5 rounded-xl border border-[#DDD9CE] dark:border-[#1E2D44] bg-white dark:bg-[#131D30] text-[#1C1B18] dark:text-white hover:bg-[#F2EFE8] dark:hover:bg-[#1B2942] text-xs font-semibold transition-colors"
                title="Go to standalone resume website (/resume)"
              >
                <span>Full Page View</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>

              {/* Print Button */}
              <button
                onClick={handlePrint}
                className="p-2 sm:px-3 sm:py-1.5 rounded-xl border border-[#DDD9CE] dark:border-[#1E2D44] bg-white dark:bg-[#131D30] text-[#1C1B18] dark:text-white hover:bg-[#F2EFE8] dark:hover:bg-[#1B2942] text-xs font-semibold flex items-center space-x-1.5 transition-colors cursor-pointer"
                title="Print or Save as PDF"
              >
                <Printer className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Print</span>
              </button>

              {/* Close Button */}
              <button
                onClick={onClose}
                className="p-2 rounded-xl text-[#737067] dark:text-[#8E9CB2] hover:bg-[#EAE6DB] dark:hover:bg-[#1B2942] hover:text-black dark:hover:text-white transition-colors cursor-pointer"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Copy Notification Toast */}
          {copiedField && (
            <div className="no-print px-4 py-2 bg-emerald-50 dark:bg-emerald-950/80 border-b border-emerald-200 dark:border-emerald-800 text-xs font-semibold text-emerald-800 dark:text-emerald-200 flex items-center space-x-2 animate-in fade-in">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>Copied {copiedField} to clipboard!</span>
            </div>
          )}

          {/* ================= MODAL BODY / SCROLL AREA ================= */}
          <div className="flex-1 overflow-y-auto bg-[#ECE8DE] dark:bg-[#070D18] p-3 sm:p-6 lg:p-8 flex justify-center print:p-0 print:bg-white">
            
            {/* TAB 0: LIVE RESUME WEBSITE (/resume) */}
            {activeTab === 'website' && (
              <div className="w-full max-w-[880px] h-full flex flex-col bg-white dark:bg-[#0D1525] rounded-xl overflow-hidden shadow-2xl border border-[#D5D0C3] dark:border-[#1E2E48]">
                <div className="p-3 bg-[#F8FAFC] dark:bg-[#131D30] border-b border-[#E2E8F0] dark:border-[#1E2E48] flex items-center justify-between text-xs">
                  <div className="flex items-center space-x-2">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                    <span className="font-semibold text-[#1C1B18] dark:text-white">
                      Live Resume Website (/resume)
                    </span>
                    <span className="hidden sm:inline text-[#7C7A73] dark:text-[#8E9BB0]">
                      — Edit resume anytime in /resume folder
                    </span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <a
                      href="/Nitish_Kumar_Resume.pdf?v=20260414"
                      download="Nitish_Kumar_Resume.pdf"
                      className="px-2.5 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-semibold flex items-center space-x-1"
                    >
                      <Download className="w-3 h-3" />
                      <span>Download PDF</span>
                    </a>
                    <a
                      href="/resume/"
                      className="px-3 py-1 rounded-lg bg-[#1764E8] text-white font-semibold flex items-center space-x-1 hover:bg-[#1150C2]"
                      title="Open full page resume in this tab"
                    >
                      <span>Full Page</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </div>
                <div className="flex-1 w-full min-h-[620px] h-[78vh]">
                  <iframe
                    ref={resumeIframeRef}
                    src="/resume"
                    title="Nitish Kumar — Professional Resume Website"
                    className="w-full h-full border-0"
                  />
                </div>
              </div>
            )}

            {/* TAB 1: INTERACTIVE DOCUMENT SHEET */}
            {activeTab === 'interactive' && (
              <div
                style={{ transform: `scale(${zoomLevel / 100})`, transformOrigin: 'top center' }}
                className="transition-transform duration-200 w-full flex justify-center"
              >
                <div
                  id="printable-resume"
                  ref={resumePrintRef}
                  className="bg-white dark:bg-[#0F1728] border border-[#D5D0C3] dark:border-[#1E2E48] rounded-xl shadow-xl w-full max-w-[800px] p-6 sm:p-10 text-[#2D3748] dark:text-[#CBD5E1] text-[13px] leading-relaxed transition-colors space-y-5"
                >
                  {/* RESUME HEADER */}
                  <header className="text-center pb-2 border-b border-[#E2E8F0] dark:border-[#1E2E48] space-y-2">
                    <div className="flex items-center justify-center space-x-3">
                      <h1 className="text-2xl sm:text-3xl font-extrabold uppercase tracking-tight text-[#0F172A] dark:text-white font-sans">
                        NITISH KUMAR
                      </h1>
                    </div>

                    {/* Quick Contacts with Click-to-Copy */}
                    <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 text-xs text-[#475569] dark:text-[#94A3B8]">
                      
                      {/* Phone */}
                      <button
                        onClick={() => handleCopy('+919570170283', 'Phone Number')}
                        className="inline-flex items-center space-x-1 hover:text-[#1764E8] dark:hover:text-blue-400 hover:underline cursor-pointer transition-colors"
                        title="Click to copy Phone"
                      >
                        <Phone className="w-3.5 h-3.5 text-[#1764E8] dark:text-blue-400" />
                        <span>+91 9570170283</span>
                      </button>

                      <span className="text-[#CBD5E1] dark:text-[#334155]">|</span>

                      {/* Email */}
                      <button
                        onClick={() => handleCopy('nk765435@gmail.com', 'Email Address')}
                        className="inline-flex items-center space-x-1 hover:text-[#1764E8] dark:hover:text-blue-400 hover:underline cursor-pointer transition-colors"
                        title="Click to copy Email"
                      >
                        <Mail className="w-3.5 h-3.5 text-[#1764E8] dark:text-blue-400" />
                        <span>nk765435@gmail.com</span>
                      </button>

                      <span className="text-[#CBD5E1] dark:text-[#334155]">|</span>

                      {/* LinkedIn */}
                      <a
                        href="https://www.linkedin.com/in/nitishkumar7654/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center space-x-1 text-[#1764E8] dark:text-blue-400 hover:underline transition-colors"
                      >
                        <Linkedin className="w-3.5 h-3.5" />
                        <span>linkedin.com/in/nitishkumar7654</span>
                      </a>

                      <span className="text-[#CBD5E1] dark:text-[#334155]">|</span>

                      {/* GitHub */}
                      <a
                        href="https://github.com/Nitish-kumar9570"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center space-x-1 text-[#1764E8] dark:text-blue-400 hover:underline transition-colors"
                      >
                        <Github className="w-3.5 h-3.5" />
                        <span>github.com/Nitish-kumar9570</span>
                      </a>
                    </div>

                    <div className="flex items-center justify-center space-x-1.5 text-xs text-[#64748B] dark:text-[#8E9CB2]">
                      <MapPin className="w-3.5 h-3.5 text-[#94A3B8]" />
                      <span>Aligarh, Uttar Pradesh / Patna, Bihar, India</span>
                      <span>•</span>
                      <span className="font-semibold text-emerald-600 dark:text-emerald-400">
                        Available for Internships & Projects
                      </span>
                    </div>
                  </header>

                  {/* 1. PROFESSIONAL SUMMARY */}
                  <section className="space-y-1.5">
                    <div className="flex items-center justify-between border-b-[1.5px] border-[#0F172A] dark:border-white pb-0.5">
                      <h2 className="text-xs font-extrabold uppercase tracking-widest text-[#0F172A] dark:text-white">
                        Professional Profile
                      </h2>
                      <span className="text-[10px] text-[#64748B] dark:text-[#8E9BB0] font-mono">
                        DATA ANALYSIS · COMPUTER NETWORKING
                      </span>
                    </div>
                    <p className="text-[12.5px] text-[#334155] dark:text-[#94A3B8] leading-relaxed text-justify">
                      Analytical and detail-oriented Bachelor of Computer Applications (BCA) undergraduate at Mangalayatan University with a core focus on Data Analysis and Computer Networking, complemented by Cyber Security fundamentals. Skilled in Python, SQL, Pandas, NumPy, Power BI, and Scikit-learn for data cleaning, Exploratory Data Analysis (EDA), KPI visualization, and predictive modeling. Grounded in TCP/IP protocols, the OSI model, routing fundamentals, network defense, and Linux environments (Kali Linux, Parrot OS), with part-time experience building practical web utilities.
                    </p>
                  </section>

                  {/* 2. EDUCATION */}
                  <section className="space-y-3">
                    <div className="flex items-center justify-between border-b-[1.5px] border-[#0F172A] dark:border-white pb-0.5">
                      <h2 className="text-xs font-extrabold uppercase tracking-widest text-[#0F172A] dark:text-white flex items-center space-x-1.5">
                        <GraduationCap className="w-3.5 h-3.5 text-[#1764E8] dark:text-blue-400" />
                        <span>Education</span>
                      </h2>
                      <span className="text-[10px] text-[#64748B] dark:text-[#8E9BB0] font-mono">
                        2020 – PRESENT
                      </span>
                    </div>

                    {/* Degree */}
                    <article className="space-y-1">
                      <div className="flex justify-between items-baseline font-bold text-[#0F172A] dark:text-white text-[13px]">
                        <span className="flex items-center space-x-2">
                          <span>Mangalayatan University</span>
                          <span className="text-[11px] font-normal text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/40 px-2 py-0.2 rounded border border-blue-200 dark:border-blue-900/50">
                            Final Year Student
                          </span>
                        </span>
                        <span className="font-semibold text-xs text-[#475569] dark:text-[#94A3B8]">
                          2024 – Present
                        </span>
                      </div>
                      <div className="flex justify-between items-baseline text-xs italic text-[#475569] dark:text-[#94A3B8]">
                        <span>Bachelor of Computer Applications (BCA)</span>
                        <span>Aligarh, Uttar Pradesh</span>
                      </div>
                      <ul className="list-disc list-inside text-xs space-y-1 text-[#334155] dark:text-[#94A3B8] ml-1">
                        <li>
                          Core coursework in <strong className="font-semibold text-[#0F172A] dark:text-white">Data Analysis, Computer Networking (TCP/IP, OSI Model, Routing), Relational DBMS (SQL), Data Structures &amp; Algorithms, and Operating Systems</strong>.
                        </li>
                        <li>
                          Building practical <strong className="font-semibold text-[#0F172A] dark:text-white">data analysis, EDA, and predictive modeling workflows</strong> using Python, Pandas, NumPy, Matplotlib, Seaborn, Scikit-learn, and Streamlit.
                        </li>
                        <li>
                          Practicing <strong className="font-semibold text-[#0F172A] dark:text-white">network protocol analysis, network defense, and vulnerability assessment</strong> in <strong className="font-semibold text-[#0F172A] dark:text-white">Kali Linux and Parrot OS</strong> environments.
                        </li>
                      </ul>
                    </article>

                    {/* 12th Intermediate */}
                    <article className="space-y-1 pt-1">
                      <div className="flex justify-between items-baseline font-bold text-[#0F172A] dark:text-white text-[13px]">
                        <span>Bihar School Examination Board (BSEB)</span>
                        <span className="font-semibold text-xs text-[#475569] dark:text-[#94A3B8]">
                          2021 – 2023
                        </span>
                      </div>
                      <div className="flex justify-between items-baseline text-xs italic text-[#475569] dark:text-[#94A3B8]">
                        <span>12th Intermediate (PCM Stream: Physics, Chemistry, Mathematics)</span>
                        <span>Patna, Bihar</span>
                      </div>
                      <ul className="list-disc list-inside text-xs space-y-0.5 text-[#334155] dark:text-[#94A3B8] ml-1">
                        <li>
                          Graduated with focus in Mathematics, Physics, and Chemistry, developing strong quantitative reasoning, probability, and analytical problem-solving skills.
                        </li>
                      </ul>
                    </article>

                    {/* 10th Matriculation */}
                    <article className="space-y-0.5 pt-1">
                      <div className="flex justify-between items-baseline font-bold text-[#0F172A] dark:text-white text-[13px]">
                        <span>Bihar School Examination Board (BSEB)</span>
                        <span className="font-semibold text-xs text-[#475569] dark:text-[#94A3B8]">
                          2020 – 2021
                        </span>
                      </div>
                      <div className="flex justify-between items-baseline text-xs italic text-[#475569] dark:text-[#94A3B8]">
                        <span>10th High School Matriculation</span>
                        <span>Patna, Bihar</span>
                      </div>
                    </article>
                  </section>

                  {/* 3. TECHNICAL SKILLS */}
                  <section className="space-y-2.5">
                    <div className="flex items-center justify-between border-b-[1.5px] border-[#0F172A] dark:border-white pb-0.5">
                      <h2 className="text-xs font-extrabold uppercase tracking-widest text-[#0F172A] dark:text-white flex items-center space-x-1.5">
                        <Terminal className="w-3.5 h-3.5 text-[#1764E8] dark:text-blue-400" />
                        <span>Technical Skills</span>
                      </h2>
                      <span className="text-[10px] text-[#64748B] dark:text-[#8E9BB0] font-mono">
                        VERIFIED PROFICIENCIES
                      </span>
                    </div>

                    <div className="space-y-2 text-xs">
                      {/* Data Analysis & Visualization */}
                      <div className="flex flex-col sm:flex-row sm:items-baseline gap-1.5">
                        <span className="font-bold text-[#0F172A] dark:text-white sm:w-44 shrink-0 uppercase tracking-tight text-[11px]">
                          Data Analysis &amp; BI:
                        </span>
                        <div className="flex flex-wrap gap-1.5">
                          <span className="bg-blue-50 dark:bg-blue-950/60 text-[#1764E8] dark:text-blue-300 font-semibold px-2 py-0.5 rounded border border-blue-200 dark:border-blue-800/60">
                            Python (Proficient)
                          </span>
                          <span className="bg-blue-50 dark:bg-blue-950/60 text-[#1764E8] dark:text-blue-300 font-semibold px-2 py-0.5 rounded border border-blue-200 dark:border-blue-800/60">
                            Pandas &amp; NumPy
                          </span>
                          <span className="bg-blue-50 dark:bg-blue-950/60 text-[#1764E8] dark:text-blue-300 font-semibold px-2 py-0.5 rounded border border-blue-200 dark:border-blue-800/60">
                            Power BI
                          </span>
                          {['SQL (DBMS)', 'Exploratory Data Analysis (EDA)', 'Matplotlib', 'Seaborn', 'Scikit-Learn'].map((item) => (
                            <span key={item} className="bg-[#F1F5F9] dark:bg-[#152136] text-[#334155] dark:text-[#CBD5E1] px-2 py-0.5 rounded border border-[#E2E8F0] dark:border-[#22324A]">
                              {item}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Computer Networking & Security */}
                      <div className="flex flex-col sm:flex-row sm:items-baseline gap-1.5">
                        <span className="font-bold text-[#0F172A] dark:text-white sm:w-44 shrink-0 uppercase tracking-tight text-[11px]">
                          Networking &amp; Security:
                        </span>
                        <div className="flex flex-wrap gap-1.5">
                          <span className="bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 font-semibold px-2 py-0.5 rounded border border-emerald-200 dark:border-emerald-800/60">
                            TCP/IP &amp; OSI Model
                          </span>
                          <span className="bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 font-semibold px-2 py-0.5 rounded border border-emerald-200 dark:border-emerald-800/60">
                            Subnetting &amp; Routing
                          </span>
                          {['Network Protocols', 'Network Defense', 'Kali Linux', 'Parrot OS', 'Vulnerability Assessment', 'Threat Analysis'].map((item) => (
                            <span key={item} className="bg-[#F1F5F9] dark:bg-[#152136] text-[#334155] dark:text-[#CBD5E1] px-2 py-0.5 rounded border border-[#E2E8F0] dark:border-[#22324A]">
                              {item}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Programming & Systems */}
                      <div className="flex flex-col sm:flex-row sm:items-baseline gap-1.5">
                        <span className="font-bold text-[#0F172A] dark:text-white sm:w-44 shrink-0 uppercase tracking-tight text-[11px]">
                          Programming &amp; Systems:
                        </span>
                        <div className="flex flex-wrap gap-1.5">
                          {['Python', 'SQL', 'C++', 'JavaScript', 'HTML5 / CSS3', 'Linux / Bash', 'Git & GitHub'].map((item) => (
                            <span key={item} className="bg-[#F1F5F9] dark:bg-[#152136] text-[#334155] dark:text-[#CBD5E1] px-2 py-0.5 rounded border border-[#E2E8F0] dark:border-[#22324A]">
                              {item}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Tools & Side Utilities */}
                      <div className="flex flex-col sm:flex-row sm:items-baseline gap-1.5">
                        <span className="font-bold text-[#0F172A] dark:text-white sm:w-44 shrink-0 uppercase tracking-tight text-[11px]">
                          Tools &amp; Side Utilities:
                        </span>
                        <div className="flex flex-wrap gap-1.5">
                          {['Streamlit', 'Jupyter Notebook', 'MS Excel', 'VS Code', 'OpenCV', 'Next.js / React (Part-Time)'].map((item) => (
                            <span key={item} className="bg-[#F1F5F9] dark:bg-[#152136] text-[#334155] dark:text-[#CBD5E1] px-2 py-0.5 rounded border border-[#E2E8F0] dark:border-[#22324A]">
                              {item}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </section>

                  {/* 4. FEATURED PROJECTS */}
                  <section className="space-y-3.5">
                    <div className="flex items-center justify-between border-b-[1.5px] border-[#0F172A] dark:border-white pb-0.5">
                      <h2 className="text-xs font-extrabold uppercase tracking-widest text-[#0F172A] dark:text-white flex items-center space-x-1.5">
                        <Code2 className="w-3.5 h-3.5 text-[#1764E8] dark:text-blue-400" />
                        <span>Technical Projects</span>
                      </h2>
                      <span className="text-[10px] text-[#64748B] dark:text-[#8E9BB0] font-mono">
                        ANALYTICS &amp; PRACTICAL BUILDS
                      </span>
                    </div>

                    {/* Project 1 */}
                    <article className="space-y-1">
                      <div className="flex justify-between items-baseline font-bold text-[#0F172A] dark:text-white text-[13px]">
                        <span className="text-[#0F172A] dark:text-white flex items-center space-x-1.5">
                          <span>Sales Prediction &amp; Marketing Analytics Dashboard</span>
                          <span className="text-[10px] font-semibold text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/40 px-1.5 py-0.2 rounded border border-blue-200 dark:border-blue-800/40">
                            Data Analytics
                          </span>
                        </span>
                        <span className="font-semibold text-xs text-[#475569] dark:text-[#94A3B8]">
                          2026
                        </span>
                      </div>
                      <div className="text-xs italic text-[#475569] dark:text-[#94A3B8]">
                        Python • Pandas • Linear Regression • Scikit-learn • Streamlit • Matplotlib • Seaborn
                      </div>
                      <ul className="list-disc list-inside text-xs space-y-1 text-[#334155] dark:text-[#94A3B8] ml-1">
                        <li>
                          <strong className="font-semibold text-[#0F172A] dark:text-white">Analyzed</strong> multi-channel advertising and sales datasets through structured Exploratory Data Analysis (EDA) using Pandas, Matplotlib, and Seaborn to uncover key revenue drivers.
                        </li>
                        <li>
                          <strong className="font-semibold text-[#0F172A] dark:text-white">Built and deployed</strong> a Linear Regression forecasting model and interactive Streamlit dashboard for marketing ROI evaluation.
                        </li>
                      </ul>
                    </article>

                    {/* Project 2 */}
                    <article className="space-y-1 pt-1">
                      <div className="flex justify-between items-baseline font-bold text-[#0F172A] dark:text-white text-[13px]">
                        <span className="text-[#0F172A] dark:text-white flex items-center space-x-1.5">
                          <span>Car Price Prediction System</span>
                          <span className="text-[10px] font-semibold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/40 px-1.5 py-0.2 rounded border border-emerald-200 dark:border-emerald-800/40">
                            Predictive ML
                          </span>
                        </span>
                        <span className="font-semibold text-xs text-[#475569] dark:text-[#94A3B8]">
                          2026
                        </span>
                      </div>
                      <div className="text-xs italic text-[#475569] dark:text-[#94A3B8]">
                        Python • Pandas • NumPy • Random Forest • Scikit-learn • Streamlit
                      </div>
                      <ul className="list-disc list-inside text-xs space-y-1 text-[#334155] dark:text-[#94A3B8] ml-1">
                        <li>
                          <strong className="font-semibold text-[#0F172A] dark:text-white">Processed and cleaned</strong> historical automobile datasets using Pandas and NumPy, applying categorical encoding and feature engineering across age, mileage, fuel type, and transmission.
                        </li>
                        <li>
                          <strong className="font-semibold text-[#0F172A] dark:text-white">Trained and deployed</strong> a Random Forest Regressor in Scikit-learn on Streamlit Cloud for real-time vehicle resale valuation estimates.
                        </li>
                      </ul>
                    </article>

                    {/* Project 3 */}
                    <article className="space-y-1 pt-1">
                      <div className="flex justify-between items-baseline font-bold text-[#0F172A] dark:text-white text-[13px]">
                        <span className="text-[#0F172A] dark:text-white flex items-center space-x-1.5">
                          <span>Cafe Management System</span>
                          <span className="text-[10px] font-semibold text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-950/40 px-1.5 py-0.2 rounded border border-amber-200 dark:border-amber-800/40">
                            Python CLI
                          </span>
                        </span>
                        <span className="font-semibold text-xs text-[#475569] dark:text-[#94A3B8]">
                          2025
                        </span>
                      </div>
                      <div className="text-xs italic text-[#475569] dark:text-[#94A3B8]">
                        Python • CLI Application • Data Structures • Billing Logic
                      </div>
                      <ul className="list-disc list-inside text-xs space-y-1 text-[#334155] dark:text-[#94A3B8] ml-1">
                        <li>
                          <strong className="font-semibold text-[#0F172A] dark:text-white">Built</strong> a terminal-based restaurant ordering and billing automation system with dynamic dictionary structures, multi-item cart tracking, input validation, and percentage-based discount invoicing.
                        </li>
                      </ul>
                    </article>

                    {/* Project 4 */}
                    <article className="space-y-1 pt-1">
                      <div className="flex justify-between items-baseline font-bold text-[#0F172A] dark:text-white text-[13px]">
                        <span className="text-[#0F172A] dark:text-white flex items-center space-x-1.5">
                          <span>OmniCraft — All-in-One Digital Utility Studio</span>
                          <span className="text-[10px] font-semibold text-purple-600 dark:text-purple-400 bg-purple-50 dark:bg-purple-950/40 px-1.5 py-0.2 rounded border border-purple-200 dark:border-purple-800/40">
                            Side Project
                          </span>
                        </span>
                        <span className="font-semibold text-xs text-[#475569] dark:text-[#94A3B8]">
                          2026
                        </span>
                      </div>
                      <div className="text-xs italic text-[#475569] dark:text-[#94A3B8]">
                        Next.js • TypeScript • Tailwind CSS • Supabase • PDF-Lib
                      </div>
                      <ul className="list-disc list-inside text-xs space-y-1 text-[#334155] dark:text-[#94A3B8] ml-1">
                        <li>
                          <strong className="font-semibold text-[#0F172A] dark:text-white">Created</strong> a privacy-focused web utility platform hosting 239+ browser-local tools (PDF, image, converters, calculators, developer &amp; security utilities) with instant ⌘K search and zero server uploads.
                        </li>
                      </ul>
                    </article>
                  </section>

                  {/* 5. CERTIFICATIONS */}
                  <section className="space-y-1.5">
                    <div className="flex items-center justify-between border-b-[1.5px] border-[#0F172A] dark:border-white pb-0.5">
                      <h2 className="text-xs font-extrabold uppercase tracking-widest text-[#0F172A] dark:text-white flex items-center space-x-1.5">
                        <Award className="w-3.5 h-3.5 text-[#1764E8] dark:text-blue-400" />
                        <span>Certifications &amp; Accreditations</span>
                      </h2>
                      <span className="text-[10px] text-[#64748B] dark:text-[#8E9BB0] font-mono">
                        VERIFIED CREDENTIALS
                      </span>
                    </div>
                    <ul className="list-disc list-inside text-xs space-y-1 text-[#334155] dark:text-[#94A3B8] ml-1">
                      <li>
                        <strong className="font-semibold text-[#0F172A] dark:text-white">Cyber Security</strong> – Skill India (NSDC) (2025)
                      </li>
                      <li>
                        <strong className="font-semibold text-[#0F172A] dark:text-white">Certificate in Cyber Security Fundamentals</strong> – Grant Thornton Bharat (LearningGT) (April 2026)
                      </li>
                      <li>
                        <strong className="font-semibold text-[#0F172A] dark:text-white">Marketing Automation E-learning Programme</strong> – Grant Thornton Bharat (LearningGT) (March 2026)
                      </li>
                      <li>
                        <strong className="font-semibold text-[#0F172A] dark:text-white">Generative AI for Business E-learning Programme</strong> – Grant Thornton Bharat (LearningGT) (2026)
                      </li>
                      <li>
                        <strong className="font-semibold text-[#0F172A] dark:text-white">Introduction to Artificial Intelligence</strong> – Simplilearn (2025)
                      </li>
                    </ul>
                  </section>

                  {/* 6. COMPETENCIES & LANGUAGES */}
                  <section className="space-y-1.5">
                    <div className="flex items-center justify-between border-b-[1.5px] border-[#0F172A] dark:border-white pb-0.5">
                      <h2 className="text-xs font-extrabold uppercase tracking-widest text-[#0F172A] dark:text-white flex items-center space-x-1.5">
                        <ShieldCheck className="w-3.5 h-3.5 text-[#1764E8] dark:text-blue-400" />
                        <span>Core Competencies &amp; Languages</span>
                      </h2>
                    </div>
                    <ul className="list-disc list-inside text-xs space-y-1 text-[#334155] dark:text-[#94A3B8] ml-1">
                      <li>
                        <strong className="font-semibold text-[#0F172A] dark:text-white">Core Strengths</strong>: Data Cleaning &amp; EDA, Power BI Reporting, Predictive Analytics, TCP/IP &amp; OSI Networking, and Network Defense Fundamentals.
                      </li>
                      <li>
                        <strong className="font-semibold text-[#0F172A] dark:text-white">Languages</strong>: English (Professional Working Proficiency), Hindi (Native / Bilingual).
                      </li>
                      <li>
                        <strong className="font-semibold text-[#0F172A] dark:text-white">Professional Interests</strong>: Data Analytics &amp; Business Intelligence, Computer Networking &amp; Protocols, Network Defense &amp; Cyber Security, AI Automation.
                      </li>
                    </ul>
                  </section>

                </div>
              </div>
            )}

            {/* TAB 2: ATS RECRUITER PLAIN TEXT VIEW */}
            {activeTab === 'ats' && (
              <div className="w-full max-w-[800px] flex flex-col space-y-3">
                <div className="bg-white dark:bg-[#131D30] border border-[#D5D0C3] dark:border-[#1E2E48] p-4 rounded-xl flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                    <span className="text-xs font-semibold text-[#1C1B18] dark:text-white">
                      100% ATS Optimized Clean Format for Workday, Greenhouse & Lever
                    </span>
                  </div>
                  <button
                    onClick={() => handleCopy(atsFormattedText, 'Full ATS Resume Text')}
                    className="px-3 py-1.5 rounded-lg bg-[#1764E8] hover:bg-[#1150C2] text-white text-xs font-semibold flex items-center space-x-1.5 cursor-pointer shadow-xs"
                  >
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy All ATS Text</span>
                  </button>
                </div>

                <div className="bg-[#1E293B] text-[#F8FAFC] p-5 sm:p-7 rounded-xl font-mono text-xs leading-relaxed overflow-x-auto select-all shadow-inner border border-slate-700">
                  <pre className="whitespace-pre-wrap">{atsFormattedText}</pre>
                </div>
              </div>
            )}

            {/* TAB 3: PDF EMBED / FALLBACK */}
            {activeTab === 'pdf' && (
              <div className="w-full max-w-[860px] h-full flex flex-col bg-white dark:bg-[#131D30] border border-[#D5D0C3] dark:border-[#1E2E48] rounded-xl overflow-hidden shadow-xl">
                <div className="p-3 bg-[#F8FAFC] dark:bg-[#0F1728] border-b border-[#E2E8F0] dark:border-[#1E2E48] flex items-center justify-between text-xs">
                  <span className="font-semibold text-[#475569] dark:text-[#94A3B8] flex items-center space-x-1.5">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                    <span>Rendered with Native Document Canvas</span>
                  </span>
                  <div className="flex items-center space-x-2">
                    <button
                      onClick={handleDownload}
                      className="px-3 py-1 rounded-lg bg-[#1764E8] text-white font-semibold flex items-center space-x-1 cursor-pointer"
                    >
                      <Download className="w-3 h-3" />
                      <span>Download File</span>
                    </button>
                    <a
                      href={pdfDataUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-2.5 py-1 rounded-lg border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-[#334155] dark:text-[#CBD5E1] font-medium flex items-center space-x-1"
                    >
                      <ExternalLink className="w-3 h-3" />
                      <span>Open Tab</span>
                    </a>
                  </div>
                </div>

                <div className="flex-1 w-full min-h-[550px]">
                  {pdfDataUrl ? (
                    <iframe
                      src={pdfDataUrl}
                      title="Nitish Kumar — Official Resume PDF"
                      className="w-full h-full min-h-[550px] border-0"
                    />
                  ) : (
                    <div className="flex flex-col items-center justify-center p-12 text-center h-full">
                      <FileText className="w-10 h-10 text-[#1764E8] animate-bounce mb-3" />
                      <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">
                        Loading Resume PDF Document...
                      </p>
                    </div>
                  )}
                </div>
              </div>
            )}

          </div>

          {/* ================= BOTTOM STATUS FOOTER ================= */}
          <div className="no-print p-2.5 sm:p-3 bg-white dark:bg-[#131D30] border-t border-[#E4E0D5] dark:border-[#1E2D44] flex flex-wrap items-center justify-between text-xs text-[#737067] dark:text-[#8E9CB2] px-4 shrink-0">
            <div className="flex items-center space-x-2">
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              <span className="font-medium">
                Official Resume · Mangalayatan University BCA Student · Nitish Kumar
              </span>
            </div>

            <div className="flex items-center space-x-4">
              <button
                onClick={() => handleCopy('nk765435@gmail.com', 'Email')}
                className="hover:text-[#1764E8] dark:hover:text-blue-400 font-semibold cursor-pointer"
              >
                Copy Email
              </button>
              <button
                onClick={() => handleCopy('+919570170283', 'Phone')}
                className="hover:text-[#1764E8] dark:hover:text-blue-400 font-semibold cursor-pointer"
              >
                Copy Phone
              </button>
              <button
                onClick={handleDownload}
                className="text-[#1764E8] dark:text-blue-400 hover:underline font-bold flex items-center space-x-1 cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Save PDF</span>
              </button>
            </div>
          </div>

        </motion.div>
      </div>
    </AnimatePresence>
  );
};
