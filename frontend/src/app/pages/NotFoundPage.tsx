import { ArrowRight, Home, Search } from "lucide-react"
import { Link } from "react-router-dom"
import { motion } from "motion/react"
import { useBreakpoint } from "../hooks/useBreakpoint"

export function NotFoundPage() {
  const bp = useBreakpoint()

  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-[#0a0e1a]">
      {/* Animated gradient background */}
      <div className="absolute inset-0 opacity-40">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(0,153,217,0.3),rgba(0,0,0,0))]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_60%_at_80%_50%,rgba(0,196,255,0.15),rgba(0,0,0,0))]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_50%_50%_at_20%_80%,rgba(27,42,107,0.3),rgba(0,0,0,0))]" />
      </div>

      {/* Grid pattern overlay */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage:
            "linear-gradient(rgba(0, 153, 217, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(0, 153, 217, 0.1) 1px, transparent 1px)",
          backgroundSize: "50px 50px",
        }}
      />

      {/* Animated floating particles */}
      <motion.div
        className="absolute top-1/4 left-1/4 h-2 w-2 rounded-full bg-[#00C4FF]"
        animate={{
          y: [0, -20, 0],
          opacity: [0.3, 1, 0.3],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      <motion.div
        className="absolute top-1/3 right-1/4 h-3 w-3 rounded-full bg-[#0099D9]"
        animate={{
          y: [0, 20, 0],
          opacity: [0.3, 1, 0.3],
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 0.5,
        }}
      />
      <motion.div
        className="absolute bottom-1/4 left-1/3 h-2 w-2 rounded-full bg-[#00C4FF]"
        animate={{
          y: [0, -15, 0],
          opacity: [0.3, 1, 0.3],
        }}
        transition={{
          duration: 3.5,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 1,
        }}
      />
      <motion.div
        className="absolute bottom-1/3 right-1/3 h-1.5 w-1.5 rounded-full bg-[#0099D9]"
        animate={{
          y: [0, 15, 0],
          opacity: [0.3, 1, 0.3],
        }}
        transition={{
          duration: 4.5,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 1.5,
        }}
      />

      {/* Main content */}
      <div className="relative z-10 flex flex-col items-center px-4 text-center">
        {/* 404 Number with animation */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="relative"
        >
          <motion.h1
            className="font-heading text-[clamp(120px,25vw,280px)] font-bold leading-none text-white"
            animate={{
              textShadow: [
                "0 0 20px rgba(0, 153, 217, 0.5)",
                "0 0 40px rgba(0, 153, 217, 0.8)",
                "0 0 20px rgba(0, 153, 217, 0.5)",
              ],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            404
          </motion.h1>

          {/* Glitch effect overlay */}
          <motion.span
            className="absolute inset-0 font-heading text-[clamp(120px,25vw,280px)] font-bold leading-none text-[#00C4FF] opacity-0"
            animate={{
              opacity: [0, 0.3, 0],
              x: [0, -2, 2, 0],
            }}
            transition={{
              duration: 0.1,
              repeat: Infinity,
              repeatDelay: 3,
            }}
          >
            404
          </motion.span>
        </motion.div>

        {/* Error message */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-6 max-w-[500px]"
        >
          <h2 className="font-heading text-2xl font-semibold text-white sm:text-3xl md:text-4xl">
            Lost in the Neural Network?
          </h2>
          <p className="mt-4 font-sans text-base text-gray-400 sm:text-lg">
            Our AI agents searched everywhere, but this page doesn't exist. It might have been
            moved, deleted, or never existed at all.
          </p>
        </motion.div>

        {/* Action buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-10 flex flex-col gap-4 sm:flex-row"
        >
          {/* Home button */}
          <Link
            to="/"
            className="group relative inline-flex items-center gap-2 rounded-xl bg-[#0099D9] px-8 py-4 font-semibold text-white transition-all hover:bg-[#007BB5] active:scale-95"
          >
            <Home className="h-5 w-5" />
            <span>Back Home</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>

          {/* Services button */}
          <Link
            to="/services"
            className="group inline-flex items-center gap-2 rounded-xl border-2 border-[#0099D9] px-8 py-4 font-semibold text-white transition-all hover:bg-[#0099D9]/10 active:scale-95"
          >
            <Search className="h-5 w-5" />
            <span>Explore Services</span>
          </Link>
        </motion.div>

        {/* Helpful links */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-12"
        >
          <p className="font-sans text-sm text-gray-500">Or try these links:</p>
          <div className="mt-3 flex flex-wrap justify-center gap-6">
            <Link
              to="/portfolio"
              className="font-sans text-sm text-gray-400 underline decoration-gray-600 underline-offset-4 transition-colors hover:text-[#00C4FF] hover:decoration-[#00C4FF]"
            >
              Portfolio
            </Link>
            <Link
              to="/blog"
              className="font-sans text-sm text-gray-400 underline decoration-gray-600 underline-offset-4 transition-colors hover:text-[#00C4FF] hover:decoration-[#00C4FF]"
            >
              Blog
            </Link>
            <Link
              to="/contact"
              className="font-sans text-sm text-gray-400 underline decoration-gray-600 underline-offset-4 transition-colors hover:text-[#00C4FF] hover:decoration-[#00C4FF]"
            >
              Contact
            </Link>
          </div>
        </motion.div>
      </div>

      {/* Bottom wave decoration */}
      <div className="absolute bottom-0 left-0 right-0 h-32 overflow-hidden">
        <svg
          className="h-full w-full"
          viewBox="0 0 1440 120"
          preserveAspectRatio="none"
          fill="none"
        >
          <path
            d="M0,64L48,69.3C96,75,192,85,288,80C384,75,480,53,576,48C672,43,768,53,864,58.7C960,64,1056,64,1152,58.7C1248,53,1344,43,1392,37.3L1440,32L1440,120L1392,120C1344,120,1248,120,1152,120C1056,120,960,120,864,120C768,120,672,120,576,120C480,120,384,120,288,120C192,120,96,120,48,120L0,120Z"
            fill="url(#wave-gradient)"
          />
          <defs>
            <linearGradient id="wave-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#1B2A6B" stopOpacity="0.3" />
              <stop offset="50%" stopColor="#0099D9" stopOpacity="0.3" />
              <stop offset="100%" stopColor="#1B2A6B" stopOpacity="0.3" />
            </linearGradient>
          </defs>
        </svg>
      </div>
    </div>
  )
}
