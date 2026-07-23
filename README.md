# Portfolio — Nguyen Van Quang

Personal portfolio website for **Nguyen Van Quang** — Fresher Backend Developer.
Built with **Next.js 15 (App Router)**, **TypeScript (strict)**, and **Tailwind CSS**.

Minimal dark design · bilingual (VI / EN) · dark & light theme · animated background,
particles, cursor glow, scroll progress, ripple buttons · full SEO · fully responsive.

---

## ✨ Features

- **Sections:** Hero, About, Skills, Projects, Education, Contact.
- **Bilingual** Vietnamese / English toggle (persisted to `localStorage`).
- **Theme** dark/light toggle via `next-themes`.
- **Navbar** sticky + blur on scroll + active-section highlight.
- **Effects** animated gradient background, particle field (canvas), cursor glow,
  scroll progress bar, ripple buttons, card hover — all respect
  `prefers-reduced-motion`.
- **Contact form** with `react-hook-form` + `zod` validation, loading & success
  animation, delivered by [Web3Forms](https://web3forms.com) (no backend needed).
- **SEO** metadata, Open Graph, Twitter Card, dynamic OG image, `sitemap.xml`,
  `robots.txt`, SVG favicon.
- **Quality** TypeScript strict, ESLint, Prettier, clean architecture, no duplication.

---

## 🧱 Tech stack

| Area       | Choice                                    |
| ---------- | ----------------------------------------- |
| Framework  | Next.js 15 (App Router, React 19)         |
| Language   | TypeScript (strict)                       |
| Styling    | Tailwind CSS 3 + CSS variables            |
| Animation  | Framer Motion                             |
| Forms      | react-hook-form + zod                     |
| Icons      | lucide-react                              |
| Theme      | next-themes                               |
| Mail       | Web3Forms                                 |

---

## 📁 Project structure

```
portfolio-nguyen-van-quang/
├── app/                     # Next.js App Router (layout, page, SEO routes)
│   ├── layout.tsx           # Root layout + metadata (SEO/OG/Twitter)
│   ├── page.tsx             # Home page — composes all sections
│   ├── providers.tsx        # Theme + Language providers
│   ├── globals.css          # Tailwind + design tokens (light/dark)
│   ├── icon.svg             # Favicon
│   ├── opengraph-image.tsx  # Dynamic OG/Twitter card
│   ├── sitemap.ts           # /sitemap.xml
│   └── robots.ts            # /robots.txt
├── components/
│   ├── ui/                  # Reusable primitives (button, card, badge, fields…)
│   ├── layout/              # Navbar, footer, toggles, scroll progress
│   ├── effects/             # Animated background, particles, cursor glow
│   └── providers/           # Theme & language context providers
├── features/                # One folder per page section
│   ├── hero/  about/  skills/  projects/  education/  contact/
├── hooks/                   # useLanguage, useActiveSection, useMounted
├── lib/                     # i18n dictionaries, utils (cn)
├── services/                # contact-service (Web3Forms)
├── constants/               # site-config, navigation, resume-data
├── types/                   # Shared TypeScript types
└── public/                  # cv.pdf, profile.jpg, static assets
```

---

## 🚀 Getting started

### 1. Prerequisites

- **Node.js 18.18+** (recommended 20+)
- **npm** (or pnpm / yarn)

### 2. Install

```bash
npm install
```

### 3. Environment variables

Copy the example file and fill in your values:

```bash
cp .env.example .env.local
```

| Variable                            | Required | Description                                        |
| ----------------------------------- | -------- | -------------------------------------------------- |
| `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY`  | for form | Free key from https://web3forms.com                |
| `NEXT_PUBLIC_SITE_URL`              | for SEO  | Production URL, e.g. `https://quang.vercel.app`    |

> Without the Web3Forms key the form still validates; on submit it shows a
> friendly "configure the key" message instead of sending.

### 4. Run

```bash
npm run dev
```

Open http://localhost:3000

### 5. Other scripts

```bash
npm run build        # production build
npm run start        # run the production build
npm run lint         # ESLint
npm run type-check   # TypeScript, no emit
npm run format       # Prettier write
```

---

## 🖼️ Personalize content

- **Photo:** replace `public/profile.jpg` with your portrait (portrait ratio ~3:4).
- **CV:** replace `public/cv.pdf` (used by the "Download CV" button).
- **Text / translations:** `lib/i18n/dictionaries.ts` (VI + EN).
- **Skills / projects / education:** `constants/resume-data.ts`.
- **Contact info & socials:** `constants/site-config.ts`.
  - ⚠️ Update the **GitHub** URL and each project's **repo/demo** links
    (currently placeholders marked with `TODO`).

---

## ▲ Deploy to Vercel

1. Push the project to a GitHub repository.
2. Go to [vercel.com/new](https://vercel.com/new) and **Import** the repo.
3. Framework preset is auto-detected as **Next.js** — keep defaults.
4. Add **Environment Variables** (Project → Settings → Environment Variables):
   - `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY`
   - `NEXT_PUBLIC_SITE_URL` → your production domain
5. Click **Deploy**. Done — every push to `main` auto-deploys.

CLI alternative:

```bash
npm i -g vercel
vercel          # preview deploy
vercel --prod   # production deploy
```

---

## ♿ Accessibility & performance

- Semantic HTML, labelled form fields, `aria-*` on interactive controls.
- Keyboard-focus rings, respects `prefers-reduced-motion` and `prefers-color-scheme`.
- `next/font` (Inter, self-hosted), dynamic OG image, compressed output.
- Targeting Lighthouse **>95** across Performance / Accessibility / SEO / Best Practices.

---

## 📄 License

Personal project © 2026 Nguyen Van Quang. All rights reserved.
