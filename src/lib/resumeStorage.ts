/**
 * resumeStorage.ts - Official A4 Resume PDF Generator & Store for Nitish Kumar
 * Matches the classic Outfit + Inter executive LaTeX resume layout with generous
 * inter-section breathing room, inline bold highlights, and clean page flow.
 */

import { jsPDF } from 'jspdf';

export interface AttachedResumePdf {
  fileName: string;
  fileSize: number;
  fileDataUrl: string;
  updatedAt: string;
  isCustom: boolean;
}

export interface EmbeddedFontBuffers {
  interRegular?: string;
  interMedium?: string;
  interSemiBold?: string;
  interBold?: string;
  interMediumItalic?: string;
  outfitBold?: string;
  outfitExtraBold?: string;
}

const STORAGE_KEY = 'nk_attached_resume_pdf';
export const OFFICIAL_RESUME_PDF_URL = '/Nitish_Kumar_Resume.pdf?v=20260414';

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

interface TextRun {
  text: string;
  bold?: boolean;
}

/**
 * Generates an executive Outfit + Inter A4 resume PDF for Nitish Kumar
 * with generous inter-section spacing, crisp typography, and zero split entries.
 */
export function createOfficialResumePdf(fonts?: EmbeddedFontBuffers): jsPDF {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'pt',
    format: 'a4',
  });

  // Register embedded Inter & Outfit TrueType fonts when provided
  let hasInter = false;
  let hasOutfit = false;

  if (fonts?.interRegular && fonts?.interBold && fonts?.interMediumItalic) {
    doc.addFileToVFS('Inter-Regular.ttf', fonts.interRegular);
    doc.addFont('Inter-Regular.ttf', 'Inter', 'normal');

    doc.addFileToVFS('Inter-Bold.ttf', fonts.interBold);
    doc.addFont('Inter-Bold.ttf', 'Inter', 'bold');

    doc.addFileToVFS('Inter-MediumItalic.ttf', fonts.interMediumItalic);
    doc.addFont('Inter-MediumItalic.ttf', 'Inter', 'italic');

    if (fonts.interSemiBold) {
      doc.addFileToVFS('Inter-SemiBold.ttf', fonts.interSemiBold);
      doc.addFont('Inter-SemiBold.ttf', 'InterSemi', 'normal');
    }
    if (fonts.interMedium) {
      doc.addFileToVFS('Inter-Medium.ttf', fonts.interMedium);
      doc.addFont('Inter-Medium.ttf', 'InterMedium', 'normal');
    }
    hasInter = true;
  }

  if (fonts?.outfitExtraBold && fonts?.outfitBold) {
    doc.addFileToVFS('Outfit-ExtraBold.ttf', fonts.outfitExtraBold);
    doc.addFont('Outfit-ExtraBold.ttf', 'Outfit', 'bold');

    doc.addFileToVFS('Outfit-Bold.ttf', fonts.outfitBold);
    doc.addFont('Outfit-Bold.ttf', 'Outfit', 'normal');
    hasOutfit = true;
  }

  const BODY_FONT = hasInter ? 'Inter' : 'helvetica';
  const SEMI_FONT = hasInter && fonts?.interSemiBold ? 'InterSemi' : BODY_FONT;
  const HEADING_FONT = hasOutfit ? 'Outfit' : BODY_FONT;

  const setBodyRegular = () => doc.setFont(BODY_FONT, 'normal');
  const setBodySemiBold = () => {
    if (SEMI_FONT === 'InterSemi') {
      doc.setFont('InterSemi', 'normal');
    } else {
      doc.setFont(BODY_FONT, 'bold');
    }
  };
  const setBodyBold = () => doc.setFont(BODY_FONT, 'bold');
  const setBodyItalic = () => doc.setFont(BODY_FONT, 'italic');
  const setHeadingBold = () => doc.setFont(HEADING_FONT, 'bold');

  const pageWidth = doc.internal.pageSize.getWidth(); // 595.28 pt
  const pageHeight = doc.internal.pageSize.getHeight(); // 841.89 pt
  const marginX = 42;
  const marginTop = 42;
  const marginBottom = 42;
  const contentWidth = pageWidth - marginX * 2; // 511.28 pt
  let y = marginTop;

  const COLORS = {
    black: [0, 0, 0] as [number, number, number],
    heading: [15, 23, 42] as [number, number, number],
    body: [24, 34, 48] as [number, number, number],
    profile: [51, 65, 85] as [number, number, number],
    separator: [203, 213, 225] as [number, number, number],
    rule: [15, 23, 42] as [number, number, number],
  };

  const ensureSpace = (needed: number) => {
    if (y + needed > pageHeight - marginBottom) {
      doc.addPage();
      y = marginTop;
    }
  };

  /**
   * Renders rich text consisting of normal and semi-bold/bold inline runs with accurate
   * word-level wrapping and zero right-margin overflow.
   */
  const renderRichRuns = (
    startX: number,
    maxWidth: number,
    runs: TextRun[],
    fontSize: number,
    lineHeight: number,
    bodyColor: [number, number, number] = COLORS.body,
    useFullBold = false
  ) => {
    interface WordToken {
      word: string;
      bold: boolean;
      width: number;
    }

    doc.setFontSize(fontSize);

    // Measure space width in regular body font
    setBodyRegular();
    const spaceW = doc.getTextWidth(' ');

    const tokens: WordToken[] = [];
    for (const run of runs) {
      const parts = run.text.split(/\s+/).filter(Boolean);
      for (const word of parts) {
        if (run.bold) {
          if (useFullBold) setBodyBold();
          else setBodySemiBold();
        } else {
          setBodyRegular();
        }
        tokens.push({
          word,
          bold: !!run.bold,
          width: doc.getTextWidth(word),
        });
      }
    }

    // Group tokens into wrapped lines
    const lines: WordToken[][] = [];
    let currentLine: WordToken[] = [];
    let currentW = 0;

    for (const tok of tokens) {
      const addedW = currentLine.length === 0 ? tok.width : spaceW + tok.width;
      if (currentLine.length > 0 && currentW + addedW > maxWidth) {
        lines.push(currentLine);
        currentLine = [tok];
        currentW = tok.width;
      } else {
        currentLine.push(tok);
        currentW += addedW;
      }
    }
    if (currentLine.length > 0) lines.push(currentLine);

    ensureSpace(lines.length * lineHeight + 2);

    for (let li = 0; li < lines.length; li++) {
      const line = lines[li];
      let x = startX;
      for (let ti = 0; ti < line.length; ti++) {
        const tok = line[ti];
        const nextTok = line[ti + 1];
        if (tok.bold) {
          if (useFullBold) setBodyBold();
          else setBodySemiBold();
          doc.setTextColor(...COLORS.heading);
        } else {
          setBodyRegular();
          doc.setTextColor(...bodyColor);
        }
        doc.text(tok.word, x, y);
        const nextStartsWithPunct = nextTok && /^[.,;:!?)]/.test(nextTok.word);
        x += tok.width + (nextStartsWithPunct ? 0 : spaceW);
      }
      if (li < lines.length - 1) {
        y += lineHeight;
      }
    }

    y += lineHeight;
  };

  // =========================================================================
  // 1. EXECUTIVE HEADER (Centered Outfit + Inter Style matching reference)
  // =========================================================================
  setHeadingBold();
  doc.setFontSize(20.5);
  doc.setTextColor(...COLORS.black);
  doc.text('NITISH KUMAR', pageWidth / 2, y, { align: 'center', charSpace: 0.4 });
  y += 17;

  // Contact row — crisp dark text with subtle vertical dividers & clickable PDF links
  setBodyRegular();
  doc.setFontSize(8.9);

  const contactParts: Array<{ text: string; url?: string; isSep?: boolean }> = [
    { text: '+91 9570170283', url: 'tel:+919570170283' },
    { text: '   |   ', isSep: true },
    { text: 'nk765435@gmail.com', url: 'mailto:nk765435@gmail.com' },
    { text: '   |   ', isSep: true },
    { text: 'github.com/Nitish-kumar9570', url: 'https://github.com/Nitish-kumar9570' },
    { text: '   |   ', isSep: true },
    { text: 'linkedin.com/in/nitishkumar7654', url: 'https://www.linkedin.com/in/nitishkumar7654/' },
  ];

  const totalContactWidth = contactParts.reduce((acc, part) => acc + doc.getTextWidth(part.text), 0);
  let cx = (pageWidth - totalContactWidth) / 2;

  for (const part of contactParts) {
    const w = doc.getTextWidth(part.text);
    if (part.isSep) {
      doc.setTextColor(...COLORS.separator);
      doc.text(part.text, cx, y);
    } else {
      doc.setTextColor(...COLORS.heading);
      doc.text(part.text, cx, y);
      if (part.url && !part.url.startsWith('tel:')) {
        doc.link(cx, y - 9, w, 12, { url: part.url });
      }
    }
    cx += w;
  }
  y += 14.5;

  // Location & focus subtitle (SemiBold crisp dark)
  setBodySemiBold();
  doc.setFontSize(8.8);
  doc.setTextColor(...COLORS.heading);
  doc.text(
    'Aligarh, Uttar Pradesh, India  •  Data Analysis  •  Computer Networking  •  Cyber Security Fundamentals',
    pageWidth / 2,
    y,
    { align: 'center' }
  );
  y += 22;

  // Helper: Classic Section Heading with generous spacing above & below
  let isFirstSection = true;
  const addSectionHeading = (title: string, minContentHeight = 46) => {
    if (!isFirstSection) {
      y += 14; // Generous breathing room between sections
    }
    isFirstSection = false;
    ensureSpace(minContentHeight + 22);

    setHeadingBold();
    doc.setFontSize(10.2);
    doc.setTextColor(...COLORS.black);
    doc.text(title.toUpperCase(), marginX, y, { charSpace: 0.65 });
    y += 4;
    doc.setDrawColor(...COLORS.rule);
    doc.setLineWidth(0.75);
    doc.line(marginX, y, pageWidth - marginX, y);
    y += 14;
  };

  // Helper: Entry Header (Bold left title + right timeline, crisp italic subheader)
  const addEntryHeader = (
    title: string,
    timeline: string,
    subtitle: string,
    location?: string,
    estimatedEntryHeight = 58
  ) => {
    ensureSpace(estimatedEntryHeight);

    setBodyBold();
    doc.setFontSize(9.4);
    doc.setTextColor(...COLORS.black);
    doc.text(title, marginX, y);

    setBodyBold();
    doc.setFontSize(8.9);
    doc.setTextColor(...COLORS.black);
    doc.text(timeline, pageWidth - marginX, y, { align: 'right' });
    y += 12.5;

    setBodyItalic();
    doc.setFontSize(8.6);
    doc.setTextColor(...COLORS.heading);
    doc.text(subtitle, marginX, y);
    if (location) {
      doc.text(location, pageWidth - marginX, y, { align: 'right' });
    }
    y += 13.5;
  };

  // Helper: Airy hanging-indent bullet supporting inline bold segments
  const addBullet = (runs: TextRun[], useFullBold = false) => {
    const bulletX = marginX + 6;
    const textX = marginX + 16;
    const textW = contentWidth - 16;
    const fontSize = 8.7;
    const lineHeight = 13;

    ensureSpace(lineHeight + 3);
    setBodyBold();
    doc.setFontSize(9.2);
    doc.setTextColor(...COLORS.black);
    doc.text('•', bulletX, y);

    renderRichRuns(textX, textW, runs, fontSize, lineHeight, COLORS.body, useFullBold);
    y += 2;
  };

  // =========================================================================
  // 2. PROFESSIONAL PROFILE
  // =========================================================================
  addSectionHeading('Professional Profile', 62);
  renderRichRuns(
    marginX,
    contentWidth,
    [
      {
        text: 'Analytical and detail-oriented Bachelor of Computer Applications (BCA) undergraduate at Mangalayatan University with a core focus on Data Analysis and Computer Networking, complemented by Cyber Security fundamentals. Skilled in Python, SQL, Pandas, NumPy, Power BI, and Scikit-learn for data cleaning, Exploratory Data Analysis (EDA), KPI visualization, and predictive modeling. Grounded in TCP/IP protocols, the OSI model, routing fundamentals, network defense, and Linux environments (Kali Linux, Parrot OS), with part-time experience building practical web utilities.',
      },
    ],
    8.8,
    13.4,
    COLORS.profile
  );

  // =========================================================================
  // 3. EDUCATION
  // =========================================================================
  addSectionHeading('Education', 95);

  addEntryHeader(
    'Mangalayatan University',
    '2024 – Present',
    'Bachelor of Computer Applications (BCA) — Final Year',
    'Aligarh, UP',
    95
  );
  addBullet([
    { text: 'Core coursework in ' },
    {
      text: 'Data Analysis, Computer Networking (TCP/IP, OSI Model, Routing), Relational Database Management (DBMS/SQL)',
      bold: true,
    },
    { text: ', Data Structures & Algorithms, and Operating Systems.' },
  ]);
  addBullet([
    { text: 'Building practical ' },
    { text: 'data analysis, EDA, and predictive modeling workflows', bold: true },
    { text: ' using Python, Pandas, NumPy, Matplotlib, Seaborn, Scikit-learn, and Streamlit.' },
  ]);
  addBullet([
    { text: 'Practicing ' },
    { text: 'network protocol analysis, network defense, and vulnerability assessment', bold: true },
    { text: ' in ' },
    { text: 'Kali Linux and Parrot OS', bold: true },
    { text: ' environments.' },
  ]);
  y += 7;

  addEntryHeader(
    'Bihar School Examination Board (BSEB)',
    '2021 – 2023',
    '12th Standard — Intermediate (PCM Stream)',
    'Patna, Bihar',
    52
  );
  addBullet([
    {
      text: 'Graduated with focus in Mathematics, Physics, and Chemistry, developing strong quantitative reasoning, probability, and analytical problem-solving skills.',
    },
  ]);
  y += 7;

  addEntryHeader(
    'Bihar School Examination Board (BSEB)',
    '2020 – 2021',
    '10th Standard — High School Matriculation',
    'Patna, Bihar',
    32
  );

  // =========================================================================
  // 4. TECHNICAL SKILLS
  // =========================================================================
  addSectionHeading('Technical Skills', 90);
  const skillCategories = [
    {
      label: 'Data Analysis & Visualization:',
      value:
        'Python (Proficient), Pandas, NumPy, Power BI, SQL (DBMS), Exploratory Data Analysis (EDA), Matplotlib, Seaborn, Scikit-Learn',
    },
    {
      label: 'Computer Networking & Security:',
      value:
        'TCP/IP & OSI Model, Subnetting & Routing, Network Protocols, Network Defense, Kali Linux, Parrot OS, Vulnerability Assessment, Threat Analysis',
    },
    {
      label: 'Programming & Systems:',
      value: 'Python, SQL, C++, JavaScript, HTML5 / CSS3, Linux / Bash, Git & GitHub',
    },
    {
      label: 'Tools & Side Utilities:',
      value: 'Streamlit, Jupyter Notebook, MS Excel, VS Code, OpenCV, Next.js / React (Part-Time)',
    },
  ];

  for (const sc of skillCategories) {
    renderRichRuns(
      marginX,
      contentWidth,
      [
        { text: sc.label, bold: true },
        { text: sc.value },
      ],
      8.7,
      13.2,
      COLORS.body,
      true
    );
    y += 3.5;
  }

  // =========================================================================
  // 5. TECHNICAL PROJECTS
  // =========================================================================
  addSectionHeading('Technical Projects', 96);

  addEntryHeader(
    'Sales Prediction & Marketing Analytics Dashboard',
    '2026',
    'Python • Pandas • Linear Regression • Scikit-learn • Streamlit • Matplotlib • Seaborn',
    undefined,
    92
  );
  addBullet([
    { text: 'Analyzed', bold: true },
    {
      text: 'multi-channel advertising and sales datasets through structured Exploratory Data Analysis (EDA) using Pandas, Matplotlib, and Seaborn to uncover key revenue drivers.',
    },
  ]);
  addBullet([
    { text: 'Built and deployed', bold: true },
    {
      text: 'a Linear Regression forecasting model in Scikit-learn with an interactive Streamlit dashboard enabling real-time scenario analysis and marketing ROI insights.',
    },
  ]);
  y += 8;

  addEntryHeader(
    'Car Price Prediction System',
    '2026',
    'Python • Pandas • NumPy • Random Forest • Scikit-learn • Streamlit',
    undefined,
    92
  );
  addBullet([
    { text: 'Processed and cleaned', bold: true },
    {
      text: 'historical automobile datasets using Pandas and NumPy, applying categorical encoding and feature engineering across age, mileage, fuel type, and transmission.',
    },
  ]);
  addBullet([
    { text: 'Trained and published', bold: true },
    {
      text: 'a Random Forest Regressor in Scikit-learn deployed on Streamlit Cloud for instant, data-driven vehicle resale valuations.',
    },
  ]);
  y += 8;

  addEntryHeader(
    'Cafe Management System',
    '2025',
    'Python • CLI Application • Data Structures • Billing Logic',
    undefined,
    66
  );
  addBullet([
    { text: 'Built', bold: true },
    {
      text: 'a terminal-based restaurant ordering and billing automation system with dynamic dictionary structures, multi-item cart tracking, input validation, and percentage-based discount invoicing.',
    },
  ]);
  y += 8;

  addEntryHeader(
    'OmniCraft — All-in-One Digital Utility Studio (Side Project)',
    '2026',
    'Next.js • TypeScript • Tailwind CSS • Supabase • PDF-Lib',
    undefined,
    66
  );
  addBullet([
    { text: 'Created', bold: true },
    {
      text: 'a privacy-focused web utility platform hosting 239+ browser-local tools (PDF, image, converters, calculators, developer & security utilities) with instant Cmd+K search and zero server uploads.',
    },
  ]);

  // =========================================================================
  // 6. CERTIFICATIONS
  // =========================================================================
  addSectionHeading('Certifications', 95);
  addBullet([{ text: 'Cyber Security', bold: true }, { text: '– Skill India (NSDC) (2025)' }]);
  addBullet([
    { text: 'Certificate in Cyber Security Fundamentals', bold: true },
    { text: '– Grant Thornton Bharat (LearningGT) (April 2026)' },
  ]);
  addBullet([
    { text: 'Marketing Automation E-learning Programme', bold: true },
    { text: '– Grant Thornton Bharat (LearningGT) (March 2026)' },
  ]);
  addBullet([
    { text: 'Generative AI for Business E-learning Programme', bold: true },
    { text: '– Grant Thornton Bharat (LearningGT) (2026)' },
  ]);
  addBullet([
    { text: 'Introduction to Artificial Intelligence', bold: true },
    { text: '– Simplilearn (2025)' },
  ]);

  // =========================================================================
  // 7. CORE COMPETENCIES & LANGUAGES
  // =========================================================================
  addSectionHeading('Core Competencies & Languages', 70);
  addBullet(
    [
      { text: 'Core Strengths:', bold: true },
      {
        text: 'Data Cleaning & EDA, Power BI Reporting, Predictive Analytics, TCP/IP & OSI Networking, and Network Defense Fundamentals.',
      },
    ],
    true
  );
  addBullet(
    [
      { text: 'Languages:', bold: true },
      { text: 'English (Professional Proficiency), Hindi (Native / Bilingual)' },
    ],
    true
  );
  addBullet(
    [
      { text: 'Interests:', bold: true },
      {
        text: 'Data Analytics & Business Intelligence, Computer Networking & Protocols, Network Defense & Cyber Security',
      },
    ],
    true
  );

  return doc;
}

export function getActiveResumePdfDataUrl(attachedPdf?: AttachedResumePdf | null): string {
  if (attachedPdf && attachedPdf.fileDataUrl) {
    return attachedPdf.fileDataUrl;
  }
  return OFFICIAL_RESUME_PDF_URL;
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
  const link = document.createElement('a');
  link.href = OFFICIAL_RESUME_PDF_URL;
  link.download = 'Nitish_Kumar_Resume.pdf';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
