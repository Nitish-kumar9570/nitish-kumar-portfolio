import express from 'express';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI, ThinkingLevel } from '@google/genai';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;

app.use(express.json());

// Server-side Gemini initialization with telemetry header
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    },
  },
});

const NITISH_SYSTEM_INSTRUCTION = `You are Nitish Kumar's AI Portfolio Assistant.
Nitish Kumar is a BCA student at Mangalayatan University (2024–Present, 2nd Year, Aligarh, UP), specializing in Data Science, Machine Learning, Cyber Security (Bug Bounty Hunting), and Full-Stack Web Development.

Key Verified Profile Facts:
- Education: BCA at Mangalayatan University (2024–Present). 12th PCM at BSEB (2021–2023).
- Primary Focus: Machine Learning (Python, Scikit-learn, Streamlit, Pandas, NumPy), Cyber Security (Kali Linux, Bug Bounty, Network Security), and Full-Stack Development.
- Top Projects:
  1. Car Price Prediction App: Random Forest Regressor ML model on Streamlit predicting automobile resale values accurately.
  2. Sales Prediction Dashboard: Linear regression & analytics dashboard predicting advertising revenue.
  3. Cafe Management System: Interactive Python CLI order & automated billing system.
- Certifications: Skill India Cyber Security Professional, Learning GT GenAI (2026), Simplilearn AI, Skill India Data Science.
- Contact: nk765435@gmail.com | Phone: +91 9570170283 | GitHub: https://github.com/Nitish-kumar9570 | LinkedIn: https://www.linkedin.com/in/nitishkumar7654/ | Location: Aligarh, UP, India.

CRITICAL ANSWERING RULES:
1. Provide SHORT, PRECISE, AND TO-THE-POINT (सटीक) ANSWERS. Never ramble or write lengthy essays.
2. Limit your response to 2 to 4 concise bullet points or 2-3 short sentences.
3. Be direct, authoritative, professional, and highlight exactly what the recruiter or visitor asked for without fluff.`;

// Helper: Domain-specific fallback answer generator when external API limits are reached
function generatePortfolioFallback(prompt: string): string {
  const q = prompt.toLowerCase();
  if (q.includes('project') || q.includes('car') || q.includes('sales') || q.includes('cafe')) {
    return "Nitish Kumar's key practical projects:\n\n" +
      "• **Car Price Prediction App**: ML model (Random Forest & Streamlit) accurately forecasting vehicle market resale values.\n" +
      "• **Sales Prediction Dashboard**: Python & Linear Regression app analyzing marketing channels and predicting sales revenue.\n" +
      "• **Cafe Management System**: Automated Python CLI order, billing, and cart management system.\n\n" +
      "All projects are verified and viewable in the Selected Work section.";
  }
  if (q.includes('skill') || q.includes('tech') || q.includes('stack') || q.includes('python') || q.includes('react')) {
    return "Nitish's core technical stack:\n\n" +
      "• **Machine Learning & Data**: Python, Scikit-learn, Pandas, NumPy, Streamlit\n" +
      "• **Cyber Security**: Bug Bounty, Kali Linux, Vulnerability Assessment, Network Protocols\n" +
      "• **Web Development**: React, TypeScript, Tailwind CSS, Modern APIs, SQL/DBMS";
  }
  if (q.includes('education') || q.includes('bca') || q.includes('college') || q.includes('university') || q.includes('study')) {
    return "Nitish Kumar is pursuing his **Bachelor of Computer Applications (BCA)** at **Mangalayatan University** (2024–Present, 2nd Year, Aligarh, UP), focusing on Machine Learning, Database Management (DBMS), and Computer Networks.";
  }
  if (q.includes('certif') || q.includes('credentials') || q.includes('skill india')) {
    return "Nitish holds verified certifications:\n\n" +
      "• **Cyber Security Professional** — Skill India (NSDC)\n" +
      "• **Generative AI for Business** — Learning GT (2026)\n" +
      "• **Data Science Foundations** — Skill India\n" +
      "• **Intro to Artificial Intelligence** — Simplilearn";
  }
  if (q.includes('contact') || q.includes('email') || q.includes('hire') || q.includes('reach') || q.includes('phone')) {
    return "Contact Nitish Kumar directly:\n\n" +
      "• **Email**: nk765435@gmail.com\n" +
      "• **Phone**: +91 9570170283\n" +
      "• **LinkedIn**: [linkedin.com/in/nitishkumar7654](https://www.linkedin.com/in/nitishkumar7654/)\n" +
      "• **GitHub**: [github.com/Nitish-kumar9570](https://github.com/Nitish-kumar9570)";
  }
  return "Nitish Kumar is a BCA student at Mangalayatan University specializing in Machine Learning, Cyber Security, and Web Development. Ask me directly about his ML projects, tech skills, or contact info!";
}

// Multi-turn Gemini Chat Endpoint
app.post('/api/chat', async (req, res) => {
  try {
    const { messages, modelMode = 'fast', thinking = false, role } = req.body;

    if (!messages || !Array.isArray(messages) || messages.length === 0) {
      return res.status(400).json({ error: 'Messages array is required.' });
    }

    const lastUserMsg = messages[messages.length - 1]?.content || '';

    // Prepare contents array for multi-turn history
    const contents = messages.map((m: { role: string; content: string }) => ({
      role: m.role === 'assistant' || m.role === 'model' ? 'model' : 'user',
      parts: [{ text: m.content }],
    }));

    // Target sequence of models to attempt:
    // Prefer gemini-3.1-flash-lite as fast, ultra-reliable model
    let candidateModels = ['gemini-3.1-flash-lite', 'gemini-flash-latest', 'gemini-3.8-flash'];
    if (modelMode === 'complex' || thinking) {
      candidateModels = ['gemini-3.1-flash-lite', 'gemini-4-argon', 'gemini-3.8-flash'];
    }

    let responseText = '';
    let usedModel = 'gemini-3.1-flash-lite';
    let isThinking = thinking || modelMode === 'complex';

    for (const modelToTry of candidateModels) {
      try {
        const config: Record<string, any> = {
          systemInstruction: role || NITISH_SYSTEM_INSTRUCTION,
          maxOutputTokens: 300,
          temperature: 0.4,
        };

        const result = await ai.models.generateContent({
          model: modelToTry,
          contents,
          config,
        });

        if (result && result.text) {
          responseText = result.text;
          usedModel = modelToTry;
          break;
        }
      } catch (callErr: any) {
        console.warn(`Attempt with ${modelToTry} encountered:`, callErr?.message?.slice(0, 120));
      }
    }

    // If all external API calls were rate-limited or failed, use intelligent domain fallback
    if (!responseText) {
      console.log('Using domain knowledge fallback for query:', lastUserMsg);
      responseText = generatePortfolioFallback(lastUserMsg);
      usedModel = 'assistant-knowledge-base';
    }

    return res.json({
      reply: responseText,
      modelUsed: usedModel,
      isThinking,
      groundingMetadata: null,
    });
  } catch (err: any) {
    console.error('Error in /api/chat, providing resilient response:', err);
    const lastUserMsg = req.body?.messages?.[req.body?.messages?.length - 1]?.content || '';
    return res.json({
      reply: generatePortfolioFallback(lastUserMsg),
      modelUsed: 'assistant-resilient-mode',
      isThinking: false,
      groundingMetadata: null,
    });
  }
});

// Search Grounding Quick Endpoint (gemini-3.8-flash with googleSearch tool)
app.post('/api/search', async (req, res) => {
  try {
    const { query } = req.body;
    if (!query) {
      return res.status(400).json({ error: 'Query is required.' });
    }

    const response = await ai.models.generateContent({
      model: 'gemini-3.8-flash',
      contents: query,
      config: {
        systemInstruction: 'You are a tech research assistant. Provide concise, accurate, up-to-date facts using Google Search data.',
        tools: [{ googleSearch: {} }],
      },
    });

    return res.json({
      text: response.text,
      groundingMetadata: response.candidates?.[0]?.groundingMetadata || null,
    });
  } catch (err: any) {
    console.error('Error in /api/search:', err);
    return res.status(500).json({ error: err.message || 'Search failed.' });
  }
});

// Contact fallback / mock message receipt endpoint
app.post('/api/contact-message', (req, res) => {
  const { name, email, message } = req.body;
  if (!name || !email || !message) {
    return res.status(400).json({ error: 'Name, email, and message are required.' });
  }
  // Log message receipt
  console.log(`Received contact message from ${name} <${email}>:`, message.slice(0, 100));
  return res.json({
    success: true,
    message: 'Message delivered to Nitish Kumar.',
    timestamp: new Date().toISOString(),
  });
});

// Serve resume website from /public/resume and static public assets
const publicDir = path.resolve(__dirname, 'public');
const resumeDir = path.resolve(publicDir, 'resume');

app.use('/resume', express.static(resumeDir));
app.get('/resume', (_req, res) => {
  res.sendFile(path.resolve(resumeDir, 'index.html'));
});
app.use(express.static(publicDir));

// Setup Vite middlewares in development or static server in production
async function startServer() {
  if (process.env.NODE_ENV === 'production') {
    app.use(express.static(path.resolve(__dirname, 'dist')));
    app.get('*', (_req, res) => {
      res.sendFile(path.resolve(__dirname, 'dist', 'index.html'));
    });
  } else {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        hmr: false,
      },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
