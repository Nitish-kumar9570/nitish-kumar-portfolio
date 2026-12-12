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
  Sparkles,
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
===================================================================

PROFESSIONAL SUMMARY
Highly motivated Computer Science undergraduate (BCA) at Mangalayatan University specializing in Data Science pipelines, Machine Learning modeling, Computer Networking, and Cyber Security audits. Experienced in training predictive models with Scikit-learn, conducting Exploratory Data Analysis (Pandas, Seaborn), performing network packet audits, and assessing software architectures for vulnerabilities.

EDUCATION
• Mangalayatan University, Aligarh, UP (2024 – Present)
  Bachelor of Computer Applications (BCA) — 2nd Year
  Key Coursework: Data Structures & Algorithms, Relational Database Management (DBMS), Computer Networks, Operating Systems, Machine Learning Foundations.

• Bihar School Examination Board (BSEB), Patna (2021 – 2023)
  Higher Secondary Certificate (12th Intermediate) — PCM Stream (Physics, Chemistry, Mathematics)

• Bihar School Examination Board (BSEB), Patna (2020 – 2021)
  Secondary School Certificate (10th Matriculation)

TECHNICAL SKILLS
• Programming Languages: Python (Proficient), C/C++, SQL (PostgreSQL, MySQL), JavaScript, HTML5/CSS3
• Data Science & ML: Scikit-learn, Pandas, NumPy, Matplotlib, Seaborn, OpenCV, Predictive Modeling, Exploratory Data Analysis (EDA)
• Networking & Cyber Security: Computer Networking (TCP/IP, Subnetting, OSI Model, Routing), Kali Linux, Parrot OS, Wireshark, Burp Suite, Nmap, Vulnerability Assessment, OWASP Top 10
• Developer Tools & Systems: Git, GitHub, Linux/Bash Scripting, VS Code, Streamlit, Jupyter Notebook, REST APIs

FEATURED PROJECTS
1. Car Price Prediction System (2026)
   Technologies: Python, Random Forest, Scikit-learn, Streamlit, Pandas
   • Engineered an end-to-end Machine Learning pipeline predicting automobile resale prices based on mileage, vehicle age, fuel type, and transmission.
   • Trained and tuned a Random Forest Regressor yielding high accuracy on multi-feature automotive datasets.
   • Built and deployed an interactive Streamlit web dashboard for real-time inference.

2. Sales Prediction & Forecasting Analytics (2026)
   Technologies: Python, Scikit-learn, Linear Regression, Pandas, Seaborn, Plotly
   • Formulated predictive regression models to forecast multi-channel sales and advertising ROI.
   • Executed comprehensive exploratory data analysis (EDA) with statistical correlation matrices.
   • Deployed interactive visual dashboard allowing dynamic budget scenario simulations.

3. Network Reconnaissance & Security Scanner (2026)
   Technologies: Python, Socket Programming, Scapy, Kali Linux, Nmap
   • Developed automated network scanning and port inspection scripts for active host discovery.
   • Conducted protocol-level traffic inspection with Wireshark to verify transmission integrity.
   • Authored security audit reports outlining mitigations for exposed services and open ports.

4. Modern Editorial Portfolio Hub (2026)
   Technologies: React 19, TypeScript, Tailwind CSS, Express, Gemini API
   • Designed and developed an editorial-grade developer portfolio with interactive terminal and responsive layout.
   • Integrated client-side theme controls and server-side AI assistant proxy.

CERTIFICATIONS
• Data Science Foundations — Skill India
• Cyber Security Professional — Skill India
• Generative AI for Business — LearningGT

LANGUAGES & COMPETENCIES
• Languages: English (Professional Proficiency), Hindi (Native / Bilingual)
• Core Competencies: Analytical Thinking, Network Protocols, Data Cleansing, Vulnerability Scanning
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
                  BCA 2nd Year · Data Science & Cyber Security · Mangalayatan University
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
                      href="/Nitish_Kumar_Resume.pdf"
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
                        Professional Summary
                      </h2>
                      <span className="text-[10px] text-[#64748B] dark:text-[#8E9BB0] font-mono">
                        FOCUS: DATA SCIENCE & CYBER SEC
                      </span>
                    </div>
                    <p className="text-[12.5px] text-[#334155] dark:text-[#94A3B8] leading-relaxed text-justify">
                      Proactive Computer Science undergraduate (BCA) at Mangalayatan University with deep curiosity in Data Science lifecycles, Machine Learning models, and Cyber Security defenses. Experienced in configuring predictive regression architectures with Python (Scikit-learn, Pandas, NumPy), conducting exploratory data analysis, and performing vulnerability assessment and network reconnaissance across Linux environments. Eager to solve challenging problems across data-driven engineering and network security operations.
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
                            2nd Year Enrolled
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
                          Core studies in <strong className="font-semibold text-[#0F172A] dark:text-white">Data Structures & Algorithms, Relational Database Management (DBMS), Computer Networks, and Operating Systems</strong>.
                        </li>
                        <li>
                          Active practitioner in <strong className="font-semibold text-[#0F172A] dark:text-white">Linux environments (Kali Linux, Parrot OS)</strong> for ethical network reconnaissance, packet analysis, and system security tests.
                        </li>
                        <li>
                          Hands-on development of automated data analysis scripts and interactive web applications using Python.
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
                          Rigorous mathematical background in discrete calculus, probability distribution, algebra, and physics problem solving.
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
                      {/* Languages */}
                      <div className="flex flex-col sm:flex-row sm:items-baseline gap-1.5">
                        <span className="font-bold text-[#0F172A] dark:text-white sm:w-44 shrink-0 uppercase tracking-tight text-[11px]">
                          Programming Languages:
                        </span>
                        <div className="flex flex-wrap gap-1.5">
                          <span className="bg-blue-50 dark:bg-blue-950/60 text-[#1764E8] dark:text-blue-300 font-semibold px-2 py-0.5 rounded border border-blue-200 dark:border-blue-800/60">
                            Python (Proficient)
                          </span>
                          {['C/C++', 'SQL (PostgreSQL, MySQL)', 'JavaScript (ES6+)', 'HTML5', 'CSS3'].map((item) => (
                            <span key={item} className="bg-[#F1F5F9] dark:bg-[#152136] text-[#334155] dark:text-[#CBD5E1] px-2 py-0.5 rounded border border-[#E2E8F0] dark:border-[#22324A]">
                              {item}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Data Science & ML */}
                      <div className="flex flex-col sm:flex-row sm:items-baseline gap-1.5">
                        <span className="font-bold text-[#0F172A] dark:text-white sm:w-44 shrink-0 uppercase tracking-tight text-[11px]">
                          Data Science & ML:
                        </span>
                        <div className="flex flex-wrap gap-1.5">
                          {['Scikit-Learn', 'Pandas', 'NumPy', 'Matplotlib', 'Seaborn', 'OpenCV', 'Exploratory Data Analysis (EDA)', 'Model Evaluation'].map((item) => (
                            <span key={item} className="bg-[#F1F5F9] dark:bg-[#152136] text-[#334155] dark:text-[#CBD5E1] px-2 py-0.5 rounded border border-[#E2E8F0] dark:border-[#22324A]">
                              {item}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Computer Networking & Cyber Security */}
                      <div className="flex flex-col sm:flex-row sm:items-baseline gap-1.5">
                        <span className="font-bold text-[#0F172A] dark:text-white sm:w-44 shrink-0 uppercase tracking-tight text-[11px]">
                          Networking & Security:
                        </span>
                        <div className="flex flex-wrap gap-1.5">
                          <span className="bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 font-semibold px-2 py-0.5 rounded border border-emerald-200 dark:border-emerald-800/60">
                            Computer Networking (TCP/IP & OSI)
                          </span>
                          {['Kali Linux', 'Parrot OS', 'Wireshark', 'Burp Suite', 'Nmap', 'Subnetting & Routing', 'Bug Bounty Hunting', 'Vulnerability Assessment'].map((item) => (
                            <span key={item} className="bg-[#F1F5F9] dark:bg-[#152136] text-[#334155] dark:text-[#CBD5E1] px-2 py-0.5 rounded border border-[#E2E8F0] dark:border-[#22324A]">
                              {item}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Developer Tools */}
                      <div className="flex flex-col sm:flex-row sm:items-baseline gap-1.5">
                        <span className="font-bold text-[#0F172A] dark:text-white sm:w-44 shrink-0 uppercase tracking-tight text-[11px]">
                          Developer Tools & OS:
                        </span>
                        <div className="flex flex-wrap gap-1.5">
                          {['Git & GitHub', 'Linux / Bash Scripting', 'VS Code', 'Streamlit', 'Jupyter Notebook', 'Vite & React'].map((item) => (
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
                        <span>Featured Technical Projects</span>
                      </h2>
                      <span className="text-[10px] text-[#64748B] dark:text-[#8E9BB0] font-mono">
                        PRODUCTION CODE & APPS
                      </span>
                    </div>

                    {/* Project 1 */}
                    <article className="space-y-1">
                      <div className="flex justify-between items-baseline font-bold text-[#0F172A] dark:text-white text-[13px]">
                        <span className="text-[#0F172A] dark:text-white flex items-center space-x-1.5">
                          <span>Car Price Prediction System</span>
                          <span className="text-[10px] font-semibold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/40 px-1.5 py-0.2 rounded border border-emerald-200 dark:border-emerald-800/40">
                            ML Pipeline
                          </span>
                        </span>
                        <span className="font-semibold text-xs text-[#475569] dark:text-[#94A3B8]">
                          2026
                        </span>
                      </div>
                      <div className="text-xs italic text-[#475569] dark:text-[#94A3B8]">
                        Python • Random Forest • Scikit-learn • Streamlit • Pandas • NumPy
                      </div>
                      <ul className="list-disc list-inside text-xs space-y-1 text-[#334155] dark:text-[#94A3B8] ml-1">
                        <li>
                          <strong className="font-semibold text-[#0F172A] dark:text-white">Engineered</strong> an end-to-end Machine Learning pipeline predicting used automobile resale valuations based on age, fuel metrics, transmission type, and mileage.
                        </li>
                        <li>
                          <strong className="font-semibold text-[#0F172A] dark:text-white">Trained and tuned</strong> a Random Forest Regressor using Scikit-learn with standard scalers and categorical feature encoding to maximize regression accuracy.
                        </li>
                        <li>
                          <strong className="font-semibold text-[#0F172A] dark:text-white">Deployed</strong> an interactive web application with Streamlit and Matplotlib, delivering instant real-time market price estimations.
                        </li>
                      </ul>
                    </article>

                    {/* Project 2 */}
                    <article className="space-y-1 pt-1">
                      <div className="flex justify-between items-baseline font-bold text-[#0F172A] dark:text-white text-[13px]">
                        <span className="text-[#0F172A] dark:text-white flex items-center space-x-1.5">
                          <span>Sales Prediction & Marketing Analytics Dashboard</span>
                          <span className="text-[10px] font-semibold text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/40 px-1.5 py-0.2 rounded border border-blue-200 dark:border-blue-800/40">
                            Predictive Analytics
                          </span>
                        </span>
                        <span className="font-semibold text-xs text-[#475569] dark:text-[#94A3B8]">
                          2026
                        </span>
                      </div>
                      <div className="text-xs italic text-[#475569] dark:text-[#94A3B8]">
                        Python • Scikit-learn • Linear Regression • Pandas • Seaborn • Plotly
                      </div>
                      <ul className="list-disc list-inside text-xs space-y-1 text-[#334155] dark:text-[#94A3B8] ml-1">
                        <li>
                          <strong className="font-semibold text-[#0F172A] dark:text-white">Formulated</strong> predictive statistical models to forecast multi-channel revenue based on marketing expenditure and customer interaction signals.
                        </li>
                        <li>
                          <strong className="font-semibold text-[#0F172A] dark:text-white">Conducted</strong> extensive Exploratory Data Analysis (EDA) utilizing Pandas, Seaborn, and Plotly to generate statistical correlation heatmaps and automated budgeting recommendations.
                        </li>
                      </ul>
                    </article>

                    {/* Project 3 */}
                    <article className="space-y-1 pt-1">
                      <div className="flex justify-between items-baseline font-bold text-[#0F172A] dark:text-white text-[13px]">
                        <span className="text-[#0F172A] dark:text-white flex items-center space-x-1.5">
                          <span>Network Reconnaissance & Port Scanner</span>
                          <span className="text-[10px] font-semibold text-purple-600 dark:text-purple-400 bg-purple-50 dark:bg-purple-950/40 px-1.5 py-0.2 rounded border border-purple-200 dark:border-purple-800/40">
                            Security Tool
                          </span>
                        </span>
                        <span className="font-semibold text-xs text-[#475569] dark:text-[#94A3B8]">
                          2026
                        </span>
                      </div>
                      <div className="text-xs italic text-[#475569] dark:text-[#94A3B8]">
                        Python • Socket Programming • Kali Linux • Wireshark • Nmap
                      </div>
                      <ul className="list-disc list-inside text-xs space-y-1 text-[#334155] dark:text-[#94A3B8] ml-1">
                        <li>
                          <strong className="font-semibold text-[#0F172A] dark:text-white">Authored</strong> socket-based port discovery scripts with concurrent thread pools to inspect exposed system ports and active service banners.
                        </li>
                        <li>
                          <strong className="font-semibold text-[#0F172A] dark:text-white">Analyzed</strong> live TCP three-way handshakes and packet headers with Wireshark to identify network anomalies and protocol compliance.
                        </li>
                      </ul>
                    </article>

                    {/* Project 4 */}
                    <article className="space-y-1 pt-1">
                      <div className="flex justify-between items-baseline font-bold text-[#0F172A] dark:text-white text-[13px]">
                        <span>Modern Editorial Portfolio Hub</span>
                        <span className="font-semibold text-xs text-[#475569] dark:text-[#94A3B8]">
                          2026
                        </span>
                      </div>
                      <div className="text-xs italic text-[#475569] dark:text-[#94A3B8]">
                        React 19 • TypeScript • Tailwind CSS • Motion • Express.js
                      </div>
                      <ul className="list-disc list-inside text-xs space-y-1 text-[#334155] dark:text-[#94A3B8] ml-1">
                        <li>
                          Designed and deployed a responsive editorial developer portfolio featuring custom animations, interactive project gallery, and server-side assistant integrations.
                        </li>
                      </ul>
                    </article>
                  </section>

                  {/* 5. CERTIFICATIONS */}
                  <section className="space-y-1.5">
                    <div className="flex items-center justify-between border-b-[1.5px] border-[#0F172A] dark:border-white pb-0.5">
                      <h2 className="text-xs font-extrabold uppercase tracking-widest text-[#0F172A] dark:text-white flex items-center space-x-1.5">
                        <Award className="w-3.5 h-3.5 text-[#1764E8] dark:text-blue-400" />
                        <span>Certifications & Accreditations</span>
                      </h2>
                      <span className="text-[10px] text-[#64748B] dark:text-[#8E9BB0] font-mono">
                        CREDENTIALS
                      </span>
                    </div>
                    <ul className="list-disc list-inside text-xs space-y-1 text-[#334155] dark:text-[#94A3B8] ml-1">
                      <li>
                        <strong className="font-semibold text-[#0F172A] dark:text-white">Data Science Foundations</strong> – Skill India (Completed)
                      </li>
                      <li>
                        <strong className="font-semibold text-[#0F172A] dark:text-white">Cyber Security Professional</strong> – Skill India (Completed)
                      </li>
                      <li>
                        <strong className="font-semibold text-[#0F172A] dark:text-white">Generative AI for Business</strong> – LearningGT (Completed)
                      </li>
                      <li>
                        <strong className="font-semibold text-[#0F172A] dark:text-white">Computer Networking & Security Basics</strong> – Academic Specialization
                      </li>
                    </ul>
                  </section>

                  {/* 6. COMPETENCIES & LANGUAGES */}
                  <section className="space-y-1.5">
                    <div className="flex items-center justify-between border-b-[1.5px] border-[#0F172A] dark:border-white pb-0.5">
                      <h2 className="text-xs font-extrabold uppercase tracking-widest text-[#0F172A] dark:text-white flex items-center space-x-1.5">
                        <ShieldCheck className="w-3.5 h-3.5 text-[#1764E8] dark:text-blue-400" />
                        <span>Core Competencies & Languages</span>
                      </h2>
                    </div>
                    <ul className="list-disc list-inside text-xs space-y-1 text-[#334155] dark:text-[#94A3B8] ml-1">
                      <li>
                        <strong className="font-semibold text-[#0F172A] dark:text-white">Analytical Problem Solving</strong>: High proficiency in breaking down complex data pipelines, testing statistical assumptions, and debugging software.
                      </li>
                      <li>
                        <strong className="font-semibold text-[#0F172A] dark:text-white">Languages</strong>: English (Professional Working Proficiency), Hindi (Native / Bilingual).
                      </li>
                      <li>
                        <strong className="font-semibold text-[#0F172A] dark:text-white">Professional Interests</strong>: Machine Learning automation, Penetration testing, Bug bounty programs, Computer networking protocols.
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
