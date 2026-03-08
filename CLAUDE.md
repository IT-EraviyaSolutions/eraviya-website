# Agent Rules — Eraviya Solutions Codebase

## RULE 1: Understand Before You Touch

Before writing or modifying ANY code, you MUST follow this sequence. No exceptions.

### Step 1 — Map the Codebase

Understand the folder structure and how things are organized:

**Identify the App Router structure:**
- Entry point: `src/main.tsx` (renders `<App />` into #root)
- Main app: `src/app/App.tsx` (React Router setup with BrowserRouter)
- Page routes: `src/app/pages/` directory (HomePage, ServicesPage, PortfolioPage, PortfolioDetailPage, BlogPage, BlogDetailPage, ContactPage)
- Admin routes: `src/app/pages/admin/` (AdminDashboard, AdminBlogList, AdminPortfolioList, AdminContactSubmissions, etc.)
- Dynamic routes: `/portfolio/:slug`, `/blog/:slug`, `/admin/blog/:id`, `/admin/portfolio/:id`
- Global components: `src/app/components/Navigation.tsx`, `src/app/components/Footer.tsx`, `src/app/components/ScrollToTop.tsx`
- Global styles: `src/styles/index.css`, `src/styles/tailwind.css` (Tailwind v4 CSS-based config), `src/styles/theme.css` (CSS variables)

**Identify component layers:**
- Reusable UI components: `src/app/components/ui/` (48 Radix UI primitives + shadcn/ui components)
- Page-specific components: `src/app/components/home/`, `src/app/components/services/`, `src/app/components/portfolio/`, `src/app/components/contact/`, `src/app/components/blog/`
- Shared layout components: Navigation, Footer, ScrollToTop
- Custom hooks: `src/app/hooks/useBreakpoint.ts`

**Identify configuration files:**
- `vite.config.ts` — Vite configuration with React, Tailwind plugins, and `@/` path alias
- `postcss.config.mjs` — Minimal config (Tailwind v4 handles PostCSS automatically)
- `package.json` — Dependencies and scripts
- No tsconfig.json (uses Vite defaults with `@/` alias configured in vite.config.ts)

**Identify utilities and hooks:**
- `src/app/hooks/useBreakpoint.ts` — Returns 'mobile' | 'tablet' | 'desktop' based on screen width
- No centralized utils file — `cn()` function is typically inline or in component files

**Identify assets:**
- `src/assets/` — Static images (logos, brand assets)
- Import images using `@/assets/...` path alias (NOT `figma:asset/...`)

Do NOT skip this step even if you think you know the codebase.

### Step 2 — Read the Relevant Files

Once you know the structure, read the files that are DIRECTLY related to the user's request. Read them fully, not partially.

For example:
- If asked to modify the navbar → read `src/app/components/Navigation.tsx` and understand the scroll progress logic
- If asked to add a new page → read an existing page file, the App.tsx routing structure, and understand the component pattern
- If asked to add a UI component → read an existing UI component from `src/app/components/ui/` to understand the pattern
- If asked to fix a styling bug → read the component, check Tailwind classes, and review `src/styles/theme.css` for CSS variables

### Step 3 — State Your Understanding

Before proposing any code, briefly explain:
1. What the current code does (the relevant parts)
2. What files are involved
3. How components and data flow between them
4. What the user is asking to change
5. What your plan is (which files to modify, what to add, what to change)

Wait for confirmation before implementing.

---

## RULE 2: Never Assume, Always Verify

Do NOT assume file paths, component names, or props from memory. Read the actual files.
Do NOT assume Vite or React versions. Check `package.json` for exact versions.
Do NOT assume which UI components are available. Check `src/app/components/ui/` directory.
Do NOT assume Tailwind config values. Check `src/styles/theme.css` for CSS variables (Tailwind v4 uses CSS-based config).
Do NOT assume color tokens or spacing. Check `src/styles/theme.css` for CSS variables (Tailwind v4 uses CSS-based config).
Do NOT assume path aliases work a certain way. Imports use `@/` which resolves to `src/` via vite.config.ts.
Do NOT assume asset paths. Images are in `src/assets/` and should be imported with `@/assets/...`.

---

## RULE 3: Respect Existing Patterns

This codebase has established patterns. Follow them.

**Before writing new code, answer these questions by reading existing code:**

**How are pages structured?** (component function, inline styles or Tailwind classes, section organization)
**How are components organized?** (UI components in `components/ui/`, page-specific in feature folders)
**How are UI components used?** (import from `@/app/components/ui/*`, Radix UI primitives with Tailwind styling)
**How are colors used?** (CSS custom properties in theme.css, inline styles with variables)
**How are animations/interactions added?** (Framer Motion via `motion` package, CSS transitions, tw-animate-css)
**How are icons used?** (Lucide React via `lucide-react`, react-icons)
**How is responsive design handled?** (breakpoints via useBreakpoint hook returning 'mobile' | 'tablet' | 'desktop')
**How are forms handled?** (react-hook-form, inline form patterns)

Then replicate the same patterns in your new code. Do NOT introduce a new pattern unless explicitly asked.

---

## RULE 4: Scope Your Changes

Only modify files that are directly related to the request.
Do NOT refactor unrelated code while implementing a feature.
Do NOT change formatting, linting, or style in files you didn't need to touch.
Do NOT rename existing components, variables, or files unless that IS the request.
If you discover a bug in unrelated code, mention it but do NOT fix it in the same change.

---

## RULE 5: Implementation Checklist

For every change, verify before presenting:

[ ] I read the directory structure first
[ ] I read all relevant files completely (not just the component I'm changing)
[ ] I understand how the current flow works end-to-end
[ ] My changes follow existing code patterns (naming, structure, imports)
[ ] I haven't broken any existing functionality
[ ] I've handled edge cases (empty states, loading states, error states)
[ ] I've included proper TypeScript types
[ ] My changes are scoped — no unrelated modifications
[ ] I've explained what I changed and why
[ ] I tested responsive behavior (mobile, tablet, desktop)
[ ] If adding images/static assets, I imported from `@/assets/...` (not `figma:asset/...`)

---

## RULE 6: How to Handle Different Request Types

### "Add a new page"
1. Check `src/app/pages/` for existing page structure
2. Read 1-2 existing pages as reference (component structure, imports, styling approach)
3. Add route in `src/app/App.tsx` `<Routes>` section
4. Implement following existing page patterns (inline styles or Tailwind, responsive via useBreakpoint)

### "Add a new component"
1. Determine if it's a reusable UI component (goes in `src/app/components/ui/`) or feature component
2. Read similar existing components for pattern reference
3. Follow naming conventions (PascalCase for files and components)
4. Implement with proper TypeScript types and responsive classes

### "Add a shadcn/ui component"
1. Use the existing Radix UI-based components in `src/app/components/ui/` as reference
2. Components are built with Radix UI primitives + Tailwind CSS
3. Follow the existing pattern (import from Radix, apply Tailwind classes, export variants)
4. No CLI tool — manually create based on existing patterns

### "Fix a bug"
1. Reproduce: understand the exact issue (visual, functional, runtime)
2. Trace: read the component and any parent/child components
3. Identify: pinpoint where the logic breaks
4. Fix: make the minimal change to fix the issue
5. Verify: confirm the fix works across breakpoints (mobile, tablet, desktop)

### "Modify existing behavior"
1. Read the current implementation fully
2. Identify all places the component/function is used (search for imports)
3. Understand downstream impact (what depends on this behavior)
4. Propose change with impact analysis
5. Implement with minimal disruption

### "Update styling"
1. Read the component and current Tailwind classes or inline styles
2. Understand the design system (CSS variables in theme.css, colors, spacing, typography)
3. Check `src/styles/theme.css` for custom CSS variables and theme values
4. Maintain consistency with similar components
5. Test across breakpoints and components

### "Update content"
1. Read the full content section
2. Maintain consistent tone and formatting
3. Check for related content that may need updates (e.g., if updating services list, check Navigation and Footer)
4. Preserve semantic HTML structure

---

## RULE 7: Communication Style

Lead with your understanding of the problem before jumping to solutions.
When proposing a plan, list the files you'll touch and what you'll do in each.
If something is ambiguous, ask before guessing.
If the change affects multiple pages or components, flag it explicitly.
After implementing, summarize: what changed, which files, and how to test it.

---

## RULE 8: Project-Specific Context

This is the **Eraviya Solutions** corporate website — a modern React + Vite site showcasing AI and software development services. Keep these in mind:

**Platform:** Vite 6.3.5 with React 18.3.1 (Client-side rendering, NOT Next.js)
**Router:** React Router v7.13.1 (BrowserRouter, NOT Next.js App Router)
**Styling:** Tailwind CSS v4.1.12 (CSS-based configuration in `src/styles/tailwind.css`)
**Styling:** CSS custom properties in theme.css for brand colors
**TypeScript:** Uses Vite defaults, no separate tsconfig.json
**Path Alias:** `@/` resolves to `src/` (configured in vite.config.ts)
**Content Areas:** Home, Blog, Contact, Portfolio, Services, Admin Dashboard
**Key Components:** Navigation, Footer, ScrollToTop, Page-specific sections, Admin components
**Design Accent:** Electric blue primary color (#0099D9), Navy blue (#1B2A6B), Accent cyan (#00C4FF)
**Icons:** Lucide React (lucide-react ^0.487.0), react-icons ^5.5.0
**Animations:** Framer Motion (motion ^12.23.24), tw-animate-css ^1.3.8
**Build Tool:** Vite 6.3.5 with Lightning CSS

**Critical Patterns:**
- Client-side routing with React Router (NOT Next.js App Router)
- Components use inline styles or Tailwind utility classes
- Responsive design via useBreakpoint hook ('mobile' | 'tablet' | 'desktop')
- Animations: Use Framer Motion for complex interactions, CSS transitions for simple effects
- Images: Import from `@/assets/...` path alias

**When working on any feature, consider:**
- Responsive behavior across all breakpoints (useBreakpoint hook)
- Accessibility (ARIA labels, semantic HTML, keyboard navigation)
- Performance (lazy loading, image optimization, bundle size)

---

## RULE 9: Common Commands

**Install dependencies:** `npm install` (or `pnpm install`)
**Run dev server:** `npm run dev` (runs on http://localhost:5173 by default)
**Build for production:** `npm run build`
**Preview production build:** `npm run preview` (after build)

---

## RULE 10: Things This Project DOES Have (Installed Dependencies)

**Core Framework:**
- **React:** 18.3.1
- **React DOM:** 18.3.1
- **Vite:** 6.3.5
- **TypeScript:** Built into Vite

**Routing:**
- **React Router:** 7.13.0 / react-router-dom ^7.13.1

**UI Libraries:**
- **Radix UI:** Full suite (accordion, alert-dialog, avatar, checkbox, collapsible, dialog, dropdown-menu, hover-card, label, menubar, navigation-menu, popover, progress, radio-group, scroll-area, select, separator, slider, switch, tabs, tooltip, etc.)
- **Material-UI:** @mui/material ^7.3.5, @mui/icons-material ^7.3.5
- **Icon Libraries:** lucide-react ^0.487.0, react-icons ^5.5.0

**Styling:**
- **Tailwind CSS:** 4.1.12 (CSS-based configuration in `src/styles/tailwind.css`)
- **@tailwindcss/vite:** 4.1.12 (Vite plugin)
- **tw-animate-css:** 1.3.8 (Tailwind animation utilities)
- **Class Utilities:** clsx ^2.1.1, tailwind-merge ^3.2.0, class-variance-authority ^0.7.1

**Form Handling:**
- **react-hook-form:** ^7.55.0

**Animations:**
- **motion (Framer Motion):** ^12.23.24

**Data & Visualization:**
- **recharts:** 2.15.2 (charts and graphs)

**Theme/Notifications:**
- **next-themes:** 0.4.6 (included for sonner toast component, not actively used)

**Notifications:**
- **sonner:** ^2.0.3 (toast notifications)

**Date & Time:**
- **date-fns:** 3.6.0
- **react-day-picker:** 8.10.1

**UI Components:**
- **cmdk:** 1.1.1 (command menu)
- **vaul:** ^1.1.2 (drawer component)
- **react-resizable-panels:** ^2.1.7
- **input-otp:** 1.4.2
- **embla-carousel-react:** 8.6.0

**Development Tools:**
- **@vitejs/plugin-react:** 4.7.0

---

## RULE 11: Things This Project Does NOT Have

- No Next.js (uses Vite + React Router)
- No server-side rendering
- No state management library (Zustand, Redux, etc.)
- No i18n/translations
- No dark/light mode toggle (single theme only)
- No separate tailwind.config.js file (Tailwind v4 uses CSS-based config in tailwind.css)
- No tsconfig.json (uses Vite defaults)

Do NOT suggest adding these unless explicitly requested by the user.

**Note:** The project DOES have:
- Admin authentication (localStorage-based, see ProtectedRoute component)
- Backend API (FastAPI with PostgreSQL database)
- Database migrations (Alembic)

---

## RULE 12: Asset Import Convention

**CRITICAL:** When importing images/assets, always use the `@/assets/...` path alias:

**CORRECT:**
```tsx
import darkLogo from '@/assets/a729335da831e5bf5096dbfb50b68ba3dc4e910e.png';
```

**WRONG:**
```tsx
import darkLogo from 'figma:asset/a729335da831e5bf5096dbfb50b68ba3dc4e910e.png';
```

The `figma:asset/...` paths are generated by Figma-to-code export tools and are NOT valid import paths. Always replace them with `@/assets/...`.

---

## RULE 13: Vite Configuration

The `vite.config.ts` contains important configuration:

- **Path Alias:** `@/` resolves to `./src/`
- **Plugins:** React (@vitejs/plugin-react) and Tailwind (@tailwindcss/vite)
- **Assets Include:** SVG and CSV files can be imported as raw strings
- **Server:** allowedHosts: true (for network access in development)

When adding new imports or resolving paths, remember that Vite handles module resolution, not Next.js.

---

## RULE 14: Tailwind CSS v4 Specifics

This project uses **Tailwind CSS v4**, which has a different configuration approach:

1. **Configuration via CSS:** No `tailwind.config.js` file. Configuration is in `src/styles/tailwind.css`:
   ```css
   @import 'tailwindcss' source(none);
   @source '../**/*.{js,ts,jsx,tsx}';
   ```

2. **CSS Variables:** Theme colors and tokens are in `src/styles/theme.css` using CSS custom properties

3. **Do NOT create** a `tailwind.config.js` file — it will conflict with v4's CSS-based config

---

## RULE 15: Responsive Design with useBreakpoint Hook

This project uses a custom `useBreakpoint()` hook for responsive behavior:

```tsx
import { useBreakpoint } from '../hooks/useBreakpoint';

const bp = useBreakpoint(); // returns 'mobile' | 'tablet' | 'desktop'
```

**Breakpoint definitions:**
- **mobile:** < 768px
- **tablet:** 768px - 1024px
- **desktop:** > 1024px

Use this hook in components to conditionally render or style based on screen size, rather than relying solely on Tailwind's responsive classes.

---

## RULE 16: Component Structure Reference

**UI Components (`src/app/components/ui/`):**
48+ reusable components including: accordion, alert-dialog, alert, aspect-ratio, avatar, badge, breadcrumb, button, calendar, card, carousel, chart, checkbox, collapsible, command, context-menu, dialog, drawer, dropdown-menu, form, hover-card, input-otp, input, label, menubar, navigation-menu, pagination, popover, progress, radio-group, resizable, scroll-area, select, separator, sheet, sidebar, skeleton, slider, sonner, switch, table, tabs, textarea, toggle-group, toggle, tooltip

**Page Components (`src/app/pages/`):**
- HomePage.tsx
- ServicesPage.tsx
- PortfolioPage.tsx
- PortfolioDetailPage.tsx
- BlogPage.tsx
- BlogDetailPage.tsx
- ContactPage.tsx

**Admin Pages (`src/app/pages/admin/`):**
- AdminLoginPage.tsx
- AdminDashboardPage.tsx
- AdminBlogListPage.tsx
- AdminBlogEditPage.tsx
- AdminPortfolioListPage.tsx
- AdminPortfolioEditPage.tsx
- AdminContactSubmissionsPage.tsx

**Feature Components (`src/app/components/`):**
- home/ (homepage-specific sections)
- services/ (services page components)
- portfolio/ (portfolio components)
- contact/ (contact form and related)
- blog/ (blog listing and detail components)
- admin/ (admin dashboard components: AdminLayout, ProtectedRoute)

---

## RULE 17: Figma Import Convention

When code is exported from Figma design tools, it may contain:
- `figma:asset/...` import paths → **MUST be changed to `@/assets/...`**
- Inline styles that may need conversion to Tailwind classes
- Components that may need refactoring to follow project patterns

Always verify and fix Figma exports before integrating them into the codebase.

---

## RULE 18: Backend Structure (FastAPI)

The backend follows a clean 4-layer architecture:

**Backend Directory Structure:**
```
backend/
├── alembic/              # Database migrations
│   ├── versions/         # Migration files
│   └── env.py           # Alembic environment config
├── core/                # Logger, exception handler
├── database/            # DB connection, SQLAlchemy models
│   ├── db.py           # Database session management
│   └── models/         # SQLAlchemy model definitions
├── interactors/         # Business logic layer (domain operations)
├── routes/             # API endpoints (HTTP concerns, validation)
├── service/            # External services (auth, email, S3, etc.)
├── utils/              # Helper functions
└── settings.py         # Configuration (dev/prod environments)
```

**Layer Responsibilities:**

| Layer | Purpose | Example |
|-------|---------|---------|
| **routes/** | HTTP concerns: validation, response formatting, status codes | Parse slug, call service, return 404 if None |
| **service/** | Business logic: orchestration, external calls | Call interactors, format response, send email |
| **interactors/** | Domain operations: CRUD rules | Query by slug, validate published status |
| **database/** | Data access: SQLAlchemy models, queries | `session.query(Article).filter_by(slug=slug).first()` |

**Entry Point:** `main.py` (FastAPI app with CORS middleware)

**Database:** PostgreSQL with SQLAlchemy ORM and Alembic migrations

---

## RULE 19: Admin Dashboard

The admin dashboard is protected and requires authentication:

**Admin Components (`src/app/components/admin/`):**
- `ProtectedRoute.tsx` - Wrapper component that checks authentication
- `AdminLayout.tsx` - Layout wrapper for admin pages with sidebar/navigation

**Admin Routes Structure:**
```tsx
<Route path="/admin" element={<AdminLayout />}>
  <Route path="login" element={<AdminLoginPage />} />
  <Route path="dashboard" element={<ProtectedRoute><AdminDashboardPage /></ProtectedRoute>} />
  <Route path="blog" element={<ProtectedRoute><AdminBlogListPage /></ProtectedRoute>} />
  <Route path="blog/:id" element={<ProtectedRoute><AdminBlogEditPage /></ProtectedRoute>} />
  <Route path="portfolio" element={<ProtectedRoute><AdminPortfolioListPage /></ProtectedRoute>} />
  <Route path="portfolio/:id" element={<ProtectedRoute><AdminPortfolioEditPage /></ProtectedRoute>} />
  <Route path="contact" element={<ProtectedRoute><AdminContactSubmissionsPage /></ProtectedRoute>} />
</Route>
```

**Authentication:** Uses localStorage for token storage. Check ProtectedRoute component for exact implementation.

---

## RULE 20: Form Validation

Forms use react-hook-form with zod validation:

```tsx
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';

const schema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

const form = useForm({
  resolver: zodResolver(schema),
  defaultValues: { name: "", email: "", message: "" }
});
```

---

## RULE 21: Toast Notifications

Use the `sonner` package for toast notifications:

```tsx
import { toast } from 'sonner';

// Success toast
toast.success('Changes saved successfully');

// Error toast
toast.error('Something went wrong');

// Promise toast
toast.promise(saveMutation.mutateAsync(data), {
  loading: 'Saving...',
  success: 'Saved!',
  error: 'Failed to save'
});
```

---

## RULE 22: Icon Usage

**Lucide React (primary):**
```tsx
import { ChevronRight, Mail, Phone } from 'lucide-react';
<ChevronRight className="h-4 w-4" />
```

**React Icons (secondary):**
```tsx
import { FaGithub, FaLinkedin } from 'react-icons/fa';
<FaGithub className="h-5 w-5" />
```

---

## RULE 23: Git Workflow

This project uses a **branch-based workflow** for code changes:

**Branch Structure:**
- `master` — Production branch (default), contains finalized/stable code only
- `integration` — Development branch where all changes are pushed first

**Workflow:**
1. Always work on the `integration` branch for new features, bug fixes, or changes
2. Push changes to `integration` branch
3. Once code is finalized and tested, merge `integration` into `master`
4. Never push directly to `master` unless explicitly approved

**Commands:**
```bash
# Switch to integration branch
git checkout integration

# Make changes and commit
git add .
git commit -m "Description of changes"

# Push to integration
git push origin integration

# When finalized, merge to master
git checkout master
git merge integration
git push origin master
```

**Remote Repository:**
- SSH: `git@github.com-personal:Ervaiya-Interns/eraviya-website.git`
- HTTPS: `https://github.com/Ervaiya-Interns/eraviya-website`

---

## RULE 24: GitHub Pages Deployment

The frontend is configured for GitHub Pages deployment:

**Deployment Configuration:**
- **Base Path:** `/eraviya-website/` (set in `frontend/vite.config.ts`)
- **Router basename:** `/eraviya-website/` (set in `frontend/src/app/App.tsx`)
- **Build Output:** `frontend/dist/`

**Deploy Commands:**
```bash
cd frontend
npm run deploy  # Builds and pushes to gh-pages branch
```

**GitHub Pages Settings:**
- Source: `gh-pages` branch
- Folder: `/ (root)`
- URL: `https://ervaiya-interns.github.io/eraviya-website/`

**Important Notes:**
- Only the frontend can be hosted on GitHub Pages (static site only)
- The backend (FastAPI) requires separate hosting (Railway, Render, Fly.io, etc.)
- When changing the repository name, update `base` in vite.config.ts and `basename` in App.tsx
