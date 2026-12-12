/**
 * projectsData.ts - Authentic Projects for Nitish Kumar
 * Directly integrated from https://protfolio-web-silk-pi.vercel.app/
 */

export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  category: string;
  description: string;
  tech: string[];
  githubUrl: string;
  liveUrl: string;
  image?: string;
  mockupType?: 'car-prediction' | 'sales-prediction' | 'cafe-management' | 'portfolio' | 'generic';
  accentColor?: string;
  isCustom?: boolean;
}

export const INITIAL_PROJECTS: ProjectItem[] = [
  {
    id: 'car-price-prediction',
    number: '01',
    title: 'Car Price Prediction',
    category: 'MACHINE LEARNING · PYTHON',
    description:
      'The model is trained on historical car data and predicts the estimated resale price of a car using Random Forest Regressor and Streamlit.',
    tech: ['Python', 'Streamlit', 'NumPy', 'Pandas', 'Random Forest'],
    githubUrl: 'https://github.com/Nitish-kumar9570/Car-Price-Prediction/tree/main',
    liveUrl: 'https://nitish-kumar9570-car-price-prediction-app-s2uvmr.streamlit.app/',
    image: '/image/Car_prediction_project.png',
    mockupType: 'car-prediction',
    accentColor: '#2563EB',
  },
  {
    id: 'sales-prediction',
    number: '02',
    title: 'Sales Prediction Dashboard',
    category: 'MACHINE LEARNING · PREDICTIVE ANALYTICS',
    description:
      'Sales Prediction Dashboard built with Machine Learning and Streamlit for forecasting sales, analyzing advertising impact, and generating marketing insights through interactive visualizations.',
    tech: ['Python', 'Regression', 'Streamlit', 'Matplotlib', 'Seaborn', 'Pandas'],
    githubUrl: 'https://github.com/Nitish-kumar9570/sales_prediction_project/tree/main',
    liveUrl: 'https://nitish-kumar9570-sales-prediction-project-app-6t771l.streamlit.app/',
    image: '/image/sales_predection.png',
    mockupType: 'sales-prediction',
    accentColor: '#10B981',
  },
  {
    id: 'cafe-management',
    number: '03',
    title: 'Cafe Management System',
    category: 'CLI APPLICATION · ALGORITHMS',
    description:
      'A terminal-based restaurant billing system that automates the ordering process. It manages a dynamic menu dictionary, handles multi-item cart additions with custom quantities, validates user inputs, and generates automated bill invoices with percentage-based discount logic.',
    tech: ['Python', 'CLI Application', 'Data Structures', 'Billing Logic'],
    githubUrl: 'https://github.com/Nitish-kumar9570',
    liveUrl: 'https://github.com/Nitish-kumar9570',
    image: '/image/cafe_management.png',
    mockupType: 'cafe-management',
    accentColor: '#F59E0B',
  },
  {
    id: 'omnicraft-all-in-one-tool',
    number: '04',
    title: 'OmniCraft (All-in-One Tool)',
    category: 'SIDE PROJECT · WEB UTILITIES',
    description:
      'An all-in-one web studio offering 239+ high-performance digital utilities across PDF processing, image optimization, file conversion, calculators, developer tools, cybersecurity, and text formatting — engineered for 100% client-side privacy, instant ⌘K search, intent-driven navigation, and zero paywalls.',
    tech: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Supabase', 'PDF-Lib'],
    githubUrl: 'https://github.com/Nitish-kumar9570/OmniCraft--All-in-one-Tool-',
    liveUrl: 'https://omni-craft-all-in-one-tool.vercel.app/',
    image: '/image/omnicraft_tool.png',
    mockupType: 'generic',
    accentColor: '#7C3AED',
  },
];

const STORAGE_KEY = 'nk_projects_data';

export function getStoredProjects(): ProjectItem[] {
  if (typeof window === 'undefined') return INITIAL_PROJECTS;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return INITIAL_PROJECTS;
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed) && parsed.length > 0) {
      const omniCraftProject = INITIAL_PROJECTS.find((p) => p.id === 'omnicraft-all-in-one-tool');
      let migrated = false;
      const updated = parsed.map((item: ProjectItem) => {
        if ((item.id === 'portfolio-hub' || item.id === 'omnicraft-all-in-one-tool') && omniCraftProject) {
          if (item.id === 'portfolio-hub' || (item.image && item.image.includes('/assets/aistudio/'))) {
            migrated = true;
            return omniCraftProject;
          }
        }
        return item;
      });
      if (migrated) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      }
      return updated;
    }
  } catch (e) {
    console.error('Failed to parse stored projects:', e);
  }
  return INITIAL_PROJECTS;
}

export function saveStoredProjects(projects: ProjectItem[]): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(projects));
  } catch (e) {
    console.error('Failed to save projects:', e);
  }
}
