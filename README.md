# Editorial Devfolio — Nitish Kumar

A modern, interactive editorial developer portfolio for **Nitish Kumar** (BCA — Data Science & Cyber Security, Mangalayatan University), engineered with **React 19**, **TypeScript**, **Tailwind CSS v4**, **Motion**, and **Three.js**.

---

## Key Features

- **Interactive 3D Networking & Data Flow Ecosystem**: Procedural Three.js workstation & full-screen 3D Studio modal with camera presets, exploded view, material themes, and 360° orbit controls.
- **Selected Work & Dedicated Projects Archive**: Showcases verified projects with a dedicated searchable/filterable `/projects` page featuring:
  1. **Car Price Prediction** — Random Forest Regressor & Streamlit ML App
  2. **Sales Prediction Dashboard** — Predictive Marketing Analytics & Linear Regression
  3. **Cafe Management System** — Python CLI Billing & Ordering Engine
  4. **OmniCraft (All-in-One Tool)** — 239+ Client-Side Digital Utilities built with Next.js, TypeScript & Supabase
- **Verified Certifications Library**: Interactive horizontal carousel & grid showcase with full-zoom preview modal, structured credential details, and direct PDF/image downloads (Skill India NSDC, Grant Thornton Bharat LearningGT, Simplilearn).
- **100% API-Free Local AI Portfolio Assistant**: Dynamic keyword & relevance-scoring chatbot powered directly by local portfolio data — zero API keys required, zero hallucination, and automatic session privacy (no persisted history across visits).
- **Real-Time Validated Contact Form (EmailJS)**: Client-side validation for Name, Email, and Message with instant visual feedback and direct EmailJS delivery.
- **Interactive Resume & Light/Dark Theme**: Built-in ATS-friendly web resume (`/resume/`) with PDF generation/download and smooth Warm Cream / Deep Navy theme switching.

---

## Tech Stack

- **Frontend**: React 19, TypeScript, Vite, Tailwind CSS v4, Motion
- **3D Graphics**: Three.js (`WebGLRenderer`, `RoomEnvironment`, procedural Canvas textures)
- **Utilities & Integrations**: EmailJS (`@emailjs/browser`), jsPDF, Lucide React

---

## Local Development

```bash
# 1. Clone the repository
git clone https://github.com/Nitish-kumar9570/nitish-kumar-portfolio.git
cd nitish-kumar-portfolio

# 2. Install dependencies
npm install

# 3. Configure environment variables (optional — defaults are pre-configured)
cp .env.example .env

# 4. Run development server
npm run dev

# 5. Build for production
npm run build
```

---

## Deploy on Vercel

1. Push this repository to **GitHub**.
2. Go to [vercel.com/new](https://vercel.com/new) and import your GitHub repository.
3. Configure **Build & Output Settings**:
   - **Framework Preset**: `Vite`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
   - **Install Command**: `npm install`
4. Add **Environment Variables**:
   - `VITE_EMAILJS_SERVICE_ID`
   - `VITE_EMAILJS_TEMPLATE_ID`
   - `VITE_EMAILJS_PUBLIC_KEY`
5. Click **Deploy**.

---

## Connect with Nitish Kumar

- **Email**: [nk765435@gmail.com](mailto:nk765435@gmail.com)
- **GitHub**: [github.com/Nitish-kumar9570](https://github.com/Nitish-kumar9570)
- **LinkedIn**: [linkedin.com/in/nitishkumar7654](https://www.linkedin.com/in/nitishkumar7654/)
- **Unstop**: [unstop.com/u/nitiskum77560](https://unstop.com/u/nitiskum77560)
