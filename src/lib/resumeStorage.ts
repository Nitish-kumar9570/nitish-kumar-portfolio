/**
 * resumeStorage.ts - Resume PDF Generator & Store for Nitish Kumar
 * Built from Nitish Kumar's authentic Jake's LaTeX Tech Resume
 * Focus: Data Science & Cyber Security (Mangalayatan University BCA)
 */

import { jsPDF } from 'jspdf';

export interface AttachedResumePdf {
  fileName: string;
  fileSize: number;
  fileDataUrl: string;
  updatedAt: string;
  isCustom: boolean;
}

const STORAGE_KEY = 'nk_attached_resume_pdf';

export function getAttachedResumePdf(): AttachedResumePdf | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (parsed && parsed.fileDataUrl) {
      return parsed;
    }
  } catch (e) {
    console.error('Failed to read attached resume PDF:', e);
  }
  return null;
}

export function saveAttachedResumePdf(pdf: AttachedResumePdf): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(pdf));
  } catch (e) {
    console.error('Failed to save attached resume PDF:', e);
  }
}

export function removeAttachedResumePdf(): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (e) {
    console.error('Failed to remove attached resume PDF:', e);
  }
}

/**
 * Generates official Jake's LaTeX tech resume PDF for Nitish Kumar
 */
export function createOfficialResumePdf(): jsPDF {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'pt',
    format: 'a4',
  });

  const pageWidth = doc.internal.pageSize.getWidth();
  const margin = 36;
  const contentWidth = pageWidth - margin * 2;
  let y = 38;

  // 1. Header (Centered LaTeX Style)
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(20);
  doc.setTextColor(15, 23, 42); // slate-900
  doc.text('NITISH KUMAR', pageWidth / 2, y, { align: 'center' });
  y += 14;

  // Contact line
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(51, 65, 85); // slate-700
  const contactText = '+91 9570170283  |  nk765435@gmail.com  |  github.com/Nitish-kumar9570  |  linkedin.com/in/nitishkumar7654';
  doc.text(contactText, pageWidth / 2, y, { align: 'center' });
  y += 11;

  doc.setFontSize(8);
  doc.setTextColor(100, 116, 139); // slate-500
  doc.text('Aligarh, Uttar Pradesh, India  •  Seeking Research & Professional Internships', pageWidth / 2, y, { align: 'center' });
  y += 14;

  // Helper for section headings (LaTeX style thin black rule)
  const addSectionHeading = (title: string) => {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10);
    doc.setTextColor(15, 23, 42);
    doc.text(title.toUpperCase(), margin, y);
    y += 3;
    doc.setDrawColor(15, 23, 42);
    doc.setLineWidth(0.8);
    doc.line(margin, y, pageWidth - margin, y);
    y += 11;
  };

  // Helper for bullet points with text wrap
  const addBullet = (boldPrefix: string, text: string) => {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8);
    doc.setTextColor(15, 23, 42);
    doc.text('•', margin + 6, y);

    const fullLine = boldPrefix ? `${boldPrefix} ${text}` : text;
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(51, 65, 85);

    const splitLines = doc.splitTextToSize(fullLine, contentWidth - 18);
    // Draw first line with bold prefix if exists
    if (boldPrefix) {
      doc.setFont('helvetica', 'bold');
      doc.setTextColor(15, 23, 42);
      doc.text(boldPrefix, margin + 14, y);
      const prefixWidth = doc.getTextWidth(boldPrefix + ' ');
      doc.setFont('helvetica', 'normal');
      doc.setTextColor(51, 65, 85);

      const remainingFirstLine = splitLines[0].substring(boldPrefix.length).trim();
      doc.text(remainingFirstLine, margin + 14 + prefixWidth, y);

      for (let i = 1; i < splitLines.length; i++) {
        y += 10;
        doc.text(splitLines[i], margin + 14, y);
      }
    } else {
      for (let i = 0; i < splitLines.length; i++) {
        if (i > 0) y += 10;
        doc.text(splitLines[i], margin + 14, y);
      }
    }
    y += 10.5;
  };

  // 2. PROFESSIONAL PROFILE
  addSectionHeading('Professional Profile');
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.setTextColor(51, 65, 85);
  const profileLines = doc.splitTextToSize(
    'Highly motivated Computer Science undergraduate (BCA) specializing in Data Science pipelines and Cyber Security audits. Capable in building intelligent automation scripts, configuring secure system models, and modeling predictive analytics frameworks using Python. Combines solid database management logic (DBMS) and hands-on exposure to vulnerability assessments on Kali Linux environments, aiming to deliver robust software architectures and contribute to advanced analytics and threat-hunting tasks.',
    contentWidth
  );
  doc.text(profileLines, margin, y);
  y += profileLines.length * 9.5 + 4;

  // 3. EDUCATION
  addSectionHeading('Education');

  // Mangalayatan University
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.setTextColor(15, 23, 42);
  doc.text('Mangalayatan University', margin, y);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.text('2024 – Present', pageWidth - margin, y, { align: 'right' });
  y += 10;

  doc.setFont('helvetica', 'italic');
  doc.setFontSize(8);
  doc.setTextColor(71, 85, 105);
  doc.text('Bachelor of Computer Applications (BCA)', margin, y);
  doc.text('Aligarh, UP', pageWidth - margin, y, { align: 'right' });
  y += 9.5;

  addBullet('', 'Focusing on computational logic, systems architecture, data science lifecycles, and relational database management (DBMS).');
  addBullet('', 'Configuring system penetration testing setups (Kali Linux, Parrot OS) to audit secure architectures and identify network vulnerabilities.');
  addBullet('', 'Utilizing Linux command scripts and relational SQL architectures to model data and configure environment assets.');
  y += 2;

  // Intermediate BSEB
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.setTextColor(15, 23, 42);
  doc.text('Bihar School Examination Board (BSEB)', margin, y);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.text('2021 – 2023', pageWidth - margin, y, { align: 'right' });
  y += 10;

  doc.setFont('helvetica', 'italic');
  doc.setFontSize(8);
  doc.setTextColor(71, 85, 105);
  doc.text('12th Standard — Intermediate (PCM Stream)', margin, y);
  doc.text('Patna, Bihar', pageWidth - margin, y, { align: 'right' });
  y += 9.5;

  addBullet('', 'Graduated with focus in Mathematics, Physics, and Chemistry.');
  addBullet('', 'Developed strong analytical capabilities, discrete arithmetic analysis skills, and algorithmic logic.');
  y += 2;

  // High School Matriculation
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.setTextColor(15, 23, 42);
  doc.text('Bihar School Examination Board (BSEB)', margin, y);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.text('2020 – 2021', pageWidth - margin, y, { align: 'right' });
  y += 10;

  doc.setFont('helvetica', 'italic');
  doc.setFontSize(8);
  doc.setTextColor(71, 85, 105);
  doc.text('10th Standard — High School Matriculation', margin, y);
  doc.text('Patna, Bihar', pageWidth - margin, y, { align: 'right' });
  y += 13;

  // 4. TECHNICAL SKILLS
  addSectionHeading('Technical Skills');
  const skillCategories = [
    { label: 'Programming Languages', value: 'Python (Proficient), C++, SQL, JavaScript, HTML5, CSS3' },
    { label: 'Data Science & AI Libraries', value: 'Data Analytics, NumPy, Pandas, Matplotlib, OpenCV (Computer Vision), Scikit-Learn' },
    { label: 'Cybersecurity & DevOps', value: 'Bug Bounty Hunting (Beginner), Vulnerability Assessment, Kali Linux, Parrot OS, Prompt Engineering, Bash Scripting' },
  ];

  skillCategories.forEach((sc) => {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8);
    doc.setTextColor(15, 23, 42);
    const prefix = `${sc.label}: `;
    doc.text(prefix, margin, y);
    const prefixW = doc.getTextWidth(prefix);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(51, 65, 85);
    doc.text(sc.value, margin + prefixW, y);
    y += 10.5;
  });
  y += 3;

  // 5. ACADEMIC PROJECTS
  addSectionHeading('Academic Projects');

  // Project 1
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.setTextColor(15, 23, 42);
  doc.text('Sales Prediction & Marketing Analytics Dashboard', margin, y);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.text('2026', pageWidth - margin, y, { align: 'right' });
  y += 10;

  doc.setFont('helvetica', 'italic');
  doc.setFontSize(8);
  doc.setTextColor(71, 85, 105);
  doc.text('Python • Scikit-learn • Streamlit • Pandas • Plotly', margin, y);
  y += 9.5;

  addBullet('Developed', 'an end-to-end predictive analytics web application using Streamlit to forecast future sales and optimize marketing spend.');
  addBullet('Built and trained', 'a Linear Regression model using Scikit-learn to predict revenue based on ad expenditures, audience segments, and platform metrics.');
  addBullet('Conducted', 'extensive Exploratory Data Analysis (EDA) utilizing Pandas, Seaborn, and Plotly to engineer automated marketing trend visualizations.');
  y += 2;

  // Project 2
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.setTextColor(15, 23, 42);
  doc.text('Car Price Prediction System', margin, y);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.text('2026', pageWidth - margin, y, { align: 'right' });
  y += 10;

  doc.setFont('helvetica', 'italic');
  doc.setFontSize(8);
  doc.setTextColor(71, 85, 105);
  doc.text('Python • Random Forest • Scikit-learn • Streamlit • Pandas', margin, y);
  y += 9.5;

  addBullet('Engineered', 'an end-to-end Machine Learning pipeline to predict the resale value of used cars based on vehicle age, mileage, fuel type, and transmission.');
  addBullet('Trained and optimized', 'a Random Forest Regressor model using Scikit-learn with robust data preprocessing and feature engineering.');
  addBullet('Deployed', 'an interactive web application using Streamlit and Matplotlib, enabling users to receive real-time automobile price estimations.');
  y += 2;

  // Project 3
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.setTextColor(15, 23, 42);
  doc.text('Interactive Portfolio Hub', margin, y);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.text('2026', pageWidth - margin, y, { align: 'right' });
  y += 10;

  doc.setFont('helvetica', 'italic');
  doc.setFontSize(8);
  doc.setTextColor(71, 85, 105);
  doc.text('HTML5 • CSS3 • JavaScript (ES6) • GSAP • EmailJS API', margin, y);
  y += 9.5;

  addBullet('Designed and developed', 'a responsive portfolio featuring a modern glassmorphic UI, dynamic project galleries, and modal preview systems.');
  addBullet('Engineered', 'immersive fluid animations, interactive micro-interactions, and custom starfield backgrounds utilizing GSAP and HTML5 Canvas APIs.');
  addBullet('Integrated', 'browser-side configurations, persistent dark/light theme toggles, and a serverless contact form processed via EmailJS.');
  y += 3;

  // 6. CERTIFICATIONS
  addSectionHeading('Certifications');
  addBullet('', 'Data Science Foundations – Skill India (Completed)');
  addBullet('', 'Cyber Security Professional – Skill India (Completed)');
  addBullet('', 'Generative AI for Business – LearningGT (Completed)');
  y += 3;

  // 7. CORE COMPETENCIES & LANGUAGES
  addSectionHeading('Core Competencies & Languages');
  addBullet('Analytical Problem Solving:', 'Experienced in analyzing complex data trends and debugging software issues.');
  addBullet('Languages:', 'English (Professional Proficiency), Hindi (Native / Bilingual)');
  addBullet('Interests:', 'AI Automation, Cyber Security Audits, Bug Bounty Hunting, Speech Recognition systems');

  return doc;
}

export function getActiveResumePdfDataUrl(attachedPdf?: AttachedResumePdf | null): string {
  if (attachedPdf && attachedPdf.fileDataUrl) {
    return attachedPdf.fileDataUrl;
  }
  const doc = createOfficialResumePdf();
  return doc.output('datauristring');
}

export function downloadResumePdf(attachedPdf?: AttachedResumePdf | null): void {
  if (attachedPdf && attachedPdf.fileDataUrl) {
    const link = document.createElement('a');
    link.href = attachedPdf.fileDataUrl;
    link.download = attachedPdf.fileName || 'Nitish_Kumar_Resume.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    return;
  }
  // Download official pre-rendered Nitish_Kumar_Resume.pdf
  const link = document.createElement('a');
  link.href = '/Nitish_Kumar_Resume.pdf';
  link.download = 'Nitish_Kumar_Resume.pdf';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
