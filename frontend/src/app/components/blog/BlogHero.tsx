import { Link } from "react-router-dom"
import { Search } from "lucide-react"
import { motion } from "motion/react"

interface BlogHeroProps {
  searchQuery: string
  onSearchChange: (query: string) => void
}

export function BlogHero({ searchQuery, onSearchChange }: BlogHeroProps) {
  return (
    <section
      className="relative flex min-h-screen items-center justify-center overflow-hidden"
      // Gradient background kept inline - multi-stop gradient
      style={{ background: "linear-gradient(135deg, #0a1628 0%, #0d2150 50%, #1B2A6B 100%)" }}
    >
      {/* Subtle texture overlay */}
      {/* Radial gradient kept inline - custom radial gradient */}
      <div
        className="pointer-events-none absolute top-[-100px] left-1/2 h-[400px] w-[600px] -translate-x-1/2"
        style={{ background: "radial-gradient(ellipse, rgba(0,153,217,0.08) 0%, transparent 70%)" }}
      />

      {/* Content */}
      <div className="relative z-10 w-full max-w-[800px] px-6 pt-[88px] text-center md:pt-[100px] lg:pt-[72px]">
        {/* Label */}
        <motion.div
          className="mb-5 flex items-center justify-center gap-4"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <div className="h-px w-10 bg-[#00C4FF] opacity-[0.4]" />
          <p className="font-[Space_Grotesk,sans-serif] text-[12px] font-semibold tracking-[4px] text-[#00C4FF] uppercase">
            INSIGHTS & THINKING
          </p>
          <div className="h-px w-10 bg-[#00C4FF] opacity-[0.4]" />
        </motion.div>

        {/* Heading (single line with full gradient) */}
        <motion.h1
          className="font-heading mb-5 text-[clamp(44px,5vw,66px)] leading-[1.1] font-extrabold text-white"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          The Eraviya Blog
        </motion.h1>

        {/* Subtext */}
        <motion.p
          className="mx-auto mb-8 max-w-[580px] font-sans text-[18px] leading-[1.7] font-normal text-white/[0.72]"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.7 }}
        >
          AI strategy, engineering deep-dives, and lessons from building real systems for complex
          industries.
        </motion.p>

        {/* Search Bar */}
        <motion.div
          className="mx-auto mb-7 flex h-13 w-full max-w-[480px] items-center gap-3 rounded-[50px] border border-white/[0.20] bg-white/[0.10] px-5 py-0 backdrop-blur-[10px] transition-all duration-[250ms] ease-out focus-within:border-white/[0.40] focus-within:shadow-[0_0_0_3px_rgba(0,153,217,0.20)]"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.9 }}
        >
          <input
            type="text"
            placeholder="Search articles..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="flex-1 border-0 bg-transparent font-sans text-[15px] text-white outline-0 placeholder:text-white/50"
          />
          <button className="flex h-9 w-9 flex-shrink-0 cursor-pointer items-center justify-center rounded-full border-0 bg-gradient-to-br from-[#0099D9] to-[#1B2A6B] transition-shadow duration-[250ms] ease-out hover:shadow-[0_4px_16px_rgba(0,153,217,0.40)]">
            <Search className="h-4 w-4 text-white" />
          </button>
        </motion.div>
      </div>
    </section>
  )
}
