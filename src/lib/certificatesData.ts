/**
 * certificatesData.ts - Authentic Professional Credentials for Nitish Kumar
 * Directly integrated from https://protfolio-web-silk-pi.vercel.app/
 */

export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  year: string;
  credentialId: string;
  category: 'all' | 'web' | 'data' | 'cloud' | 'ai';
  description: string;
  skills: string[];
  verificationUrl: string;
  logoType: 'google' | 'meta' | 'udemy' | 'aws' | 'ibm' | 'harvard' | 'custom' | 'skill-india' | 'learning-gt' | 'simplilearn';
  imageUrl?: string;
  pdfUrl?: string;
  badge?: string;
  accentColor?: string;
  isCustom?: boolean;
}

export const INITIAL_CERTIFICATES: CertificateItem[] = [
  {
    id: 'cyber-security',
    title: 'Cyber Security',
    issuer: 'Skill India - NSDC',
    year: '2025',
    credentialId: 'SKILL-INDIA-CYBER-2025',
    category: 'cloud',
    description:
      'Certified in Cyber Security by Skill India, with knowledge of network security, ethical hacking fundamentals, vulnerability assessment, and data protection techniques.',
    skills: ['Network Security', 'Ethical Hacking', 'Vulnerability Assessment', 'Data Protection', 'Kali Linux', 'Parrot OS'],
    verificationUrl: 'https://www.skillindiadigital.gov.in',
    logoType: 'skill-india',
    imageUrl: '/image/cretificate_skillindia.png',
    badge: 'GOVERNMENT',
    accentColor: '#10B981',
  },
  {
    id: 'gen-ai',
    title: 'Generative AI for Business E-learning programme',
    issuer: 'Learning GT',
    year: '2026',
    credentialId: 'LGT-GENAI-2026-NK',
    category: 'ai',
    description:
      'Completed the Generative AI for Business E-learning Programme, gaining practical knowledge of AI-driven tools, prompt engineering, and automation to improve business productivity, decision-making, and digital workflows.',
    skills: ['Generative AI', 'Prompt Engineering', 'AI Automation', 'Digital Workflows', 'Business Decision-Making'],
    verificationUrl: 'https://learninggt.com',
    logoType: 'learning-gt',
    imageUrl: '/image/Certificate_of_completion_GenAI_.png',
    badge: '2026',
    accentColor: '#8B5CF6',
  },
  {
    id: 'marketing-automation',
    title: 'Marketing Automation E-learning programme',
    issuer: 'Learning GT',
    year: '2026',
    credentialId: 'mwJEhZx4Is',
    category: 'data',
    description:
      'Successfully completed Grant Thornton Bharat’s Marketing Automation E-learning Programme on 24 March 2026, developing hands-on expertise in automated campaign workflows, lead nurturing funnels, audience segmentation, customer lifecycle engagement, and data-driven marketing analytics.',
    skills: ['Marketing Automation', 'Campaign Workflows', 'Lead Nurturing', 'Audience Segmentation', 'Marketing Analytics'],
    verificationUrl: 'https://learninggt.com',
    logoType: 'learning-gt',
    imageUrl: '/image/Certificate_Marketing_Automation.png',
    pdfUrl: '/certificates/Certificate_Marketing_Automation.pdf',
    badge: '2026',
    accentColor: '#6D28D9',
  },
  {
    id: 'cyber-security-fundamentals',
    title: 'Cyber Security Fundamentals',
    issuer: 'Learning GT',
    year: '2026',
    credentialId: 'RehkMZVuZJ',
    category: 'cloud',
    description:
      'Completed Grant Thornton Bharat’s Certificate in Cyber Security Fundamentals training program on 28 April 2026, strengthening foundational expertise in cyber threat landscapes, network defense principles, information risk management, security governance, and incident response.',
    skills: ['Cyber Security Fundamentals', 'Threat Analysis', 'Network Defense', 'Risk Management', 'Incident Response'],
    verificationUrl: 'https://learninggt.com',
    logoType: 'learning-gt',
    imageUrl: '/image/Certificate_Cyber_Security_Fundamentals.png',
    pdfUrl: '/certificates/Certificate_Cyber_Security_Fundamentals.pdf',
    badge: '2026',
    accentColor: '#EA580C',
  },
  {
    id: 'intro-ai',
    title: 'Introduction to Artificial Intelligence',
    issuer: 'Simpli Learn',
    year: '2025',
    credentialId: 'SIMPLI-AI-99410',
    category: 'ai',
    description:
      'Completed an introductory course in Artificial Intelligence, covering fundamental concepts such as machine learning, neural networks, data processing, and real-world AI applications.',
    skills: ['Artificial Intelligence', 'Machine Learning', 'Neural Networks', 'Data Processing', 'Computer Vision'],
    verificationUrl: 'https://www.simplilearn.com',
    logoType: 'simplilearn',
    imageUrl: '/image/Artificial_intelligance.png',
    badge: 'ADVANCED',
    accentColor: '#2563EB',
  },
];

const STORAGE_KEY = 'nk_certificates_data';

export function getStoredCertificates(): CertificateItem[] {
  if (typeof window === 'undefined') return INITIAL_CERTIFICATES;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return INITIAL_CERTIFICATES;
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed) && parsed.length > 0) {
      const existingIds = new Set(parsed.map((c: CertificateItem) => c.id));
      const hasLegacyAssetPath = parsed.some(
        (c: CertificateItem) => c.pdfUrl?.includes('/assets/aistudio/') || c.imageUrl?.includes('/assets/aistudio/')
      );
      const hasOutdatedDates = parsed.some(
        (c: CertificateItem) =>
          (c.id === 'cyber-security' || c.id === 'intro-ai') && c.year === '2024'
      );
      const needsSync =
        !existingIds.has('marketing-automation') ||
        !existingIds.has('cyber-security-fundamentals') ||
        existingIds.has('data-science') ||
        hasLegacyAssetPath ||
        hasOutdatedDates;
      if (needsSync) {
        const customCerts = parsed.filter((c: CertificateItem) => c.isCustom);
        const merged = [...INITIAL_CERTIFICATES, ...customCerts];
        localStorage.setItem(STORAGE_KEY, JSON.stringify(merged));
        return merged;
      }
      return parsed;
    }
  } catch (e) {
    console.error('Failed to parse stored certificates:', e);
  }
  return INITIAL_CERTIFICATES;
}

export function saveStoredCertificates(certs: CertificateItem[]): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(certs));
  } catch (e) {
    console.error('Failed to save certificates:', e);
  }
}
