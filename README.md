# SNAD TECH — AI Strategy Handbook

Trilingual (Arabic / English / Chinese) AI strategy handbook for Saudi engineering and infrastructure companies.

## Project Structure

```
SNAD-TECH-AI/
├── index.html              # Main page (single-file, all 18 sections)
├── assets/
│   ├── css/
│   │   └── style.css       # Dark Executive AI theme
│   ├── js/
│   │   ├── auth.js         # Lightweight session password lock
│   │   ├── i18n.js         # Language switching & content rendering
│   │   └── main.js         # Navigation, scroll, interactions
│   └── data/
│       ├── ar.json         # Arabic content (default, RTL)
│       ├── en.json         # English content
│       ├── zh.json         # Chinese content
│       ├── ar-parts/       # Arabic source parts (19 files)
│       └── build_ar_json.py  # Merge script for ar.json
└── README.md
```

## Local Preview

Open `index.html` directly — it loads JSON via `fetch()`, so you need a local HTTP server:

```bash
# Python 3
cd SNAD-TECH-AI
python3 -m http.server 8080
# then open http://localhost:8080
```

Or with Node.js:
```bash
npx serve .
```

## GitHub Pages Deployment

1. Push the entire `SNAD-TECH-AI` folder to a GitHub repository
2. Go to **Settings → Pages**
3. Set source to **Deploy from a branch** → `main` → `/ (root)`
4. Save — your site will be live at `https://<username>.github.io/<repo>/`

> No build step required. Pure HTML + CSS + JS.

## Language Switching

- Default language: **Arabic (RTL)**
- Switch via buttons in the top navbar: `عر` | `EN` | `中`
- Language preference is saved in `localStorage`

## Access Password

This static site includes a lightweight front-end access lock.

Default password: `solviktech`

To change the password, edit:

```txt
assets/js/auth.js
```

Note: This front-end password lock is designed to prevent casual access. Because this is a static website, it cannot stop a technically capable person from bypassing it through the source code. For stronger protection, consider encrypted content files with client-side decryption, or server-side authentication through platforms such as Vercel, Netlify, or a private server.

中文说明：该密码锁用于普通访问门槛，不等同于服务器端安全鉴权。

## Sections

1. Hero
2. Executive Summary
3. Strategic Positioning (Avoid / Build)
4. AI Fundamentals (4 pillars)
5. Saudi AI Opportunity
6. Global Benchmark (US / China / Saudi / UAE)
7. AI Infrastructure Stack
8. Industry Applications (Oil & Gas, Construction, Power & Water, Mining)
9. Business Models (7 models)
10. Project Priority Map
11. China Partner Strategy & Due Diligence
12. Five-Phase Implementation Roadmap
13. Organization & Capabilities
14. Risk & Compliance (10 risks + red lines)
15. Financial Evaluation Framework
16. Action Checklist (30 / 90 / 180 days)
17. Footer
