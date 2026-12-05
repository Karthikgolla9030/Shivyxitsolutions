# SHIVYX IT SOLUTIONS — Corporate Website

Production-ready, responsive corporate website for **SHIVYX IT SOLUTIONS** built with React 18, Vite, React Router DOM v6, and Tailwind CSS v3.

## Tech Stack

- **React 18** + **React DOM 18**
- **Vite** (`@vitejs/plugin-react`)
- **React Router DOM v6** (`BrowserRouter` with SPA history fallback and 404 handling)
- **Tailwind CSS v3** (`@tailwindcss/forms`, PostCSS, Autoprefixer) configured with the SHIVYX corporate design tokens
- **Animations & Smooth Scrolling**: **GSAP + ScrollTrigger** (`gsap`) with responsive `gsap.matchMedia()` motion profiles and `prefers-reduced-motion` support, plus desktop smooth wheel scrolling (**Lenis**, preserving native mobile touch scrolling)
- **Typography & Icons**: `Wix Madefor Display`, `Instrument Sans`, `Source Code Pro`, and `Material Symbols Outlined`

## Project Structure

```
shivyxit_website/
├── public/
│   ├── assets/
│   │   ├── images/
│   │   │   ├── hero-engineering-team.jpg
│   │   │   ├── industries-consulting.jpg
│   │   │   └── services-workspace.jpg
│   │   └── logos/
│   │       ├── shivyx-logo.svg
│   │       └── shivyx-logo-footer.svg
│   ├── favicon.svg
│   └── _redirects
├── src/
│   ├── components/
│   │   ├── common/
│   │   │   ├── BrandLogo.jsx
│   │   │   ├── Button.jsx
│   │   │   ├── CtaBanner.jsx
│   │   │   ├── FaqAccordion.jsx
│   │   │   ├── NotFound.jsx
│   │   │   └── SectionEyebrow.jsx
│   │   ├── forms/
│   │   │   ├── ApplicationForm.jsx
│   │   │   └── ContactForm.jsx
│   │   ├── layout/
│   │   │   ├── Footer.jsx
│   │   │   ├── Header.jsx
│   │   │   ├── MainLayout.jsx
│   │   │   └── MobileNavigation.jsx
│   │   └── sections/
│   │       ├── HomeHeroSection.jsx
│   │       ├── HomeIndustriesSection.jsx
│   │       ├── HomeSections.jsx
│   │       ├── HomeServicesSection.jsx
│   │       ├── JobDescriptionView.jsx
│   │       ├── MetricsStrip.jsx
│   │       ├── PageHero.jsx
│   │       └── PartnerMetricsSection.jsx
│   ├── data/
│   │   ├── careersData.js
│   │   ├── industriesData.js
│   │   ├── navigationData.js
│   │   ├── servicesData.js
│   │   ├── siteData.js
│   │   └── solutionsData.js
│   ├── hooks/
│   │   ├── useDocumentMeta.js
│   │   ├── usePageAnimations.js
│   │   └── useSmoothScroll.js
│   ├── pages/
│   │   ├── About/AboutPage.jsx
│   │   ├── Careers/CareersPage.jsx
│   │   ├── Contact/ContactPage.jsx
│   │   ├── Home/HomePage.jsx
│   │   ├── Industries/
│   │   │   ├── IndustriesPage.jsx
│   │   │   └── IndustryDetailPage.jsx
│   │   ├── PrivacyPolicy/PrivacyPolicyPage.jsx
│   │   ├── RoleApplication/RoleApplicationPage.jsx
│   │   ├── Services/
│   │   │   ├── ServiceDetailPage.jsx
│   │   │   └── ServicesPage.jsx
│   │   ├── SolutionDetail/SolutionDetailPage.jsx
│   │   └── TermsOfUse/TermsOfUsePage.jsx
│   ├── routes/
│   │   └── AppRouter.jsx
│   ├── services/
│   │   └── formService.js
│   ├── styles/
│   │   ├── components.css
│   │   ├── globals.css
│   │   ├── responsive.css
│   │   └── variables.css
│   ├── utils/
│   │   └── validation.js
│   ├── App.jsx
│   └── main.jsx
├── .env.example
├── .gitignore
├── index.html
├── package.json
├── package-lock.json
├── postcss.config.js
├── tailwind.config.js
├── vite.config.js
└── README.md
```

## Pages & Routes

| Page | Route |
| :--- | :--- |
| Home | `/` |
| Services Overview | `/services` |
| Service Detail | `/services/:slug` (`software-development`, `web-development`, `mobile-app-development`, `product-engineering`, `cloud-devops`, `data-analytics-bi`, `ai-automation`) |
| Solution Detail | `/solutions` (supports `?topic=digital-transformation\|process-automation\|enterprise-apps\|legacy-modernization\|business-intelligence\|cloud-transformation\|custom-software`) |
| Industries Overview | `/industries` |
| Industry Detail | `/industries/:slug` (`retail-ecommerce`, `healthcare`, `education`, `banking-finance`, `manufacturing`, `real-estate-construction`, `logistics-transportation`) |
| About Us | `/about` |
| Careers | `/careers` |
| Role Application | `/careers/apply` (supports `?role=eng\|cloud\|ai\|design`) |
| Contact Us | `/contact` |
| Privacy Policy | `/privacy-policy` |
| Terms of Use | `/terms-of-use` |
| 404 Not Found | `*` |

## Installation & Commands

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build production bundle (outputs to dist/)
npm run build

# Preview production build locally
npm run preview
```

## Environment Variables & Backend Integration

This repository contains the complete frontend application. No backend server or transactional email service is included.

- Both the Contact Enquiry form (`/contact`) and Role Application form (`/careers/apply`) perform full client-side validation and provide a pre-filled `mailto:info@shivyxit.com` fallback when no backend API is configured.
- Copy `.env.example` to `.env.local` (never commit secrets) and configure live endpoints when ready:
  - `VITE_CONTACT_API_ENDPOINT` — POST JSON endpoint for contact enquiries
  - `VITE_CAREERS_API_ENDPOINT` — POST `multipart/form-data` endpoint for candidate applications and resume files

## Deployment

- Build the static bundle with `npm run build` (`dist/`).
- Deploy `dist/` to Netlify, Vercel, Cloudflare Pages, or Nginx with SPA history fallback enabled so direct refreshes on nested routes (such as `/careers/apply`) serve `index.html`. (`public/_redirects` is included for Netlify/Cloudflare Pages.)
