import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom"
import { ErrorBoundary } from "./components/ErrorBoundary"
import { Footer } from "./components/Footer"
import { GlobalParticleCanvas } from "./components/GlobalParticleCanvas"
import { Navigation } from "./components/Navigation"
import { ScrollToTop } from "./components/ScrollToTop"

// Pages
import { BlogDetailPage } from "./pages/BlogDetailPage"
import { BlogPage } from "./pages/BlogPage"
import { ContactPage } from "./pages/ContactPage"
import { HomePage } from "./pages/HomePage"
import { PortfolioDetailPage } from "./pages/PortfolioDetailPage"
import { PortfolioPage } from "./pages/PortfolioPage"
import { ServicesPage } from "./pages/ServicesPage"

// Admin Pages
import { AdminLayout } from "./components/admin/AdminLayout"
import { ProtectedRoute } from "./components/admin/ProtectedRoute"
import { AdminLoginPage } from "./pages/admin/AdminLoginPage"
import { AdminDashboardPage } from "./pages/admin/AdminDashboardPage"
import { AdminBlogListPage } from "./pages/admin/AdminBlogListPage"
import { AdminBlogEditPage } from "./pages/admin/AdminBlogEditPage"
import { AdminPortfolioListPage } from "./pages/admin/AdminPortfolioListPage"
import { AdminPortfolioEditPage } from "./pages/admin/AdminPortfolioEditPage"
import { AdminContactSubmissionsPage } from "./pages/admin/AdminContactSubmissionsPage"

function AppContent() {
  const location = useLocation()
  const isAdminPath = location.pathname.startsWith("/admin")

  return (
    <>
      {/* Particle canvas only on public pages */}
      {!isAdminPath && <GlobalParticleCanvas />}

      <ScrollToTop />
      {/* Content wrapper - positioned above canvas with relative z-index */}
      <div className="relative min-h-screen">
        {/* Navigation is always visible on public pages */}
        {!isAdminPath && <Navigation />}

        {/* Page content changes based on route */}
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<HomePage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/portfolio" element={<PortfolioPage />} />
          <Route path="/portfolio/:slug" element={<PortfolioDetailPage />} />
          <Route path="/blog" element={<BlogPage />} />
          <Route path="/blog/:slug" element={<BlogDetailPage />} />
          <Route path="/contact" element={<ContactPage />} />

          {/* Admin Routes */}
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
          </Route>
        </Routes>

        {/* Footer is always visible on public pages */}
        {!isAdminPath && <Footer />}
      </div>
    </>
  )
}

export default function App() {
  return (
    <ErrorBoundary>
      <BrowserRouter basename="/eraviya-website">
        <AppContent />
      </BrowserRouter>
    </ErrorBoundary>
  )
}
