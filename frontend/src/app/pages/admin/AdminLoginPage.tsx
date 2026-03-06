import { Eye, EyeOff, Lock, Mail } from "lucide-react"
import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { authApi, authStorage } from "../../lib/auth"
import eraviyaLogoColored from "@/assets/eraviya-logo-colored.webp"

const isDev = import.meta.env.MODE === "development"

export function AdminLoginPage() {
  const navigate = useNavigate()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState("")
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setIsLoading(true)

    try {
      await authApi.login({ email, password })
      navigate("/admin")
    } catch (err) {
      setError(err instanceof Error ? err.message : "Login failed. Please try again.")
    } finally {
      setIsLoading(false)
    }
  }

  const handleDevModeLogin = () => {
    authStorage.enableDevMode()
    navigate("/admin")
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-[#0099D9]/10 to-[#1B2A6B]/10 px-4">
      <div className="w-full max-w-md">


        {/* Header */}
        <div className="mb-8 text-center">
          {/* Logo */}
          <div className=" flex justify-center">
            <img
              src={eraviyaLogoColored}
              alt="Eraviya Solutions"
              className="h-[30px] w-auto object-contain transition-opacity duration-300 ease-out"
            />
          </div>
          <p className="text-sm text-gray-600">
            Sign in to manage your portfolio content
          </p>
        </div>

        {/* Form */}
        <div className="rounded-2xl border border-gray-200 bg-white p-8 shadow-sm">
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Email */}
            <div>
              <label className="mb-1.5 block text-sm font-medium text-gray-700">
                Email Address
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@eraviya.com"
                  className="w-full rounded-lg border border-gray-300 py-2.5 pl-10 pr-4 text-gray-900 placeholder:text-gray-400 focus:border-[#0099D9] focus:outline-none focus:ring-1 focus:ring-[#0099D9]"
                  required
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="mb-1.5 block text-sm font-medium text-gray-700">
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full rounded-lg border border-gray-300 py-2.5 pl-10 pr-12 text-gray-900 placeholder:text-gray-400 focus:border-[#0099D9] focus:outline-none focus:ring-1 focus:ring-[#0099D9]"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 focus:outline-none"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? (
                    <EyeOff className="h-5 w-5" />
                  ) : (
                    <Eye className="h-5 w-5" />
                  )}
                </button>
              </div>
            </div>

            {/* Error */}
            {error && (
              <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
                {error}
              </div>
            )}

            {/* Submit */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full rounded-lg border-none bg-gradient-to-br from-[#0099D9] to-[#1B2A6B] px-4 py-3 font-semibold text-white transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-70"
            >
              {isLoading ? "Signing in..." : "Sign In"}
            </button>

            {/* Dev Mode Button */}
            {isDev && (
              <button
                type="button"
                onClick={handleDevModeLogin}
                className="mt-3 w-full rounded-lg border border-dashed border-gray-300 px-4 py-2.5 text-sm font-medium text-gray-500 transition-colors hover:border-gray-400 hover:text-gray-700"
              >
                🔧 Dev Mode: Enter without login
              </button>
            )}
          </form>
        </div>

        {/* Footer */}
        <p className="mt-6 text-center text-xs text-gray-500">
          Eraviya Solutions — Admin Panel
        </p>
      </div>
    </div>
  )
}
