import React, { useState, useRef } from 'react';
import { motion, useMotionValue, useTransform, useSpring } from 'motion/react';
import { Sparkles, Maximize2, X, Terminal, Shield, Database, Code, Check } from 'lucide-react';

interface SpecialtiesTransparentCardProps {
  isDarkMode?: boolean;
}

export const SpecialtiesTransparentCard: React.FC<SpecialtiesTransparentCardProps> = ({
  isDarkMode = true,
}) => {
  const [isZoomed, setIsZoomed] = useState(false);
  const [activeTab, setActiveTab] = useState<'all' | 'data' | 'cyber' | 'web' | 'logic'>('all');
  const [copied, setCopied] = useState(false);

  // 3D Interactive Mouse Tilt Physics
  const cardRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [10, -10]), {
    damping: 20,
    stiffness: 200,
  });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-10, 10]), {
    damping: 20,
    stiffness: 200,
  });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const handleCopySpecs = () => {
    const specs = `Nitish Kumar - Technical Specialties:
1. DATA SCIENCE: ML Models, Predictive Analytics, Python, Pandas, Scikit-learn
2. CYBER SECURITY: Bug Bounty, Vulnerability Scanning, OSINT, Kali Linux, Network Protocols
3. WEB DEVELOPMENT: Full-Stack React, TypeScript, APIs, Tailwind CSS, Modern UI
4. CRITICAL THINKING: Problem Solving, Algorithmic Analysis, Systems Architecture`;
    navigator.clipboard.writeText(specs);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <>
      <div className="relative w-full max-w-[540px] perspective-[1200px] select-none py-2">
        {/* Ambient Holographic Radial Glow */}
        <div className="absolute -inset-3 bg-gradient-to-r from-cyan-500/20 via-[#1764E8]/25 to-purple-500/20 rounded-3xl blur-2xl opacity-75 dark:opacity-90 animate-pulse pointer-events-none" />

        {/* Floating Animated Motion Container */}
        <motion.div
          animate={{
            y: [-5, 5, -5],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="relative"
        >
          {/* Main 3D Tilt Card with Complete Glassmorphism Transparency */}
          <motion.div
            ref={cardRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{
              rotateX,
              rotateY,
              transformStyle: 'preserve-3d',
            }}
            className="group relative rounded-2xl p-4 sm:p-5 backdrop-blur-2xl bg-white/30 dark:bg-[#070d18]/50 border border-cyan-400/40 dark:border-cyan-400/50 shadow-[0_8px_32px_rgba(6,182,212,0.18),0_0_50px_rgba(23,100,232,0.15)] dark:shadow-[0_8px_32px_rgba(6,182,212,0.25),0_0_60px_rgba(6,182,212,0.15)] transition-shadow duration-500 hover:shadow-[0_12px_45px_rgba(6,182,212,0.35),0_0_80px_rgba(23,100,232,0.3)]"
          >
            {/* Holographic Scanning Line Light Effect */}
            <motion.div
              animate={{
                top: ['-10%', '110%'],
              }}
              transition={{
                duration: 4.5,
                repeat: Infinity,
                ease: 'linear',
              }}
              className="pointer-events-none absolute left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-cyan-400 to-transparent opacity-50 z-20"
            />

            {/* Corner Cyber HUD Brackets */}
            <div className="absolute top-2 left-2 w-3 h-3 border-t-2 border-l-2 border-cyan-400 opacity-80" />
            <div className="absolute top-2 right-2 w-3 h-3 border-t-2 border-r-2 border-cyan-400 opacity-80" />
            <div className="absolute bottom-2 left-2 w-3 h-3 border-b-2 border-l-2 border-cyan-400 opacity-80" />
            <div className="absolute bottom-2 right-2 w-3 h-3 border-b-2 border-r-2 border-cyan-400 opacity-80" />

            {/* Card Header Bar */}
            <div className="flex items-center justify-between pb-3 mb-3 border-b border-cyan-500/20 dark:border-cyan-400/20">
              <div className="flex items-center space-x-2.5">
                <div className="relative flex items-center justify-center">
                  <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-ping absolute opacity-75" />
                  <span className="w-2 h-2 rounded-full bg-cyan-400" />
                </div>
                <div className="flex items-center space-x-1.5">
                  <span className="font-mono text-xs font-bold text-cyan-600 dark:text-cyan-300 tracking-wider">
                    &lt;SPEC/&gt;
                  </span>
                  <span className="text-[11px] font-semibold tracking-wider text-[#141310] dark:text-gray-200 uppercase">
                    TECHNICAL SPECIALTIES
                  </span>
                </div>
              </div>

              {/* Quick Actions */}
              <div className="flex items-center space-x-1.5">
                <button
                  onClick={handleCopySpecs}
                  className="p-1.5 rounded-md hover:bg-cyan-500/10 text-cyan-600 dark:text-cyan-300 transition-colors"
                  title="Copy Technical Specs"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Terminal className="w-3.5 h-3.5" />}
                </button>
                <button
                  onClick={() => setIsZoomed(true)}
                  className="p-1.5 rounded-md hover:bg-cyan-500/10 text-cyan-600 dark:text-cyan-300 transition-colors"
                  title="Enlarge Spec Card"
                >
                  <Maximize2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Featured Visual Image with Transparent Glass Integration */}
            <div
              onClick={() => setIsZoomed(true)}
              className="relative overflow-hidden rounded-xl border border-cyan-500/30 dark:border-cyan-400/30 bg-black/40 group/img cursor-pointer"
            >
              <img
                src="/image/Specilize.png"
                alt="Technical Specialties - Data Science, Cyber Security, Web Development, Critical Thinking"
                className="w-full h-auto object-cover transform transition-transform duration-700 group-hover/img:scale-[1.03]"
                loading="eager"
              />

              {/* Glass Reflection Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-tr from-cyan-500/10 via-transparent to-white/10 pointer-events-none" />

              {/* Interactive Hover Hint Pill */}
              <div className="absolute bottom-3 right-3 opacity-0 group-hover/img:opacity-100 transition-opacity duration-300 pointer-events-none">
                <span className="inline-flex items-center space-x-1 text-[10px] font-mono font-medium px-2 py-1 rounded bg-black/70 backdrop-blur-md text-cyan-300 border border-cyan-400/40 shadow-sm">
                  <Maximize2 className="w-3 h-3" />
                  <span>Click to Expand</span>
                </span>
              </div>
            </div>

            {/* Interactive Category Chips */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-3.5">
              <div
                onClick={() => setActiveTab('data')}
                className={`p-2 rounded-lg border text-left cursor-pointer transition-all duration-300 ${
                  activeTab === 'data'
                    ? 'bg-cyan-500/15 border-cyan-400 text-cyan-500 dark:text-cyan-300 shadow-sm'
                    : 'bg-white/40 dark:bg-white/5 border-cyan-500/20 text-[#334155] dark:text-[#94A3B8] hover:border-cyan-400/50'
                }`}
              >
                <div className="flex items-center space-x-1 font-mono text-[10px] font-bold text-cyan-600 dark:text-cyan-400">
                  <Database className="w-3 h-3" />
                  <span>&lt;DAT_SCI/&gt;</span>
                </div>
                <p className="text-[11px] font-semibold text-[#141310] dark:text-gray-200 truncate mt-0.5">
                  Data Science
                </p>
              </div>

              <div
                onClick={() => setActiveTab('cyber')}
                className={`p-2 rounded-lg border text-left cursor-pointer transition-all duration-300 ${
                  activeTab === 'cyber'
                    ? 'bg-cyan-500/15 border-cyan-400 text-cyan-500 dark:text-cyan-300 shadow-sm'
                    : 'bg-white/40 dark:bg-white/5 border-cyan-500/20 text-[#334155] dark:text-[#94A3B8] hover:border-cyan-400/50'
                }`}
              >
                <div className="flex items-center space-x-1 font-mono text-[10px] font-bold text-cyan-600 dark:text-cyan-400">
                  <Shield className="w-3 h-3" />
                  <span>[CYBER/&gt;]</span>
                </div>
                <p className="text-[11px] font-semibold text-[#141310] dark:text-gray-200 truncate mt-0.5">
                  Cyber Security
                </p>
              </div>

              <div
                onClick={() => setActiveTab('web')}
                className={`p-2 rounded-lg border text-left cursor-pointer transition-all duration-300 ${
                  activeTab === 'web'
                    ? 'bg-cyan-500/15 border-cyan-400 text-cyan-500 dark:text-cyan-300 shadow-sm'
                    : 'bg-white/40 dark:bg-white/5 border-cyan-500/20 text-[#334155] dark:text-[#94A3B8] hover:border-cyan-400/50'
                }`}
              >
                <div className="flex items-center space-x-1 font-mono text-[10px] font-bold text-cyan-600 dark:text-cyan-400">
                  <Code className="w-3 h-3" />
                  <span>[WEB_DEV/&gt;]</span>
                </div>
                <p className="text-[11px] font-semibold text-[#141310] dark:text-gray-200 truncate mt-0.5">
                  Web Engineering
                </p>
              </div>

              <div
                onClick={() => setActiveTab('logic')}
                className={`p-2 rounded-lg border text-left cursor-pointer transition-all duration-300 ${
                  activeTab === 'logic'
                    ? 'bg-cyan-500/15 border-cyan-400 text-cyan-500 dark:text-cyan-300 shadow-sm'
                    : 'bg-white/40 dark:bg-white/5 border-cyan-500/20 text-[#334155] dark:text-[#94A3B8] hover:border-cyan-400/50'
                }`}
              >
                <div className="flex items-center space-x-1 font-mono text-[10px] font-bold text-cyan-600 dark:text-cyan-400">
                  <Sparkles className="w-3 h-3" />
                  <span>[CRIT/&gt;]</span>
                </div>
                <p className="text-[11px] font-semibold text-[#141310] dark:text-gray-200 truncate mt-0.5">
                  Critical Logic
                </p>
              </div>
            </div>

            {/* Bottom Status Ribbon */}
            <div className="flex items-center justify-between pt-3 text-[10px] text-[#7C7A73] dark:text-[#8E9BB0] font-mono border-t border-cyan-500/20 dark:border-cyan-400/20 mt-3">
              <span className="flex items-center space-x-1">
                <span className="text-cyan-500 font-bold">STATUS:</span>
                <span>AUTHENTICATED STACK</span>
              </span>
              <span className="text-cyan-600 dark:text-cyan-400 font-semibold">
                NITISH KUMAR · 2026
              </span>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* High-Resolution Full-Screen Modal Preview */}
      {isZoomed && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-xl animate-in fade-in duration-300">
          <div className="relative max-w-4xl w-full bg-[#070d18] border border-cyan-400/50 rounded-2xl p-4 sm:p-6 shadow-[0_0_80px_rgba(6,182,212,0.4)]">
            {/* Modal Header */}
            <div className="flex items-center justify-between pb-3 mb-4 border-b border-cyan-500/30">
              <div className="flex items-center space-x-2">
                <span className="font-mono text-cyan-400 font-bold text-sm">&lt;SPEC/&gt;</span>
                <h3 className="text-sm sm:text-base font-bold text-white tracking-wide">
                  Technical Specialties Architecture Card
                </h3>
              </div>
              <button
                onClick={() => setIsZoomed(false)}
                className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Large Image View */}
            <div className="relative rounded-xl overflow-hidden border border-cyan-500/30">
              <img
                src="/image/Specilize.png"
                alt="Technical Specialties - High Resolution"
                className="w-full h-auto max-h-[75vh] object-contain mx-auto"
              />
            </div>

            {/* Modal Footer */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-4 text-xs font-mono text-gray-300">
              <div className="flex items-center space-x-2">
                <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
                <span>Full-Stack &middot; Data Science &middot; Bug Bounty &middot; Systems Logic</span>
              </div>
              <button
                onClick={handleCopySpecs}
                className="px-3 py-1.5 rounded-md bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-300 border border-cyan-400/40 transition-colors flex items-center space-x-1.5 cursor-pointer"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Terminal className="w-3.5 h-3.5" />}
                <span>{copied ? 'Copied to Clipboard' : 'Copy Spec Summary'}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
