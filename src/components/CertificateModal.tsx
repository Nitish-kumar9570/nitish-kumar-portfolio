/**
 * CertificateModal - Displays official verified certificate image and credential details
 * Supports full dynamic certificate library with localStorage integration
 */

import React, { useState, useEffect } from 'react';
import {
  X,
  Award,
  CheckCircle,
  Calendar,
  BookOpen,
  Printer,
  Eye,
  Maximize2,
  Building2,
  User,
  ShieldCheck,
  Download,
} from 'lucide-react';
import { CertificateDocument } from './CertificateDocument.tsx';
import type { CertificateItem } from '../lib/certificatesData.ts';
import { getStoredCertificates } from '../lib/certificatesData.ts';

interface CertificateModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedCertId: string | null;
  onSelectCert: (id: string) => void;
  certificatesList?: CertificateItem[];
}

export const CertificateModal: React.FC<CertificateModalProps> = ({
  isOpen,
  onClose,
  selectedCertId,
  onSelectCert,
  certificatesList,
}) => {
  const [isFullImageZoom, setIsFullImageZoom] = useState(false);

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

  const allCerts = certificatesList && certificatesList.length > 0 ? certificatesList : getStoredCertificates();
  const currentCert = allCerts.find((c) => c.id === selectedCertId) || allCerts[0];

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/75 backdrop-blur-xs font-sans overflow-y-auto">
      <div className="bg-[#FAF8F3] dark:bg-[#101827] border border-[#DEDCD4] dark:border-[#22324A] rounded-2xl max-w-4xl w-full my-6 max-h-[92vh] flex flex-col shadow-2xl overflow-hidden">
        {/* Top Header */}
        <div className="p-4 bg-white dark:bg-[#152136] border-b border-[#DEDCD4] dark:border-[#22324A] flex items-center justify-between">
          <div className="flex items-center space-x-2 text-xs font-semibold uppercase tracking-wider text-[#1764E8]">
            <Award className="w-4 h-4" />
            <span>Official Certificate Document &amp; Verification</span>
          </div>
          <div className="flex items-center space-x-2">
            <button
              onClick={handlePrint}
              className="px-3 py-1.5 rounded-md border border-[#DEDCD4] dark:border-[#22324A] bg-[#F6F3EB] dark:bg-[#101827] text-xs font-medium text-[#1C1B18] dark:text-white hover:bg-[#EAE7DC] dark:hover:bg-[#1E2C42] flex items-center space-x-1.5 transition-colors cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Print / Save Certificate</span>
            </button>
            <button
              onClick={onClose}
              className="p-1.5 rounded-md hover:bg-[#EAE7DC] dark:hover:bg-[#1E2C42] text-[#7C7A73] dark:text-[#8E9BB0] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Tab switchers */}
        <div className="px-6 py-2.5 bg-[#F6F3EB] dark:bg-[#0B1320] border-b border-[#E8E5DD] dark:border-[#1E2C42] flex items-center space-x-2 overflow-x-auto text-xs no-scrollbar">
          {allCerts.map((c) => (
            <button
              key={c.id}
              onClick={() => onSelectCert(c.id)}
              className={`px-3.5 py-1.5 rounded-full font-medium whitespace-nowrap transition-colors cursor-pointer ${
                currentCert.id === c.id
                  ? 'bg-[#1764E8] text-white shadow-xs'
                  : 'bg-white dark:bg-[#152136] text-[#58554F] dark:text-[#94A3B8] border border-[#DEDCD4] dark:border-[#22324A] hover:border-[#1764E8]'
              }`}
            >
              {c.issuer}: {c.title.split(' ').slice(0, 2).join(' ')}
            </button>
          ))}
        </div>

        {/* Scrollable Modal Content */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-8 space-y-8 bg-white dark:bg-[#0B1320] text-[#1C1B18] dark:text-[#F3F4F6]">
          {/* Certificate Image View Container */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs uppercase font-bold tracking-wider text-[#1764E8] flex items-center space-x-1.5">
                <Eye className="w-3.5 h-3.5" />
                <span>Certificate Image Document (Preview)</span>
              </span>
              <button
                onClick={() => setIsFullImageZoom(!isFullImageZoom)}
                className="text-xs text-[#1764E8] dark:text-blue-400 hover:underline flex items-center space-x-1 cursor-pointer"
              >
                <Maximize2 className="w-3 h-3" />
                <span>{isFullImageZoom ? 'Normal View' : 'Full Zoom'}</span>
              </button>
            </div>

            {/* High-Fidelity Certificate Document */}
            <div className={`transition-all duration-300 ${isFullImageZoom ? 'scale-105' : ''}`}>
              <CertificateDocument certId={currentCert.id} cert={currentCert} studentName="Nitish Kumar" />
            </div>
          </div>

          {/* Credential Specs and Syllabus Breakdown */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pt-6 border-t border-[#DEDCD4] dark:border-[#22324A]">
            {/* Left: Program Overview */}
            <div className="md:col-span-7 space-y-4">
              <div>
                <span className="text-xs uppercase font-bold tracking-widest text-[#1764E8] block mb-1">
                  OFFICIAL PROGRAM SYLLABUS
                </span>
                <h3 className="text-2xl font-serif font-bold text-[#141310] dark:text-white">
                  {currentCert.title}
                </h3>
                <p className="text-sm font-medium text-[#7C7A73] dark:text-[#8E9BB0] mt-0.5">
                  Issued by {currentCert.issuer} • Completed {currentCert.year}
                </p>
              </div>

              <p className="text-sm text-[#58554F] dark:text-[#94A3B8] leading-relaxed">
                {currentCert.description}
              </p>

              {/* Skills Learned Badges */}
              <div className="space-y-2 pt-2">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#7C7A73] dark:text-[#8E9BB0] block">
                  Core Competencies &amp; Technologies:
                </span>
                <div className="flex flex-wrap gap-2">
                  {currentCert.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1 text-xs font-medium rounded-full bg-[#EAE7DC] dark:bg-[#152136] text-[#44423E] dark:text-[#CBD5E1] border border-transparent dark:border-[#22324A]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Right: Verification Box */}
            <div className="md:col-span-5 bg-[#FAF8F3] dark:bg-[#101827] border border-[#DEDCD4] dark:border-[#22324A] rounded-xl p-5 flex flex-col justify-between space-y-5">
              <div className="space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-[#E8E5DD] dark:border-[#1E2C42]">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#1764E8]">
                    VERIFICATION STATUS
                  </span>
                  <span className="px-2.5 py-0.5 text-[11px] font-semibold rounded-full bg-emerald-100 text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300 flex items-center space-x-1">
                    <CheckCircle className="w-3 h-3" />
                    <span>Verified</span>
                  </span>
                </div>

                {/* Structured Credential Details */}
                <div className="grid grid-cols-1 gap-3 text-xs">
                  <div className="flex items-start space-x-2.5">
                    <div className="w-7 h-7 rounded-lg bg-[#EBF2FE] dark:bg-[#152136] flex items-center justify-center text-[#1764E8] dark:text-blue-400 shrink-0 mt-0.5">
                      <User className="w-3.5 h-3.5" />
                    </div>
                    <div>
                      <span className="text-[#7C7A73] dark:text-[#8E9BB0] block text-[11px]">Recipient</span>
                      <span className="font-semibold text-[#141310] dark:text-white">Nitish Kumar</span>
                    </div>
                  </div>

                  <div className="flex items-start space-x-2.5">
                    <div className="w-7 h-7 rounded-lg bg-[#EBF2FE] dark:bg-[#152136] flex items-center justify-center text-[#1764E8] dark:text-blue-400 shrink-0 mt-0.5">
                      <Building2 className="w-3.5 h-3.5" />
                    </div>
                    <div>
                      <span className="text-[#7C7A73] dark:text-[#8E9BB0] block text-[11px]">Issuing Authority</span>
                      <span className="font-semibold text-[#141310] dark:text-white">{currentCert.issuer}</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="flex items-start space-x-2.5">
                      <div className="w-7 h-7 rounded-lg bg-[#EBF2FE] dark:bg-[#152136] flex items-center justify-center text-[#1764E8] dark:text-blue-400 shrink-0 mt-0.5">
                        <Calendar className="w-3.5 h-3.5" />
                      </div>
                      <div>
                        <span className="text-[#7C7A73] dark:text-[#8E9BB0] block text-[11px]">Issued</span>
                        <span className="font-semibold text-[#141310] dark:text-white">{currentCert.year}</span>
                      </div>
                    </div>

                    <div className="flex items-start space-x-2.5">
                      <div className="w-7 h-7 rounded-lg bg-[#EBF2FE] dark:bg-[#152136] flex items-center justify-center text-[#1764E8] dark:text-blue-400 shrink-0 mt-0.5">
                        <BookOpen className="w-3.5 h-3.5" />
                      </div>
                      <div>
                        <span className="text-[#7C7A73] dark:text-[#8E9BB0] block text-[11px]">Skills Covered</span>
                        <span className="font-semibold text-[#141310] dark:text-white">
                          {currentCert.skills.length} Core Areas
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Authenticity Confirmation Strip */}
                <div className="p-3 rounded-lg bg-emerald-50/70 dark:bg-emerald-950/25 border border-emerald-200/70 dark:border-emerald-800/40 flex items-start space-x-2.5">
                  <ShieldCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                  <p className="text-[11px] text-emerald-900 dark:text-emerald-200 leading-relaxed">
                    Authentic completion record earned by Nitish Kumar covering{' '}
                    <span className="font-semibold">
                      {currentCert.skills.slice(0, 2).join(' & ')}
                    </span>{' '}
                    with verified practical proficiency.
                  </p>
                </div>
              </div>

              {/* Local Certificate Download / Print Action */}
              <div className="pt-1">
                {currentCert.pdfUrl ? (
                  <a
                    href={currentCert.pdfUrl}
                    download={`${currentCert.title.replace(/[^a-zA-Z0-9]+/g, '_')}_Certificate.pdf`}
                    className="w-full py-2.5 px-4 rounded-lg bg-[#1764E8] hover:bg-[#0F4FC0] text-white text-xs font-semibold flex items-center justify-center space-x-1.5 transition-colors shadow-xs"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Download Certificate PDF</span>
                  </a>
                ) : currentCert.imageUrl ? (
                  <a
                    href={currentCert.imageUrl}
                    download={`${currentCert.title.replace(/[^a-zA-Z0-9]+/g, '_')}_Certificate.png`}
                    className="w-full py-2.5 px-4 rounded-lg bg-[#1764E8] hover:bg-[#0F4FC0] text-white text-xs font-semibold flex items-center justify-center space-x-1.5 transition-colors shadow-xs"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Download Certificate Image</span>
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={handlePrint}
                    className="w-full py-2.5 px-4 rounded-lg bg-[#1764E8] hover:bg-[#0F4FC0] text-white text-xs font-semibold flex items-center justify-center space-x-1.5 transition-colors shadow-xs cursor-pointer"
                  >
                    <Printer className="w-3.5 h-3.5" />
                    <span>Print / Save Certificate</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
