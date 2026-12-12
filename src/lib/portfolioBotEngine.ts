/**
 * portfolioBotEngine.ts
 * 100% Local, Dynamic, Future-Proof Portfolio Knowledge & Intent Matching Engine
 * - Automatically indexes all projects from projectsData.ts (titles, tech, categories, descriptions, URLs).
 * - In the future, any added or updated project/certificate/skill is automatically detected and answered.
 * - Dynamic fuzzy and keyword matching for projects, tools, certifications, and academic background.
 * - Formats responses cleanly with structured headers and bullet points.
 * - Strict truthfulness: Zero hallucination, only answers verified portfolio data.
 */

import { getStoredProjects, ProjectItem } from './projectsData.ts';
import { getStoredCertificates, CertificateItem } from './certificatesData.ts';

export interface BotResponse {
  reply: string;
  modelUsed: string;
  isThinking?: boolean;
  links?: Array<{ title: string; url: string }>;
}

export type BotMode = 'general' | 'fast' | 'complex';

// Normalize query into clean lowercase alphanumeric tokens
function normalize(input: string): string {
  return input
    .toLowerCase()
    .replace(/[^\w\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

// Tokenize text into unique words of length > 2
function tokenize(text: string): string[] {
  return normalize(text)
    .split(/\s+/)
    .filter((w) => w.length > 1);
}

function escapeRegex(str: string): string {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

// Check if query contains any of the target words or phrases safely without regex crashes
function hasAny(query: string, terms: string[]): boolean {
  const qLower = query.toLowerCase();
  const qTokens = qLower.split(/\s+/);

  return terms.some((term) => {
    const t = term.toLowerCase();
    if (t.includes(' ')) {
      return qLower.includes(t);
    }
    if (qTokens.includes(t)) {
      return true;
    }
    try {
      const regex = new RegExp(`(^|\\W)${escapeRegex(t)}($|\\W)`, 'i');
      return regex.test(query);
    } catch {
      return qLower.includes(t);
    }
  });
}

// Calculate match score between user query and a project
function calculateProjectScore(query: string, project: ProjectItem): number {
  const q = normalize(query);
  const qTokens = tokenize(query);
  let score = 0;

  const titleNorm = normalize(project.title);
  const catNorm = normalize(project.category);
  const descNorm = normalize(project.description);
  const idNorm = normalize(project.id);
  const techNormList = project.tech.map((t) => normalize(t));

  // Exact title match in query
  if (q.includes(titleNorm)) {
    score += 15;
  }

  // Exact ID match in query
  if (q.includes(idNorm)) {
    score += 12;
  }

  // Title tokens match
  const titleTokens = tokenize(project.title);
  titleTokens.forEach((t) => {
    if (t !== 'app' && t !== 'system' && t !== 'project') {
      if (qTokens.includes(t)) score += 6;
      else if (q.includes(t)) score += 3;
    }
  });

  // Category match
  const catTokens = tokenize(project.category);
  catTokens.forEach((c) => {
    if (c.length > 3 && qTokens.includes(c)) score += 4;
  });

  // Technology match
  techNormList.forEach((tech) => {
    if (tech.length > 2 && (q.includes(tech) || qTokens.includes(tech))) {
      score += 5;
    }
  });

  // Description keywords match
  qTokens.forEach((qt) => {
    if (qt.length > 3 && descNorm.includes(qt)) {
      score += 1;
    }
  });

  return score;
}

// Dynamically format a single project card response
function formatProjectResponse(project: ProjectItem, mode: BotMode): BotResponse {
  const liveUrl = project.liveUrl && project.liveUrl !== '#' ? project.liveUrl : '';
  const githubUrl = project.githubUrl || 'https://github.com/Nitish-kumar9570';

  const links: Array<{ title: string; url: string }> = [];
  if (liveUrl) {
    links.push({ title: 'Launch Live Demo', url: liveUrl });
  }
  if (githubUrl) {
    links.push({ title: 'GitHub Repository', url: githubUrl });
  }

  if (mode === 'fast') {
    return {
      reply: `### ${project.title}
• **Category**: ${project.category}
• **Tech Stack**: ${project.tech.join(', ')}
• **Summary**: ${project.description}
• **Status**: ${liveUrl ? 'Live on Cloud & Open Source' : 'Open Source Repository'}`,
      modelUsed: 'Portfolio Engine · Fast',
      links,
    };
  }

  return {
    reply: `### ${project.title}
• **Category**: ${project.category}
• **Core Technologies**: ${project.tech.join(', ')}
• **Project Overview**: ${project.description}
• **Deployment & Code**: Fully deployed and open-sourced with verifiable source code and interactive user interface.`,
    modelUsed: mode === 'complex' ? 'Portfolio Engine · Deep Analysis' : 'Portfolio Engine · General',
    isThinking: mode === 'complex',
    links,
  };
}

export function generateLocalBotResponse(query: string, mode: BotMode = 'fast'): BotResponse {
  const q = normalize(query);

  if (!q) {
    return {
      reply: "Please enter a question about Nitish Kumar's projects, skills, education, or contact details.",
      modelUsed: 'Portfolio Knowledge Engine',
    };
  }

  // Dynamically load active projects and certificates from stored data
  const projects = getStoredProjects();
  const certs = getStoredCertificates();

  // 1. GREETINGS & INTRODUCTIONS
  if (
    hasAny(q, ['hi', 'hello', 'hey', 'namaste', 'greetings', 'sup', 'hola', 'kya hal']) ||
    q === 'hlo' ||
    q === 'hii'
  ) {
    const featuredTitles = projects.slice(0, 3).map((p) => p.title).join(', ');
    return {
      reply: `Hello! I am Nitish Kumar's AI Portfolio Assistant.\n\nAsk me directly about:\n• **Projects**: ${featuredTitles}, and more\n• **Skills**: Python, Machine Learning, Cyber Security, React, SQL\n• **Education**: BCA at Mangalayatan University (2024–Present)\n• **Certifications**: Skill India, Simplilearn, Learning GT\n• **Contact**: Email, Phone, LinkedIn, and Resume\n\nHow can I help you today?`,
      modelUsed: 'Portfolio Engine · Active Guide',
    };
  }

  // 2. ABOUT NITISH / BIO
  if (
    hasAny(q, ['who is nitish', 'about nitish', 'about you', 'introduce', 'who are you', 'tell me about nitish', 'biography', 'background', 'intro']) ||
    (hasAny(q, ['nitish', 'developer']) && hasAny(q, ['who', 'about', 'profile', 'koun hai', 'kon hai', 'batao']))
  ) {
    return {
      reply: `### About Nitish Kumar
Nitish Kumar is a BCA student at **Mangalayatan University**, Aligarh (2024–Present), specializing in Data Science, Machine Learning, Cyber Security (Bug Bounty & Vulnerability Assessment), and Modern Web Development.

• **Experience**: 2+ years of hands-on learning with **${projects.length}+ completed projects**.
• **Certifications**: Govt. certified by Skill India (Cyber Security & Data Science) and industry credentials in AI.
• **Current Focus**: Seeking research internships, machine learning applications, and software engineering opportunities.`,
      modelUsed: mode === 'complex' ? 'Portfolio Engine · Deep Analysis' : 'Portfolio Engine · General',
      isThinking: mode === 'complex',
      links: [
        { title: 'View Resume', url: '/resume/' },
        { title: 'GitHub Profile', url: 'https://github.com/Nitish-kumar9570' },
      ],
    };
  }

  // 3. DYNAMIC PROJECT SEARCH BY SPECIFIC TECHNOLOGY
  // e.g., "what projects use python?", "show me streamlit apps", "react projects"
  const techQueryMatches = projects.filter((p) =>
    p.tech.some((t) => q.includes(normalize(t)))
  );

  if (
    hasAny(q, ['which project', 'what project', 'projects use', 'projects with', 'projects in', 'apps in', 'built with']) &&
    techQueryMatches.length > 0
  ) {
    const list = techQueryMatches
      .map((p) => `• **${p.title}** (${p.category}): ${p.description}\n  - *Tech*: ${p.tech.join(', ')}`)
      .join('\n\n');

    return {
      reply: `### Projects matching your technology query:\n\n${list}`,
      modelUsed: 'Portfolio Engine · Tech Matcher',
      links: techQueryMatches.slice(0, 3).map((p) => ({
        title: p.title,
        url: p.liveUrl && p.liveUrl !== '#' ? p.liveUrl : p.githubUrl,
      })),
    };
  }

  // 4. DYNAMIC SPECIFIC PROJECT MATCHING
  // Computes relevance score for EVERY project in projectsData.ts (automatically handles newly added projects!)
  let highestScore = 0;
  let bestProject: ProjectItem | null = null;

  for (const project of projects) {
    const score = calculateProjectScore(query, project);
    if (score > highestScore) {
      highestScore = score;
      bestProject = project;
    }
  }

  // If a specific project has a strong match (threshold >= 5), return its formatted details
  if (bestProject && highestScore >= 5) {
    return formatProjectResponse(bestProject, mode);
  }

  // 5. ALL PROJECTS OVERVIEW
  if (
    hasAny(q, ['projects', 'project', 'work', 'selected work', 'what have you built', 'what did you make', 'kya banaya', 'projects list', 'all work'])
  ) {
    const list = projects
      .map(
        (p, idx) =>
          `• **${p.title}** (${p.category})\n  - *Tech*: ${p.tech.join(', ')}\n  - *Summary*: ${p.description}`
      )
      .join('\n\n');

    return {
      reply: `### Nitish Kumar's Project Archive (${projects.length} Projects)\n\n${list}\n\nYou can click below to explore the dedicated full-page project showcase or view live repositories:`,
      modelUsed: mode === 'complex' ? 'Portfolio Engine · Deep Analysis' : 'Portfolio Engine · General',
      isThinking: mode === 'complex',
      links: [
        { title: 'Open Dedicated Projects Page', url: '#/projects' },
        { title: 'GitHub Repositories', url: 'https://github.com/Nitish-kumar9570?tab=repositories' },
      ],
    };
  }

  // 6. DYNAMIC CERTIFICATIONS MATCHING
  // Check if query matches any specific certificate
  const certMatch = certs.find((c) => {
    const titleNorm = normalize(c.title);
    const issuerNorm = normalize(c.issuer);
    const idNorm = normalize(c.credentialId);
    return q.includes(titleNorm) || q.includes(issuerNorm) || q.includes(idNorm);
  });

  if (certMatch) {
    return {
      reply: `### ${certMatch.title}
• **Issuing Authority**: ${certMatch.issuer}
• **Credential ID**: \`${certMatch.credentialId}\`
• **Year**: ${certMatch.year}
• **Key Skills Covered**: ${certMatch.skills.join(', ')}
• **Summary**: ${certMatch.description}`,
      modelUsed: 'Portfolio Engine · Verified Certificate',
      links: [
        { title: 'Verify Credential Online', url: certMatch.verificationUrl },
        { title: 'Certifications Carousel', url: '/#certifications' },
      ],
    };
  }

  // All certifications query
  if (
    hasAny(q, ['certification', 'certifications', 'certificate', 'certificates', 'credentials', 'license', 'skill india', 'simplilearn', 'learning gt'])
  ) {
    const certList = certs
      .map((c) => `• **${c.title}** by *${c.issuer}* (${c.year})\n  - Credential ID: \`${c.credentialId}\`\n  - Skills: ${c.skills.slice(0, 4).join(', ')}`)
      .join('\n\n');

    return {
      reply: `### Verified Professional Certifications (${certs.length} Credentials)\n\n${certList}\n\nAll certificates are issued by verified government portals or industry academies.`,
      modelUsed: 'Portfolio Engine · Certifications',
      links: [
        { title: 'Certifications Section', url: '/#certifications' },
        { title: 'Skill India Digital Portal', url: 'https://www.skillindiadigital.gov.in' },
      ],
    };
  }

  // 7. CYBER SECURITY & ETHICAL HACKING
  if (
    hasAny(q, ['cyber security', 'cybersecurity', 'security', 'ethical hacking', 'hacking', 'kali', 'parrot', 'bug bounty', 'vulnerability', 'penetration testing', 'pen testing', 'osint', 'network security'])
  ) {
    return {
      reply: `### Cyber Security & Ethical Hacking
• **Certification**: Certified in Cyber Security by **Skill India (NSDC)** (Credential ID: \`SKILL-INDIA-CYBER-2024\`).
• **Tools & Systems**: Kali Linux, Parrot OS, Linux CLI, Bash Scripting.
• **Core Competencies**:
  - Web application vulnerability auditing & bug bounty reconnaissance
  - Network security & protocols analysis
  - OSINT investigation techniques
  - Data protection & defense-in-depth principles.`,
      modelUsed: 'Portfolio Engine · Cyber Security',
      links: [
        { title: 'Verify Skill India Certificate', url: 'https://www.skillindiadigital.gov.in' },
      ],
    };
  }

  // 8. MACHINE LEARNING & ARTIFICIAL INTELLIGENCE
  if (
    hasAny(q, ['machine learning', 'ml', 'artificial intelligence', 'ai', 'data science', 'scikit', 'pandas', 'numpy', 'genai', 'generative ai'])
  ) {
    const mlProjects = projects.filter((p) => p.category.includes('MACHINE LEARNING'));
    const mlProjectNames = mlProjects.map((p) => p.title).join(', ');

    return {
      reply: `### Machine Learning & Data Science
• **Core Toolkit**: Python, Scikit-learn, Pandas, NumPy, Matplotlib, Seaborn, Streamlit.
• **Algorithms Applied**: Supervised Learning (Random Forest Regressor, Linear & Multiple Regression), Feature Engineering, Exploratory Data Analysis (EDA).
• **Deployed ML Projects**: ${mlProjectNames || 'Car Price Prediction, Sales Prediction Dashboard'}.
• **Certifications**: Generative AI for Business (Learning GT, 2026) and Introduction to AI (Simplilearn, 2024).`,
      modelUsed: 'Portfolio Engine · Machine Learning',
      links: mlProjects.slice(0, 2).map((p) => ({
        title: p.title,
        url: p.liveUrl && p.liveUrl !== '#' ? p.liveUrl : p.githubUrl,
      })),
    };
  }

  // 9. GENERAL SKILLS / TECH STACK
  if (
    hasAny(q, ['skills', 'skill', 'tech stack', 'technologies', 'technology', 'tools', 'languages', 'programming languages', 'stack', 'what can you do', 'competencies'])
  ) {
    return {
      reply: `### Technical Toolbelt & Skills
• **Programming Languages**: Python (ML & algorithms), C++ (Data structures), TypeScript, JavaScript, SQL.
• **Machine Learning & Data**: Scikit-Learn, Pandas, NumPy, Streamlit, Matplotlib, Seaborn, OpenCV, Power BI.
• **Cyber Security**: Kali Linux, Parrot OS, Bug Bounty reconnaissance, Vulnerability Assessment, Network Protocols.
• **Web Engineering**: React 19, TypeScript, Tailwind CSS, Motion animations, Three.js, RESTful APIs, Git/GitHub.`,
      modelUsed: 'Portfolio Engine · Technical Skills',
    };
  }

  // 10. EDUCATION / COLLEGE / BCA
  if (
    hasAny(q, ['education', 'college', 'degree', 'university', 'mangalayatan', 'bca', 'academic', 'studies', 'study', 'graduation', 'qualification', 'school', 'padhai'])
  ) {
    return {
      reply: `### Academic Journey & Education
• **Degree**: Bachelor of Computer Applications (BCA)
• **University**: Mangalayatan University, Aligarh, Uttar Pradesh
• **Period**: 2024 — Present (2nd Year)
• **Specialization Focus**: Data Science & Cyber Security
• **Coursework**: Computational Logic, Systems Architecture, Relational DBMS (SQL), Penetration Testing labs, and Machine Learning pipelines.`,
      modelUsed: 'Portfolio Engine · Academics',
      links: [
        { title: 'Academic CV on Website', url: '/resume/' },
      ],
    };
  }

  // 11. CONTACT & SOCIALS
  if (
    hasAny(q, ['contact', 'email', 'mail', 'phone', 'mobile', 'call', 'reach', 'hire', 'message', 'address', 'location', 'kaise contact kare', 'linkedin', 'github', 'unstop'])
  ) {
    return {
      reply: `### Contact Nitish Kumar
• **Email**: [nk765435@gmail.com](mailto:nk765435@gmail.com)
• **Phone**: [+91 9570170283](tel:+919570170283)
• **Location**: Aligarh, Uttar Pradesh, India
• **LinkedIn**: [linkedin.com/in/nitishkumar7654](https://www.linkedin.com/in/nitishkumar7654/)
• **GitHub**: [github.com/Nitish-kumar9570](https://github.com/Nitish-kumar9570)
• **Unstop**: [unstop.com/u/nitiskum77560](https://unstop.com/u/nitiskum77560)`,
      modelUsed: 'Portfolio Engine · Contact',
      links: [
        { title: 'Send Direct Email', url: 'mailto:nk765435@gmail.com' },
        { title: 'Unstop Profile', url: 'https://unstop.com/u/nitiskum77560' },
        { title: 'Jump to Contact Form', url: '/#contact' },
      ],
    };
  }

  // 12. RESUME / CV
  if (
    hasAny(q, ['resume', 'cv', 'curriculum vitae', 'download resume', 'resume pdf', 'resume link'])
  ) {
    return {
      reply: `### Nitish Kumar's Resume
You can view Nitish's interactive ATS-friendly resume online or download the verified PDF document directly:`,
      modelUsed: 'Portfolio Engine · Resume',
      links: [
        { title: 'Open Resume Website', url: '/resume/' },
        { title: 'Download Resume PDF', url: '/Nitish_Kumar_Resume.pdf' },
      ],
    };
  }

  // 13. DYNAMIC FALLBACK (Zero Hallucination, lists currently available data)
  const availableProjects = projects.map((p) => p.title).join(', ');
  return {
    reply: `I don't have information about that in Nitish Kumar's verified portfolio. I only provide authentic details and do not invent information.

Here are the topics I can help you with:
• **Current Projects**: ${availableProjects}
• **Technical Skills**: Python, Machine Learning, Cyber Security (Kali Linux & Bug Bounty), React, SQL
• **Academics**: BCA at Mangalayatan University (2024–Present)
• **Certifications**: Skill India (Cyber Security & Data Science), Simplilearn (AI), Learning GT (GenAI)
• **Contact & Resume**: Email (nk765435@gmail.com), Phone (+91 9570170283), LinkedIn, and Resume

Feel free to ask about any of these or contact Nitish directly!`,
    modelUsed: 'Portfolio Engine · Verified Knowledge',
    links: [
      { title: 'Contact Nitish', url: 'mailto:nk765435@gmail.com' },
      { title: 'All Projects Page', url: '#/projects' },
      { title: 'View Resume', url: '/resume/' },
    ],
  };
}
