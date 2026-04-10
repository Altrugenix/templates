# Task Outline: Implementation of "The Digital Curator" Design System

## Phase 1: Configuration & Setup
- [x] **Dependencies Setup**
  - [x] Add `@tailwindcss/forms` and `@tailwindcss/container-queries` to dependencies via `yarn`.
  - [x] Verify or install UI framework tools like `lucide-react` or configure Google Material Symbols.
- [x] **Tailwind Configuration (`tailwind.config.ts` or `js`)**
  - [x] Migrate the full custom color palette from `design/code.html` (e.g., `primary`, `surface-container-lowest`, `secondary`, etc.) into the tailwind theme.
  - [x] Define the custom font family mappings (`headline`, `body`, `label`).
  - [x] Migrate the specific `borderRadius` settings to establish the component shapes.
- [x] **Global CSS (`app/globals.css`)**
  - [x] Strip out the existing Next.js default boilerplate styles (delete `page.module.css`).
  - [x] Add imports for the Material Symbols Outlined font API if needed here.
  - [x] Define base application-level utilities like `.glass-nav`, `.hero-gradient`, and `.asymmetric-grid` extracted from the design doc.
  - [x] Set up the `body` baseline (background color, text colors, selection variants).

## Phase 2: Shared Layout Components
- [x] **Root Layout Settings (`app/layout.tsx`)**
  - [x] Configure `Space Grotesk`, `Manrope`, and `Inter` via `next/font/google`.
  - [x] Assign CSS variables to the fonts and inject them into the `<body>` tag.
  - [x] Ensure correct metadata/title ("Alchie Tagudin | Code-Slinging Creative") is populated.
- [x] **Navbar Component (`components/layout/NavBar.tsx`)**
  - [x] Build a fixed `<nav>` mapping standard `.glass-nav` utilities for the frosted glass effect.
  - [x] Implement the desktop navigation menu with active hover transitions (`text-amber-500`).
  - [x] Implement a mobile hamburger menu toggle and responsive dropdown menu.
- [x] **Footer Component (`components/layout/Footer.tsx`)**
  - [x] Create a static footer matching the "Intentional Asymmetry" footer layout.
  - [x] Connect the social media links using the underline accent styles (`decoration-amber-500`).

## Phase 3: Home Page Implementation (`app/page.tsx`)
- [x] **Hero Section (`components/home/HeroSection.tsx`)**
  - [x] Lay out the primary "Code-Slinging Creative" headline with `font-headline` and tighter letter-spacing.
  - [x] Implement the primary/secondary CTA buttons including hover states.
  - [x] Position the absolute, blurred asymmetric decorative element (`bg-tertiary-fixed/40`).
- [x] **Featured Projects Section (`components/home/ProjectsSection.tsx`)**
  - [x] Implement the Bento box grid (changing cell col-spans like `md:col-span-8`, `md:col-span-4`).
  - [x] Create a reusable `<ProjectCard>` component mapping `surface-container-lowest` to generate natural ambient shadows on hover.
  - [x] Implement `next/image` with the zoom transition (`duration-500 group-hover:scale-105`) and the bottom color accent reveal.
- [x] **Skills Section (`components/home/SkillsSection.tsx`)**
  - [x] Implement the 1/3 vs 2/3 flex/grid setup.
  - [x] Construct the `<SkillCard>` component to cleanly map Material Icons with text elements inside a `surface-container-low` bounding box.
- [x] **Contact Section (`components/home/ContactSection.tsx`)**
  - [x] Set up the decorative inner container (`bg-primary`) with absolute blur gradient blobs in the corners.
  - [x] Form elements: Construct inputs using exclusively bottom-borders (`border-b-2`) transitioning to `border-secondary` on focus. No 1px full-box solid borders.

## Phase 4: Polish & Refinement
- [x] **Design Rules Audit**
  - [x] Verify the "No-Line" Rule is upheld globally. Check that section contrast is strictly driven by Tonal Transitions (e.g., `surface` to `surface-container-low`).
  - [x] Verify depth hierarchy follows the rules (e.g. `surface-container-lowest` pop vs `surface-container-high` etch fallback).
- [x] **Responsiveness Check**
  - [x] Ensure layout correctly flows gracefully across mobile, tablet, and desktop (e.g., verify Bento Grid collapses properly into a single column).
- [x] **Accessibility Review**
  - [x] Verify color contrast scores, especially where `amber-500` and `secondary` green intersects with light/dark surface layers.
  - [x] Apply screen reader (sr-only) texts to icon-only buttons like the mobile nav hamburger.
- [x] **Interactivity & Micro-Animations**
  - [x] Standardize transition durations (e.g., `transition-all duration-300`).
  - [x] Verify input focusing, card hover shadow intensities, and CTA active scale behaviors.
