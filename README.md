# Modern Developer Portfolio ⚡️ Next.js 16 (App Router) & TypeScript

A high-performance, beautifully styled developer portfolio built with **Next.js 16 (App Router)**, **React 19**, **TypeScript**, **Tailwind CSS v4**, and **Motion One**.

---

## 🚀 Key Highlights

- **Modern Stack**: Powered by **Next.js 16**, **React 19**, and **TypeScript** with strict type safety.
- **Design System**: Tailored with custom Color Hunt palette (`#050C9C`, `#3572EF`, `#3ABEF9`, `#A7E6FF`), glassmorphism cards, and dark/light theme switching.
- **Hardware-Accelerated Animations**: Hardware-accelerated entrance reveals and spring hover interactions powered by **Motion One (`motion`)** and **Lottie**.
- **Configuration-Driven**: Easily customize content via strongly-typed TypeScript configuration (`src/config/portfolio.ts`).
- **SEO & Accessibility**: Complete Schema.org `Person` JSON-LD metadata, OpenGraph, Twitter card integration, keyboard skip navigation, and responsive touch controls.

---

## 🛠️ Tech Stack & Dependencies

- **Framework**: Next.js 16 (App Router)
- **Library**: React 19 / React DOM 19
- **Language**: TypeScript 5
- **Styling**: Tailwind CSS v4, PostCSS, Glassmorphism CSS Utilities
- **Animations**: Motion One (`motion`), Lottie (`lottie-react`)
- **Icons**: Lucide React, React Icons (FontAwesome / SimpleIcons)
- **Tooling**: ESLint 9, Prettier with `prettier-plugin-tailwindcss`

---

## 📁 Project Architecture & Folder Structure

```
Portfolio-main/
├── public/                     # Static assets served at domain root
│   ├── assets/                 # Public image & animation assets
│   └── favicon.ico             # App favicon
├── src/
│   ├── app/                    # Next.js App Router root
│   │   ├── favicon.ico
│   │   ├── globals.css         # Design tokens & glassmorphism theme
│   │   ├── layout.tsx          # Root layout with fonts, JSON-LD, & metadata
│   │   └── page.tsx            # Main assembled portfolio page
│   ├── assets/                 # Internal assets (fonts, images, lottie JSONs)
│   ├── components/
│   │   ├── common/             # Layout wrappers (SectionWrapper, SectionHeader, BackToTop, MotionWrapper, SplashScreen, JsonLd)
│   │   ├── layout/             # Top-level layout (Navbar, Footer)
│   │   ├── sections/           # Portfolio sections (Hero, Skills, SkillProgress, Education, WorkExperience, Projects, Achievements, Contact)
│   │   └── ui/                 # Reusable UI primitives (Button, Card, Badge, ThemeToggle, DisplayLottie, SocialMedia)
│   ├── config/
│   │   ├── site.ts             # SEO site metadata configuration
│   │   └── portfolio.ts        # Typed portfolio content data
│   ├── lib/
│   │   └── utils.ts            # Utility functions (cn class merging)
│   └── types/
│       └── portfolio.ts        # TypeScript interfaces for portfolio data
├── .prettierrc                 # Prettier configuration
├── eslint.config.mjs           # ESLint v9 configuration
├── handover.md                 # Project migration history & handover document
├── next.config.ts              # Next.js configuration
├── package.json                # Project manifest
└── tsconfig.json               # TypeScript compiler configuration
```

---

## ⚡ Getting Started

### Prerequisites

- **Node.js**: `v18.17.0` or higher (Node 20+ recommended)
- **Package Manager**: `npm` (v9+) or `pnpm` / `yarn`

### Installation

1. **Clone the repository**:

   ```bash
   git clone https://github.com/chitrank-keni/portfolio.git
   cd portfolio
   ```

2. **Install dependencies**:

   ```bash
   npm install
   ```

3. **Start the local development server**:

   ```bash
   npm run dev
   ```

4. **Open your browser**:
   Navigate to [http://localhost:3000](http://localhost:3000) to view the application.

---

## 🔧 Environment Variables & Configuration

This portfolio is **100% configuration-driven**. All personal details, project data, education history, and social links are managed in type-safe files:

1. **Portfolio Content Configuration** (`src/config/portfolio.ts`):
   Edit your personal info, greeting summary, skills, education, projects, achievements, and contact numbers.

2. **Site SEO Metadata Configuration** (`src/config/site.ts`):
   Edit the canonical domain URL, site title, description, keywords, OpenGraph images, and author information.

### Optional `.env.local`

```env
# Optional domain override for production metadata canonical links
NEXT_PUBLIC_SITE_URL=https://yourdomain.com
```

---

## 🎨 Component Architecture & Conventions

### 1. Component Organization

- **Atoms / UI (`src/components/ui/`)**: Pure, un-opinionated reusable UI elements (`Button`, `Card`, `Badge`, `ThemeToggle`, `SocialMedia`).
- **Common Containers (`src/components/common/`)**: Structural wrappers (`SectionWrapper`, `SectionHeader`, `BackToTop`, `FadeIn`).
- **Section Organisms (`src/components/sections/`)**: Page sections populated from `src/config/portfolio.ts`.

### 2. Styling Conventions

- Tailwind CSS v4 `@theme` tokens in `src/app/globals.css`:
  - `brand-navy`: `#050C9C`
  - `brand-royal`: `#3572EF`
  - `brand-sky`: `#3ABEF9`
  - `brand-cyan`: `#A7E6FF`
- Standardized class merging via `cn(...)` (`clsx` + `tailwind-merge`).
- Responsive-first breakpoint design (`sm:`, `md:`, `lg:`, `xl:`).

### 3. Animation Strategy

- Hardware-accelerated animations using **Motion One (`motion`)**:
  - `FadeIn`: Scroll-triggered reveal animations with customizable direction and delay.
  - Interactive hover scaling and spring physics on buttons, icons, and cards.
- **Lottie Animations**: Client-rendered vector animations via `DisplayLottie` with SSR fallback images.

### 4. Accessibility & SEO Standards

- **JSON-LD**: Automatic Schema.org `Person` rich snippets rendered in `<head>`.
- **Keyboard Navigation**: Skip-to-content anchor tag (`#main-content`).
- **Hydration Safety**: `useSyncExternalStore` for client-only state checks without SSR hydration mismatches.

---

## 🚀 Building & Deployment

### Local Production Build

To build the static application for production:

```bash
npm run build
```

To preview the production build locally:

```bash
npm run start
```

### Linting & Formatting

```bash
# Run ESLint validation
npm run lint

# Format codebase with Prettier
npx prettier --write "src/**/*.{ts,tsx,css}"
```

### Deployment Guides

- **Vercel (Recommended)**: Import the repository to Vercel. Next.js App Router static pages are automatically detected and served via Vercel Edge Network.
- **Netlify**: Connect your GitHub repository to Netlify using the Next.js runtime plugin. Build command: `npm run build`.
- **GitHub Pages**: Build the application using static export (`output: 'export'` in `next.config.ts`) and deploy the `out/` folder.

---

## 📄 License

This project is open-source and available under the [MIT License](LICENSE).
