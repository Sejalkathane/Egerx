# EGERX — Web & AI Automation Studio

**Website for EGERX**, an independent digital development brand building custom websites, web applications, and AI-powered automation for businesses worldwide.

🌐 **Live:** [egerx.in](https://egerx.in)  
📧 **Contact:** helloegerx@gmail.com  
💼 **LinkedIn:** [Sejal Kathane](https://www.linkedin.com/in/sejal-kathane-8806794167s)

---

## What This Is

This repository contains the **source code for the EGERX business website** — a modern, performant site showcasing services, portfolio projects, and a working contact form with email notifications.

**Services offered:**
- **Web Development** — Business websites, landing pages, portfolios, custom web apps, e-commerce, dashboards, admin panels, API integrations
- **AI & Chatbot Automation** — Website & WhatsApp chatbots, lead capture & CRM sync, workflow & email automation, custom AI assistants (OpenAI, Gemini), reporting & document automation

---

## Tech Stack

| Layer | Technology |
|-------|------------|
| **Frontend** | React 18 + Vite (ESM) |
| **Styling** | Vanilla CSS (custom design system, dark/light themes) |
| **Animations** | Canvas-based (hero laptop, scroll rail, particle effects) |
| **Backend (API)** | Vercel Serverless Functions (Node.js) |
| **Email** | Nodemailer via Gmail SMTP |
| **Deployment** | Vercel (auto-deploy from GitHub) |
| **Portfolio Data** | JSON-driven (`public/projects.json`) |

---

## Project Structure

```
egerx-react/
├── api/                    # Vercel serverless functions
│   ├── enquiries.js        # Contact form handler (POST /api/enquiries)
│   └── health.js           # Health check (GET /api/health)
├── public/
│   ├── css/style.css       # Complete design system
│   ├── js/main.js          # Interactions, animations, portfolio rendering
│   ├── site-content.html   # Page markup (loaded by React)
│   ├── projects.json       # Portfolio projects (edit to add work)
│   └── workimage/          # Project cover images
├── src/
│   └── main.jsx            # React entry + About/Work pages
├── vercel.json             # Vercel config (SPA routing + API)
└── package.json
```

---

## Local Development

```bash
# 1. Install dependencies
npm install

# 2. Start dev servers (two terminals)
# Terminal 1: Frontend (Vite)
npm run dev

# Terminal 2: Backend (Express - optional, for local API testing)
npm start

# 3. Open http://localhost:5173
```

**Environment variables** (create `.env` locally):
```env
SMTP_HOST=smtp.gmail.com
SMTP_PORT=465
SMTP_SECURE=true
SMTP_USER=your-gmail@gmail.com
SMTP_PASS=your-16-char-app-password
NOTIFY_TO=helloegerx@gmail.com
```

> **Gmail App Password:** Google Account → Security → 2-Step Verification → App Passwords → "Mail"

---

## Adding Portfolio Projects

Edit `public/projects.json` — each project appears on the home page (first 3 featured) and `/work` page (all projects).

```json
{
  "id": "project-slug",
  "title": "Project Name",
  "category": "Web Development",           // or "AI & Chatbot Automation"
  "type": "Live Project",
  "description": "One-sentence summary of what was built and for whom.",
  "tags": ["React", "Tailwind CSS", "Netlify"],
  "url": "https://live-project-url.com",
  "featured": true,
  "cover": "/workimage/your-image.png"
}
```

Place cover images in `public/workimage/`.

---

## Deployment (Vercel)

**One-time setup (5 minutes):**

1. **Push to GitHub** — This repo connects to Vercel
2. **Import in Vercel** — `vercel.com` → New Project → Import GitHub repo
3. **Add Environment Variables** in Vercel Dashboard → Settings → Environment Variables:
   - `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASS`, `NOTIFY_TO`
4. **Deploy** — Auto-builds on every push to `main`

**Result:**
- Frontend: `https://your-project.vercel.app` (global edge CDN)
- API: `https://your-project.vercel.app/api/enquiries` (serverless, scales automatically)
- Custom domain: Add in Vercel → Settings → Domains

---

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start Vite dev server (frontend only) |
| `npm start` | Start Express backend (for local API testing) |
| `npm run build` | Production build → `dist/` |

---

## Design Philosophy

- **Performance-first** — Minimal JS, canvas animations, optimized assets
- **Accessible** — Semantic HTML, focus states, reduced-motion support
- **Maintainable** — CSS custom properties, JSON-driven content, component-like structure
- **Honest portfolio** — Only real, deployed work shown; concept demos clearly labelled

---

## License

© 2026 EGERX. All rights reserved.  
Built by Sejal Kathane — Independent Software Developer.