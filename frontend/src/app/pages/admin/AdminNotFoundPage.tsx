import { Home } from "lucide-react"
import { Link, useNavigate } from "react-router-dom"
import { motion } from "motion/react"

/**
 * 404 page for admin routes.
 * Displays within the admin sidebar layout.
 */
export function AdminNotFoundPage() {
  const navigate = useNavigate()

  return (
    <div className="flex min-h-[400px] items-center justify-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center"
      >
        <h1 className="font-heading text-6xl font-bold text-gray-900">404</h1>
        <h2 className="mt-4 font-heading text-xl font-semibold text-gray-700">
          Admin Page Not Found
        </h2>
        <p className="mt-2 font-sans text-gray-500">
          The admin page you're looking for doesn't exist.
        </p>
        <div className="mt-6 flex gap-3">
          <button
            onClick={() => navigate("/admin")}
            className="inline-flex items-center gap-2 rounded-lg bg-[#0099D9] px-4 py-2 font-semibold text-white transition-colors hover:bg-[#007BB5]"
          >
            <Home className="h-4 w-4" />
            Dashboard
          </button>
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-lg border border-gray-300 px-4 py-2 font-semibold text-gray-700 transition-colors hover:bg-gray-50"
          >
            Back to Site
          </Link>
        </div>
      </motion.div>
    </div>
  )
}
