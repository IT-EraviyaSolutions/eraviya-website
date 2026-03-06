# Eraviya Solutions Website 

A modern, full-stack corporate website for Eraviya Solutions - an AI and software development services company. Built with FastAPI (backend) and Vite + React (frontend).

## Overview

This is a professional portfolio and services website featuring:
- **Responsive Design** - Mobile-first approach with custom breakpoints
- **Modern UI** - Built with Radix UI primitives and shadcn/ui components
- **Content Management** - Blog, Portfolio, and Contact form sections
- **Admin Dashboard** - Protected admin routes for content management
- **Interactive Animations** - Framer Motion and particle effects
- **Dark/Light Theme** - CSS-based theme switching via custom properties

## Tech Stack

### Frontend
| Technology | Version | Purpose |
|------------|---------|---------|
| **React** | 18.3.1 | UI Framework |
| **Vite** | 6.3.5 | Build tool & dev server |
| **React Router** | 7.13.1 | Client-side routing |
| **Tailwind CSS** | 4.1.12 | Utility-first styling |
| **Radix UI** | Latest | Accessible component primitives |
| **Material-UI** | 7.3.5 | Additional UI components |
| **Framer Motion** | 12.23.24 | Animations |
| **React Hook Form** | 7.55.0 | Form handling |
| **Zod** | 4.3.6 | Schema validation |
| **Recharts** | 2.15.2 | Data visualization |
| **Lucide React** | 0.487.0 | Icon library |

### Backend
| Technology | Purpose |
|------------|---------|
| **FastAPI** | Web framework |
| **SQLAlchemy** | ORM |
| **Alembic** | Database migrations |
| **PostgreSQL** | Database |
| **Pydantic** | Request/response validation |

## Project Structure

```
eraviya-Website/
├── backend/                    # FastAPI backend
│   ├── alembic/               # Database migrations
│   │   ├── versions/          # Migration files
│   │   └── env.py             # Alembic environment
│   ├── core/                  # Logger and exception handler
│   ├── database/              # DB connection and models
│   │   ├── db.py             # Database session
│   │   └── models/           # SQLAlchemy models
│   ├── interactors/          # Business logic layer
│   ├── routes/               # API routes
│   ├── service/              # External services (auth, email, S3)
│   ├── utils/                # Helper functions
│   └── settings.py           # Configuration
│
├── frontend/                  # Vite + React frontend
│   ├── src/
│   │   ├── app/
│   │   │   ├── components/   # React components
│   │   │   │   ├── ui/       # 48+ Radix UI components
│   │   │   │   ├── admin/    # Admin dashboard components
│   │   │   │   ├── blog/     # Blog components
│   │   │   │   ├── contact/  # Contact form components
│   │   │   │   ├── home/     # Homepage components
│   │   │   │   ├── portfolio/# Portfolio components
│   │   │   │   └── services/ # Services components
│   │   │   ├── hooks/        # Custom React hooks
│   │   │   ├── pages/        # Route pages
│   │   │   │   ├── admin/    # Admin pages
│   │   │   │   ├── HomePage.tsx
│   │   │   │   ├── ServicesPage.tsx
│   │   │   │   ├── PortfolioPage.tsx
│   │   │   │   ├── BlogPage.tsx
│   │   │   │   └── ContactPage.tsx
│   │   │   └── App.tsx       # Main app with router
│   │   ├── assets/           # Static images
│   │   └── styles/           # Global CSS
│   │       ├── index.css
│   │       ├── tailwind.css  # Tailwind v4 config
│   │       └── theme.css     # CSS variables
│   ├── index.html
│   └── vite.config.ts
│
├── docker-compose.yml         # Container orchestration
├── nginx.conf                # Reverse proxy config
├── alembic.ini               # Alembic configuration
├── main.py                   # Backend entry point
└── requirements.txt          # Python dependencies
```

## Getting Started

### Prerequisites
- Node.js 18+
- Python 3.11+
- PostgreSQL 15+

### Local Development

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd eraviya-Website
   ```

2. **Backend setup**
   ```bash
   # Create virtual environment
   python -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate

   # Install dependencies
   pip install -r requirements.txt

   # Copy environment file
   cp .example.env .env
   # Edit .env with your configuration
   ```

3. **Frontend setup**
   ```bash
   cd frontend
   npm install
   ```

4. **Run backend**
   ```bash
   # From project root
   uvicorn main:app --reload
   ```
   Backend runs on http://localhost:8000

5. **Run frontend**
   ```bash
   cd frontend
   npm run dev
   ```
   Frontend runs on http://localhost:5173

### Docker Deployment

```bash
docker-compose up --build
```

Access the application:
- Frontend: http://localhost:3000
- Backend API: http://localhost:8000

## Available Scripts

### Frontend
| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run format` | Format code with Prettier |

### Backend
| Command | Description |
|---------|-------------|
| `uvicorn main:app --reload` | Start development server |
| `alembic revision --autogenerate -m "message"` | Create migration |
| `alembic upgrade head` | Apply migrations |

## Path Aliases

The frontend uses path aliases for cleaner imports:

```tsx
import Button from '@/app/components/ui/button';
import HomePage from '@/app/pages/HomePage';
import logo from '@/assets/logo.png';
```

Available aliases:
- `@` → `src/`

## Key Features

### Public Pages
- **Home** - Hero section, services overview, portfolio preview, stats
- **Services** - Detailed service offerings with industry solutions
- **Portfolio** - Project showcase with filtering and detail pages
- **Blog** - Articles with featured posts and categories
- **Contact** - Contact form with file upload support

### Admin Dashboard
- **Blog Management** - Create, edit, delete blog posts
- **Portfolio Management** - Create, edit, delete projects
- **Contact Submissions** - View and manage contact form submissions
- **Protected Routes** - Authentication required

### UI Components
48+ reusable components in `src/app/components/ui/`:
- Accordion, Alert, Avatar, Badge, Breadcrumb, Button, Calendar, Card
- Carousel, Chart, Checkbox, Collapsible, Command, Context Menu, Dialog
- Dropdown, Form, Hover Card, Input, Label, Menubar, Navigation Menu
- Pagination, Popover, Progress, Radio Group, Scroll Area, Select
- Separator, Sheet, Sidebar, Skeleton, Slider, Sonner (Toast), Switch
- Table, Tabs, Textarea, Toggle, Tooltip

## Styling

### Tailwind CSS v4
This project uses Tailwind CSS v4 with CSS-based configuration:
- Configuration in `src/styles/tailwind.css`
- Theme variables in `src/styles/theme.css`
- No separate `tailwind.config.js` file

### Theme Colors
- Primary: `#0099D9` (Electric Blue)
- Secondary: `#1B2A6B` (Navy Blue)
- Accent: `#00C4FF` (Cyan)

### Responsive Breakpoints
- Mobile: `< 768px`
- Tablet: `768px - 1024px`
- Desktop: `> 1024px`

Use the `useBreakpoint()` hook for responsive behavior:
```tsx
const bp = useBreakpoint(); // returns 'mobile' | 'tablet' | 'desktop'
```

## Migration Notes

This project was migrated from Create React App (CRA) to Vite. See [MIGRATION.md](./MIGRATION.md) for detailed changes.

For backend architecture planning, see [BACKEND_ARCHITECTURE_PLAN.md](./BACKEND_ARCHITECTURE_PLAN.md).

## License

Copyright © 2024 Eraviya Solutions. All rights reserved.
