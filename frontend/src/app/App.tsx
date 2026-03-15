import { BrowserRouter, Route, Routes } from "react-router-dom"
import { ErrorBoundary } from "./components/ErrorBoundary"
import { PublicLayout } from "./components/PublicLayout"
import { ScrollToTop } from "./components/ScrollToTop"

// Pages
import { BlogDetailPage } from "./pages/BlogDetailPage"
import { BlogPage } from "./pages/BlogPage"
import { ContactPage } from "./pages/ContactPage"
import { HomePage } from "./pages/HomePage"
import { NotFoundPage } from "./pages/NotFoundPage"
import { PortfolioDetailPage } from "./pages/PortfolioDetailPage"
import { PortfolioPage } from "./pages/PortfolioPage"
import { ServicesPage } from "./pages/ServicesPage"

// Admin Pages
import { AdminNotFoundPage } from "./pages/admin/AdminNotFoundPage"
import { AdminLayout } from "./components/admin/AdminLayout"
import { ProtectedRoute } from "./components/admin/ProtectedRoute"
import { AdminLoginPage } from "./pages/admin/AdminLoginPage"
import { AdminDashboardPage } from "./pages/admin/AdminDashboardPage"
import { AdminBlogListPage } from "./pages/admin/AdminBlogListPage"
import { AdminBlogEditPage } from "./pages/admin/AdminBlogEditPage"
import { AdminPortfolioListPage } from "./pages/admin/AdminPortfolioListPage"
import { AdminPortfolioEditPage } from "./pages/admin/AdminPortfolioEditPage"
import { AdminContactSubmissionsPage } from "./pages/admin/AdminContactSubmissionsPage"

export default function App() {
  return (
    <ErrorBoundary>
      <BrowserRouter>
        <ScrollToTop />
        <Routes>
          {/* ============================================================
              PUBLIC ROUTES with Layout
              Wrapped in PublicLayout (Nav, Footer, ParticleCanvas)
              ============================================================ */}
          <Route element={<PublicLayout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/portfolio" element={<PortfolioPage />} />
            <Route path="/portfolio/:slug" element={<PortfolioDetailPage />} />
            <Route path="/blog" element={<BlogPage />} />
            <Route path="/blog/:slug" element={<BlogDetailPage />} />
            <Route path="/contact" element={<ContactPage />} />
          </Route>

          {/* ============================================================
              ADMIN ROUTES
              Admin pages have their own layout with sidebar
              ============================================================ */}
          <Route path="/admin/login" element={<AdminLoginPage />} />

          <Route
            path="/admin"
            element={
              <ProtectedRoute>
                <AdminLayout />
              </ProtectedRoute>
            }
          >
            <Route index element={<AdminDashboardPage />} />
            <Route path="blog" element={<AdminBlogListPage />} />
            <Route path="blog/new" element={<AdminBlogEditPage />} />
            <Route path="blog/:id/edit" element={<AdminBlogEditPage />} />
            <Route path="portfolio" element={<AdminPortfolioListPage />} />
            <Route path="portfolio/new" element={<AdminPortfolioEditPage />} />
            <Route path="portfolio/:id/edit" element={<AdminPortfolioEditPage />} />
            <Route path="contact" element={<AdminContactSubmissionsPage />} />
            {/* Admin 404 - nested catch-all for admin routes */}
            <Route path="*" element={<AdminNotFoundPage />} />
          </Route>

          {/* ============================================================
              CATCH-ALL 404 (must be LAST)
              Full-screen standalone page (no Nav, Footer, Particles)
              ============================================================ */}
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </BrowserRouter>
    </ErrorBoundary>
  )
}
