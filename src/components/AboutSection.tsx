/**
 * AboutSection - Biography, career metrics, and BCA academic journey with scroll animations
 */

import React from 'react';
import { motion } from 'motion/react';

interface AboutSectionProps {
  onOpenResume: () => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ onOpenResume }) => {
  return (
    <section
      className="max-w-[1440px] mx-auto px-8 lg:px-14 py-20 border-t border-[#DEDCD4] dark:border-[#22324A] transition-colors font-sans"
      id="about"
    >
      {/* Eyebrow Header & Section Title */}
      <div className="mb-12">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.15 }}
          transition={{ duration: 0.5 }}
          className="flex items-center space-x-3 mb-4"
        >
          <span className="w-6 h-[2px] bg-[#1764E8]"></span>
          <h2 className="text-xs uppercase font-bold tracking-[0.2em] text-[#1764E8]">
            ABOUT NITISH
          </h2>
        </motion.div>
        <motion.h3
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.15 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-3xl md:text-4xl lg:text-[42px] leading-tight font-serif text-[#141310] dark:text-white max-w-3xl"
        >
          Designing interfaces with clarity, developing with{' '}
          <span className="font-serif-italic font-normal text-[#1764E8]">discipline.</span>
        </motion.h3>
      </div>

      {/* Two-column Editorial Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Left Column: Biography & Metrics */}
        <div className="lg:col-span-7 space-y-6">
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.15 }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="text-base md:text-lg text-[#58554F] dark:text-[#94A3B8] leading-relaxed"
          >
            Hello! I'm Nitish Kumar, a final year Bachelor of Computer Applications (BCA)
            student with an enduring curiosity for web technologies. My path in computer
            science began with curiosity about how software shapes daily life, leading me
            directly into full-stack web engineering.
          </motion.p>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.15 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-base md:text-lg text-[#58554F] dark:text-[#94A3B8] leading-relaxed"
          >
            I thrive in the intersection of thoughtful design aesthetics and performant
            frontend engineering. Whether building state-driven React interfaces, configuring
            RESTful endpoints with Node.js, or structuring responsive systems with Tailwind
            CSS, my priority is consistently craft, accessibility, and clean architecture.
          </motion.p>

          {/* Metrics Row with Staggered Scroll Animation */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.15 }}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="grid grid-cols-3 gap-6 pt-6 border-t border-[#DEDCD4] dark:border-[#22324A]"
          >
            <div className="space-y-0.5">
              <div className="text-3xl md:text-4xl font-serif font-medium text-[#1764E8]">
                10+
              </div>
              <div className="text-xs font-medium text-[#7C7A73] dark:text-[#8E9BB0] uppercase tracking-wider">
                Projects Built
              </div>
            </div>
            <div className="space-y-0.5">
              <div className="text-3xl md:text-4xl font-serif font-medium text-[#141310] dark:text-white">
                2+
              </div>
              <div className="text-xs font-medium text-[#7C7A73] dark:text-[#8E9BB0] uppercase tracking-wider">
                Years Learning
              </div>
            </div>
            <div className="space-y-0.5">
              <div className="text-3xl md:text-4xl font-serif font-medium text-[#10B981]">
                5+
              </div>
              <div className="text-xs font-medium text-[#7C7A73] dark:text-[#8E9BB0] uppercase tracking-wider">
                Certifications
              </div>
            </div>
          </motion.div>


        </div>

        {/* Right Column: Academic Journey Card */}
        <motion.div
          initial={{ opacity: 0, x: 25 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: false, amount: 0.15 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="lg:col-span-5"
        >
          <div className="bg-[#FAF8F3] dark:bg-[#101827] border border-[#DEDCD4] dark:border-[#22324A] rounded-lg p-7 lg:p-8 space-y-6 shadow-[0_2px_4px_rgba(0,0,0,0.02)]">
            {/* Header & Final Year Badge */}
            <div className="flex items-center justify-between pb-4 border-b border-[#E8E5DD] dark:border-[#1E2C42]">
              <span className="text-xs uppercase font-bold tracking-[0.2em] text-[#1764E8]">
                ACADEMIC JOURNEY
              </span>
              <span className="px-3 py-1 text-xs font-semibold rounded-full bg-[#EBF2FE] dark:bg-[#192841] text-[#1764E8] dark:text-blue-300">
                2nd Year (2024–Present)
              </span>
            </div>

            {/* Degree Info */}
            <div>
              <h4 className="text-xl md:text-2xl font-serif font-medium text-[#141310] dark:text-white">
                Mangalayatan University
              </h4>
              <p className="text-sm font-semibold text-[#1764E8] dark:text-blue-400 mt-1">
                Bachelor of Computer Applications (BCA) · 2024 — Present
              </p>
              <p className="text-xs text-[#7C7A73] dark:text-[#8E9BB0] mt-0.5">
                Aligarh, Uttar Pradesh · Data Science & Cyber Security Focus
              </p>
            </div>

            {/* Coursework Bullets */}
            <ul className="space-y-3.5 text-sm text-[#58554F] dark:text-[#94A3B8] leading-relaxed">
              <li className="flex items-start">
                <span className="text-[#1764E8] mr-2.5 font-bold">▪</span>
                <span>
                  Computational logic, systems architecture, data science lifecycles, and relational database management (DBMS).
                </span>
              </li>
              <li className="flex items-start">
                <span className="text-[#1764E8] mr-2.5 font-bold">▪</span>
                <span>
                  Penetration testing setups (Kali Linux, Parrot OS) to audit secure architectures and identify vulnerabilities.
                </span>
              </li>
              <li className="flex items-start">
                <span className="text-[#1764E8] mr-2.5 font-bold">▪</span>
                <span>
                  Machine learning pipelines with Python (Scikit-learn, Pandas, Streamlit) and secure web engineering.
                </span>
              </li>
            </ul>

            {/* Action Link */}
            <div className="pt-2 border-t border-[#E8E5DD] dark:border-[#1E2C42] flex items-center justify-between flex-wrap gap-2">
              <a
                href="/resume/"
                className="inline-flex items-center text-sm font-semibold text-[#1764E8] hover:text-[#0F4FC0] dark:hover:text-blue-400 hover:underline transition-colors group cursor-pointer"
              >
                <span>Open Resume Website</span>
                <span className="ml-1 text-xs transition-transform duration-200 group-hover:translate-x-1">
                  →
                </span>
              </a>

              <a
                href="/Nitish_Kumar_Resume.pdf"
                download="Nitish_Kumar_Resume.pdf"
                className="inline-flex items-center text-xs font-semibold text-[#58554F] dark:text-[#CBD5E1] hover:text-[#1764E8] dark:hover:text-blue-400 hover:underline transition-colors"
              >
                <span>Download PDF</span>
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
