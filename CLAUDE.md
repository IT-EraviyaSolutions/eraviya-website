# Agent Rules — Eraviya Solutions Codebase

## RULE 1: Understand Before You Touch

Before writing or modifying ANY code, you MUST follow this sequence. No exceptions.

### Step 1 — Map the Codebase

Understand the folder structure and how things are organized:

**Identify the Project Structure:**
- **Monorepo Structure:** This is a monorepo with `frontend/` (Vite + React) and `backend/` (FastAPI) directories
- **Entry point:** `frontend/src/main.tsx` (renders `<App />` into #root)
- **Main app:** `frontend/src/app/App.tsx` (React Router setup with BrowserRouter)
- **Page routes:** `frontend/src/app/pages/` directory (HomePage, ServicesPage, PortfolioPage, PortfolioDetailPage, BlogPage, BlogDetailPage, ContactPage, NotFoundPage)
- **Admin routes:** `frontend/src/app/pages/admin/` (AdminDashboard, AdminBlogList, AdminPortfolioList, AdminContactSubmissions, AdminNotFound)
- **Dynamic routes:** `/portfolio/:slug`, `/blog/:slug`, `/admin/blog/:id/edit`, `/admin/portfolio/:id/edit`
- **Global components:** `frontend/src/app/components/Navigation.tsx`, `frontend/src/app/components/Footer.tsx`, `frontend/src/app/components/ScrollToTop.tsx`, `frontend/src/app/components/PublicLayout.tsx`
- **Global styles:** `frontend/src/styles/index.css`, `frontend/src/styles/tailwind.css` (Tailwind v4 CSS-based config), `frontend/src/styles/theme.css` (CSS variables), `frontend/src/styles/fonts.css`

**Identify component layers:**
- **Reusable UI components:** `frontend/src/app/components/ui/` (47 Radix UI primitives + shadcn/ui components)
- **Page-specific components:** `frontend/src/app/components/home/`, `frontend/src/app/components/services/`, `frontend/src/app/components/portfolio/`, `frontend/src/app/components/contact/`, `frontend/src/app/components/blog/`
- **Shared layout components:** PublicLayout (wraps public pages with Nav, Footer, ParticleCanvas), Navigation, Footer, ScrollToTop
- **Global components:** ErrorBoundary, GlobalParticleCanvas, Hero, Industries, Services, WhyEraviya, CTABanner
- **Custom hooks:** `frontend/src/app/hooks/useBreakpoint.ts`

**Identify configuration files:**
- `frontend/vite.config.ts` — Vite configuration with React, Tailwind plugins, `@/` path alias, base `/`
- `frontend/tsconfig.json` — TypeScript configuration with `@/` path alias matching Vite config
- `frontend/postcss.config.mjs` — Minimal config (Tailwind v4 handles PostCSS automatically)
- `frontend/package.json` — Dependencies and scripts
- `frontend/.prettierrc` — Prettier configuration with tailwind plugin

**Identify utilities and libraries:**
- `frontend/src/app/hooks/useBreakpoint.ts` — Returns 'mobile' | 'tablet' | 'desktop' based on screen width
- `frontend/src/app/lib/api.ts` — API client for backend communication
- `frontend/src/app/lib/auth.ts` — Authentication utilities (localStorage-based)
- `frontend/src/app/components/ui/utils.ts` — `cn()` utility for class name merging

**Identify assets:**
- `frontend/src/assets/` — Static images (logos, brand assets, hero background)
- `frontend/src/assets/videos/` — Video assets (hero background video)
- Import images using `@/assets/...` path alias (NOT `figma:asset/...`)

Do NOT skip this step even if you think you know the codebase.

### Step 2 — Read the Relevant Files

Once you know the structure, read the files that are DIRECTLY related to the user's request. Read them fully, not partially.

For example:
- If asked to modify the navbar → read `frontend/src/app/components/Navigation.tsx` and understand the scroll progress logic
- If asked to add a new page → read an existing page file, the App.tsx routing structure, and understand the component pattern
- If asked to add a UI component → read an existing UI component from `frontend/src/app/components/ui/` to understand the pattern
- If asked to fix a styling bug → read the component, check Tailwind classes, and review `frontend/src/styles/theme.css` for CSS variables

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
Do NOT assume Vite or React versions. Check `frontend/package.json` for exact versions.
Do NOT assume which UI components are available. Check `frontend/src/app/components/ui/` directory.
Do NOT assume Tailwind config values. Check `frontend/src/styles/theme.css` for CSS variables (Tailwind v4 uses CSS-based config).
Do NOT assume color tokens or spacing. Check `frontend/src/styles/theme.css` for CSS variables (Tailwind v4 uses CSS-based config).
Do NOT assume path aliases work a certain way. Imports use `@/` which resolves to `frontend/src/` via vite.config.ts and tsconfig.json.
Do NOT assume asset paths. Images are in `frontend/src/assets/` and should be imported with `@/assets/...`.
**IMPORTANT:** All source code is in the `frontend/` directory, not at the project root.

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
**How are forms handled?** (react-hook-form with zod validation)
**How is API communication done?** (via `frontend/src/app/lib/api.ts`)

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
[ ] I understand the current flow works end-to-end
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
1. Check `frontend/src/app/pages/` for existing page structure
2. Read 1-2 existing pages as reference (component structure, imports, styling approach)
3. Add route in `frontend/src/app/App.tsx` `<Routes>` section
4. Implement following existing page patterns (inline styles or Tailwind, responsive via useBreakpoint)

### "Add a new component"
1. Determine if it's a reusable UI component (goes in `frontend/src/app/components/ui/`) or feature component
2. Read similar existing components for pattern reference
3. Follow naming conventions (PascalCase for files and components)
4. Implement with proper TypeScript types and responsive classes

### "Add a shadcn/ui component"
1. Use the existing Radix UI-based components in `frontend/src/app/components/ui/` as reference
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
3. Check `frontend/src/styles/theme.css` for custom CSS variables and theme values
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
**Router:** React Router v7.13.0/v7.13.1 (BrowserRouter, NOT Next.js App Router)
**Styling:** Tailwind CSS v4.1.12 (CSS-based configuration in `frontend/src/styles/tailwind.css`)
**Styling:** CSS custom properties in theme.css for brand colors
**TypeScript:** tsconfig.json with strict mode enabled
**Path Alias:** `@/` resolves to `frontend/src/` (configured in both vite.config.ts and tsconfig.json)
**Content Areas:** Home, Blog, Contact, Portfolio, Services, Admin Dashboard
**Key Components:** Navigation, Footer, ScrollToTop, ErrorBoundary, GlobalParticleCanvas, Page-specific sections
**Design Accent:** Electric blue primary color (#0099D9), Navy blue (#1B2A6B), Accent cyan (#00C4FF)
**Icons:** Lucide React (lucide-react 0.487.0), react-icons 5.5.0
**Animations:** Framer Motion (motion 12.23.24), tw-animate-css 1.3.8
**Build Tool:** Vite 6.3.5

**Critical Patterns:**
- Client-side routing with React Router (NOT Next.js App Router)
- Components use inline styles or Tailwind utility classes
- Responsive design via useBreakpoint hook ('mobile' | 'tablet' | 'desktop')
- Animations: Use Framer Motion for complex interactions, CSS transitions for simple effects
- Images: Import from `@/assets/...` path alias
- API calls: Use `frontend/src/app/lib/api.ts` for backend communication
- Auth: Use `frontend/src/app/lib/auth.ts` for authentication utilities

**When working on any feature, consider:**
- Responsive behavior across all breakpoints (useBreakpoint hook)
- Accessibility (ARIA labels, semantic HTML, keyboard navigation)
- Performance (lazy loading, image optimization, bundle size)

---

## RULE 9: Common Commands

**Install dependencies:** `npm install` (run in `frontend/` directory)
**Run dev server:** `npm run dev` (runs on http://localhost:5173 by default)
**Build for production:** `npm run build`
**Preview production build:** `npm run preview` (after build)
**Format code:** `npm run format` (uses Prettier with Tailwind plugin)
**Deploy to GitHub Pages:** `npm run deploy` (builds and pushes to gh-pages branch)

---

## RULE 10: Things This Project DOES Have (Installed Dependencies)

**Core Framework:**
- **React:** 18.3.1 (peer dependency)
- **React DOM:** 18.3.1 (peer dependency)
- **Vite:** 6.3.5
- **TypeScript:** 5.x (via Vite)

**Routing:**
- **React Router:** 7.13.0 / react-router-dom 7.13.1

**UI Libraries:**
- **Radix UI:** Full suite (accordion, alert-dialog, avatar, checkbox, collapsible, dialog, dropdown-menu, hover-card, label, menubar, navigation-menu, popover, progress, radio-group, scroll-area, select, separator, slider, switch, tabs, tooltip, aspect-ratio, context-menu, toggle, toggle-group)
- **Icon Libraries:** lucide-react 0.487.0, react-icons 5.5.0

**Styling:**
- **Tailwind CSS:** 4.1.12 (CSS-based configuration in `frontend/src/styles/tailwind.css`)
- **@tailwindcss/vite:** 4.1.12 (Vite plugin)
- **tw-animate-css:** 1.3.8 (Tailwind animation utilities)
- **Class Utilities:** clsx 2.1.1, tailwind-merge 3.2.0, class-variance-authority 0.7.1

**Form Handling:**
- **react-hook-form:** 7.55.0
- **@hookform/resolvers:** 5.2.2
- **zod:** 4.3.6 (schema validation)

**Animations:**
- **motion (Framer Motion):** 12.23.24

**Data & Visualization:**
- **recharts:** 2.15.2 (charts and graphs)

**Notifications:**
- **sonner:** (toast notifications - implicitly via shadcn/ui)

**Date & Time:**
- **date-fns:** 3.6.0
- **react-day-picker:** 8.10.1

**UI Components:**
- **cmdk:** 1.1.1 (command menu)
- **vaul:** 1.1.2 (drawer component)
- **react-resizable-panels:** 2.1.7
- **input-otp:** 1.4.2
- **embla-carousel-react:** 8.6.0

**Scheduling:**
- **@calcom/embed-react:** 1.5.3 (Cal.com scheduling widget)

**Development Tools:**
- **@vitejs/plugin-react:** 4.7.0
- **gh-pages:** 6.3.0 (GitHub Pages deployment)
- **prettier:** 3.8.1
- **prettier-plugin-tailwindcss:** 0.7.2

---

## RULE 11: Things This Project Does NOT Have

- No Next.js (uses Vite + React Router)
- No server-side rendering
- No state management library (Zustand, Redux, etc.)
- No i18n/translations
- No dark/light mode toggle (single theme only)
- No separate tailwind.config.js file (Tailwind v4 uses CSS-based config in tailwind.css)
- No Material-UI (MUI) components in active use

Do NOT suggest adding these unless explicitly requested by the user.

**Note:** The project DOES have:
- Admin authentication (localStorage-based, see ProtectedRoute component and frontend/src/app/lib/auth.ts)
- Backend API (FastAPI with PostgreSQL database)
- Database migrations (Alembic)

---

## RULE 12: Asset Import Convention

**CRITICAL:** When importing images/assets, always use the `@/assets/...` path alias:

**CORRECT:**
```tsx
import darkLogo from '@/assets/eraviya-logo-colored.webp';
import heroVideo from '@/assets/videos/hero-background-video.mp4';
```

**WRONG:**
```tsx
import darkLogo from 'figma:asset/a729335da831e5bf5096dbfb50b68ba3dc4e910e.png';
```

The `figma:asset/...` paths are generated by Figma-to-code export tools and are NOT valid import paths. Always replace them with `@/assets/...`.

**Available Assets:**
- `@/assets/eraviya-logo-colored.webp` - Colored logo
- `@/assets/eraviya-logo-white.webp` - White logo
- `@/assets/eraviyaLogoLetterMark.webp` - Letter mark logo
- `@/assets/images/` - Contains blog and portfolio images

---

## RULE 13: Vite Configuration

The `frontend/vite.config.ts` contains important configuration:

- **Base Path:** `/` for Contabo/Vercel/Netlify deployment (changed from `/eraviya-website/`)
- **Path Alias:** `@/` resolves to `./src/` (which is `frontend/src/`)
- **Plugins:** React (@vitejs/plugin-react) and Tailwind (@tailwindcss/vite)
- **Assets Include:** SVG and CSV files can be imported as raw strings
- **Server:** allowedHosts: true (for network access in development)

When adding new imports or resolving paths, remember that Vite handles module resolution, not Next.js.

---

## RULE 14: Tailwind CSS v4 Specifics

This project uses **Tailwind CSS v4**, which has a different configuration approach:

1. **Configuration via CSS:** No `tailwind.config.js` file. Configuration is in `frontend/src/styles/tailwind.css`:
   ```css
   @import 'tailwindcss' source(none);
   @source '../**/*.{js,ts,jsx,tsx}';
   ```

2. **CSS Variables:** Theme colors and tokens are in `frontend/src/styles/theme.css` using CSS custom properties

3. **Do NOT create** a `tailwind.config.js` file — it will conflict with v4's CSS-based config

---

## RULE 15: Responsive Design with useBreakpoint Hook

This project uses a custom `useBreakpoint()` hook for responsive behavior:

```tsx
import { useBreakpoint } from '@/app/hooks/useBreakpoint';

const bp = useBreakpoint(); // returns 'mobile' | 'tablet' | 'desktop'
```

**Breakpoint definitions:**
- **mobile:** < 768px
- **tablet:** 768px - 1024px
- **desktop:** > 1024px

Use this hook in components to conditionally render or style based on screen size, rather than relying solely on Tailwind's responsive classes.

---

## RULE 16: Component Structure Reference

**UI Components (`frontend/src/app/components/ui/`):**
47 reusable components: accordion, alert, alert-dialog, aspect-ratio, avatar, badge, breadcrumb, button, calendar, card, carousel, chart, checkbox, collapsible, command, context-menu, dialog, drawer, dropdown-menu, form, hover-card, input, input-otp, label, menubar, navigation-menu, pagination, popover, progress, radio-group, resizable, scroll-area, select, separator, sheet, sidebar, skeleton, slider, switch, table, tabs, textarea, timeline, toggle, toggle-group, tooltip

**Global Components (`frontend/src/app/components/`):**
- `Navigation.tsx` - Main navigation bar with scroll progress
- `Footer.tsx` - Site footer
- `ScrollToTop.tsx` - Scrolls to top on route changes
- `ErrorBoundary.tsx` - Error boundary component
- `GlobalParticleCanvas.tsx` - Particle animation background (public pages only)
- `Hero.tsx` - Hero section component
- `Industries.tsx` - Industries strip section
- `Services.tsx` - Services preview section
- `WhyEraviya.tsx` - Why choose Eraviya section
- `CTABanner.tsx` - Call-to-action banner
- `PublicLayout.tsx` - Layout wrapper for public pages (Nav, Footer, ParticleCanvas)

**Page Components (`frontend/src/app/pages/`):**
- `HomePage.tsx`
- `ServicesPage.tsx`
- `PortfolioPage.tsx`
- `PortfolioDetailPage.tsx`
- `BlogPage.tsx`
- `BlogDetailPage.tsx`
- `ContactPage.tsx`
- `NotFoundPage.tsx` - 404 page for public routes

**Admin Pages (`frontend/src/app/pages/admin/`):**
- `index.ts` - Admin page exports
- `AdminLoginPage.tsx`
- `AdminDashboardPage.tsx`
- `AdminBlogListPage.tsx`
- `AdminBlogEditPage.tsx`
- `AdminPortfolioListPage.tsx`
- `AdminPortfolioEditPage.tsx`
- `AdminContactSubmissionsPage.tsx`
- `AdminNotFoundPage.tsx` - 404 page for admin routes

**Feature Components (`frontend/src/app/components/`):**
- `home/` (homepage-specific sections): PortfolioPreview, StatsStrip, Testimonials, video-background
- `services/` (services page components): HowWeWork, IndustriesStrip, ServiceDetailCards, ServicesHero
- `portfolio/` (portfolio components): FilterBar, PortfolioHero, ProjectGrid, PortfolioTimeline
- `blog/` (blog components): ArticleGrid, BlogHero, FeaturedPost
- `contact/` (contact form and related): ContactForm, ContactHero, ContactSection, FAQSection, FileUpload, CalEmbed, CalFloatingButton
- `admin/` (admin dashboard components): AdminLayout, ProtectedRoute
- `figma/` (Figma-related): ImageWithFallback

**Libraries (`frontend/src/app/lib/`):**
- `api.ts` - API client for backend communication
- `auth.ts` - Authentication utilities (token management in localStorage)

---

## RULE 17: Figma Import Convention

When code is exported from Figma design tools, it may contain:
- `figma:asset/...` import paths → **MUST be changed to `@/assets/...`**
- Inline styles that may need conversion to Tailwind classes
- Components that may need refactoring to follow project patterns

Always verify and fix Figma exports before integrating them into the codebase.

**Figma Components:**
- `frontend/src/app/components/figma/ImageWithFallback.tsx` - Image component with fallback handling

---

## RULE 18: Backend Structure (FastAPI)

The backend follows a clean 4-layer architecture:

**Backend Directory Structure:**
```
backend/
├── alembic/              # Database migrations
│   ├── env.py           # Alembic environment config
│   └── migrations/      # Migration files
├── core/                # Logger, exception handler
├── database/            # DB connection, SQLAlchemy models
│   ├── db.py           # Database session management
│   ├── migrate.py      # Migration utilities
│   └── models/         # SQLAlchemy model definitions
│       └── exceptions.py
├── interactors/         # Business logic layer (domain operations)
├── routes/             # API endpoints (HTTP concerns, validation)
├── service/            # External services (auth, email, S3, etc.)
├── utils/              # Helper functions
│   ├── schema.py
│   ├── helper.py
│   ├── enums.py
│   └── custom_exceptions.py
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

**Admin Components (`frontend/src/app/components/admin/`):**
- `ProtectedRoute.tsx` - Wrapper component that checks authentication
- `AdminLayout.tsx` - Layout wrapper for admin pages with sidebar/navigation

**Admin Routes Structure:**
```tsx
// Public admin login
<Route path="/admin/login" element={<AdminLoginPage />} />

// Protected admin routes
<Route path="/admin" element={<ProtectedRoute><AdminLayout /></ProtectedRoute>}>
  <Route index element={<AdminDashboardPage />} />
  <Route path="blog" element={<AdminBlogListPage />} />
  <Route path="blog/new" element={<AdminBlogEditPage />} />
  <Route path="blog/:id/edit" element={<AdminBlogEditPage />} />
  <Route path="portfolio" element={<AdminPortfolioListPage />} />
  <Route path="portfolio/new" element={<AdminPortfolioEditPage />} />
  <Route path="portfolio/:id/edit" element={<AdminPortfolioEditPage />} />
  <Route path="contact" element={<AdminContactSubmissionsPage />} />
  <Route path="*" element={<AdminNotFoundPage />} />
</Route>
```

**Authentication:** Uses localStorage for token storage. Check `frontend/src/app/lib/auth.ts` for exact implementation.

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
- HTTPS: `https://github.com/Ervaiya-Interns/eraviya-website`

---

## RULE 24: Deployment

The frontend can be deployed to multiple platforms:

**Vite Configuration:**
- **Base Path:** `/` (set in `frontend/vite.config.ts`)
- **Build Output:** `frontend/dist/`

**GitHub Pages Deployment:**
```bash
cd frontend
npm run deploy  # Builds and pushes to gh-pages branch
```
- URL: `https://ervaiya-interns.github.io/eraviya-website/`

**Other Platforms:**
- **Contabo/Vercel/Netlify:** Use base path `/` (already configured)
- Build command: `npm run build`
- Output directory: `dist/`

**Important Notes:**
- Only the frontend can be hosted on GitHub Pages (static site only)
- The backend (FastAPI) requires separate hosting (Railway, Render, Fly.io, etc.)
- When changing deployment target, update `base` in vite.config.ts if needed

---

## RULE 25: TypeScript Configuration

The project uses `frontend/tsconfig.json` with the following key settings:

- **Strict mode enabled** - All type checking is strict
- **Path alias** - `@/*` resolves to `./src/*` (matches Vite config)
- **JSX** - Set to `react-jsx` for React 17+ transform
- **Module resolution** - Set to `bundler` for Vite compatibility
- **No unused locals/parameters** - Enforced via compiler options

---

## RULE 26: API Integration

For backend API communication, use the API client in `frontend/src/app/lib/api.ts`:

```tsx
import { api } from '@/app/lib/api';

// Example: Fetch blog posts
const posts = await api.get('/blog');

// Example: Create new portfolio item
const newItem = await api.post('/portfolio', data);
```

This handles:
- Base URL configuration
- Request/response interceptors
- Authentication headers (via auth.ts)
- Error handling

---

## RULE 27: Error Handling

The app includes an ErrorBoundary component that wraps the entire app:

```tsx
<ErrorBoundary>
  <BrowserRouter>
    <AppContent />
  </BrowserRouter>
</ErrorBoundary>
```

For route-specific error handling, consider:
- Try-catch blocks in API calls
- Loading/error states in components
- User-friendly error messages

---

## RULE 28: Global Particle Canvas

The `GlobalParticleCanvas` component renders an animated particle background on public pages:

- Only rendered on non-admin routes (controlled via PublicLayout)
- Positioned behind content with CSS z-index
- Import and usage in `frontend/src/app/components/PublicLayout.tsx`

---

## RULE 29: Code Formatting

The project uses Prettier with Tailwind CSS plugin:

**Configuration (`frontend/.prettierrc`):**
- Uses `prettier-plugin-tailwindcss` for class name sorting
- Run with `npm run format`

**Style Guide:**
- Use Tailwind classes where possible
- Keep class names in logical groups (plugin auto-sorts)
- Prefer component files over inline styles for complex logic

---

## RULE 30: Docker Deployment

The project includes Docker configuration for deployment:

**Files:**
- `Dockerfile.FE` - Frontend Dockerfile
- `Dockerfile.BE` - Backend Dockerfile
- `docker-compose.yml` - Multi-container orchestration
- `nginx.conf` - Nginx reverse proxy configuration

**Build and run:**
```bash
docker-compose up --build
```

---

## RULE 31: Keep CLAUDE.md Updated

This CLAUDE.md file is the single source of truth for codebase knowledge. It MUST be kept in sync with the actual codebase.

**When to Update CLAUDE.md:**

Update this file when:
- Adding new pages, components, or features
- Changing the project structure (new directories, moved files)
- Installing or removing significant dependencies
- Modifying routing structure
- Changing configuration files (vite.config.ts, tsconfig.json, etc.)
- Adding new patterns or conventions
- Removing or deprecating existing features

**How to Update:**

1. **Read the current CLAUDE.md first** to understand what's documented
2. **Explore the codebase** to verify actual current state
3. **Update the relevant rules** with accurate information
4. **Add new rules** if introducing new concepts
5. **Remove or update outdated information**

**What to Document:**

- File paths and directory structures (always include `frontend/` prefix)
- Component names and their purposes
- Dependencies and versions (especially in RULE 10)
- Configuration details
- Patterns and conventions
- Commands for common operations

**Pro Tip:**
When making significant changes to the codebase, include a documentation update as part of the task. If you discover CLAUDE.md is outdated during any task, update it as a secondary action.

**Meta-Note:**
This rule itself demonstrates the self-documenting nature of this file. If you add a new pattern or discover something missing, document it here for future sessions.
