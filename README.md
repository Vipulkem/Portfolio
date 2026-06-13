# Vipul Kem — Portfolio

A modern, responsive, ATS-friendly personal portfolio built with **Next.js 14 (App Router)**, **React**, and **Tailwind CSS**. Includes dark/light mode, animated skill bars, project filtering, a stats counter, and a contact form.

## ✨ Features

- Hero with profile photo, intro, and CTAs (Resume / Contact / Projects)
- About, Skills (animated bars), Projects (filterable), Experience, Education,
  Certifications, Stats, Testimonials (placeholder), Contact
- Dark/light theme toggle (persisted in localStorage)
- Glassmorphism cards, scroll-reveal animations, back-to-top button
- SEO metadata, Open Graph tags, `robots.txt`, `sitemap.xml`
- Resume PDF download, social links (LinkedIn, GitHub, Kaggle, LeetCode,
  HackerRank, Medium, Email, WhatsApp)

## 📁 Folder Structure

```
portfolio/
├── app/
│   ├── layout.js        # Root layout, fonts, SEO metadata
│   ├── page.js          # Assembles all sections
│   ├── globals.css       # Tailwind + design tokens
│   └── sitemap.js        # Dynamic sitemap
├── components/
│   ├── ThemeProvider.js
│   ├── Navbar.js
│   ├── Hero.js
│   ├── About.js
│   ├── Skills.js
│   ├── Stats.js
│   ├── Projects.js
│   ├── Experience.js
│   ├── Education.js
│   ├── Certifications.js
│   ├── Testimonials.js
│   ├── Contact.js
│   ├── Footer.js
│   └── BackToTop.js
├── lib/
│   └── data.js           # ⭐ All your content lives here — edit this file
├── public/
│   ├── assets/
│   │   ├── profile.jpg
│   │   └── Vipul_Kem_Resume.pdf
│   └── robots.txt
├── tailwind.config.js
├── postcss.config.js
├── next.config.js
├── jsconfig.json
└── package.json
```

## 🚀 Getting Started Locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## ✏️ Editing Content

Almost everything — name, roles, skills, projects, experience, education,
certifications, social links, stats — is in **`lib/data.js`**. Update that
file and the whole site updates.

To replace the photo or resume, drop new files into `public/assets/` with the
same names (`profile.jpg`, `Vipul_Kem_Resume.pdf`), or update the paths in
`lib/data.js`.

## 📬 Contact Form

The contact form currently posts to a placeholder Formspree endpoint in
`components/Contact.js`. To make it work:

1. Create a free form at [formspree.io](https://formspree.io) (or use
   Resend, EmailJS, Web3Forms, etc.)
2. Replace `YOUR_FORM_ID` in `components/Contact.js` with your form ID.

## 📊 Google Analytics

A commented GA4 snippet is included in `app/layout.js`. Replace
`G-XXXXXXXXXX` with your Measurement ID and uncomment to enable.

## ☁️ Deploying to Vercel

### Option 1 — Vercel CLI

```bash
npm install -g vercel
vercel login
vercel
```

Follow the prompts (accept defaults — Next.js is auto-detected). For
production:

```bash
vercel --prod
```

### Option 2 — GitHub + Vercel Dashboard

1. Push this project to a GitHub repository:
   ```bash
   git init
   git add .
   git commit -m "Initial portfolio"
   git branch -M main
   git remote add origin <your-repo-url>
   git push -u origin main
   ```
2. Go to [vercel.com/new](https://vercel.com/new), import the repo.
3. Framework preset: **Next.js** (auto-detected). Click **Deploy**.
4. Add a custom domain under **Project → Settings → Domains** if desired.

### Environment Variables

None are required by default. If you wire up a form backend or analytics
that needs a secret key, add it under **Project → Settings → Environment
Variables** in Vercel and reference it via `process.env.YOUR_KEY`.

## ♿ Accessibility & Performance

- Keyboard focus states on all interactive elements
- `prefers-reduced-motion` respected
- Images served via `next/image` (auto AVIF/WebP, responsive sizes)
- Semantic headings and landmark sections for screen readers

## 🛠 Tech Stack

- Next.js 14 (App Router)
- React 18
- Tailwind CSS
- lucide-react (icons)
- Google Fonts: Space Grotesk, Inter, JetBrains Mono
# Portfolio
