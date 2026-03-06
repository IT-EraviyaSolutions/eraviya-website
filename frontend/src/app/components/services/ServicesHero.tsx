import { Link } from "react-router-dom"
import { motion } from "motion/react"

export function ServicesHero() {
  return (
    <section
      className="relative flex min-h-screen items-center justify-center overflow-hidden"
      data-canvas="hidden"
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
            OUR SERVICES
          </p>
          <div className="h-px w-10 bg-[#00C4FF] opacity-[0.4]" />
        </motion.div>

        {/* Heading */}
        <motion.h1
          className="font-heading mb-5 text-[clamp(40px,5vw,62px)] leading-[1.1] font-extrabold"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          <span className="text-white">AI Solutions Built for</span>
          <br />
          {/* Gradient text kept inline - custom text gradient */}
          <span
            style={{
              background: "linear-gradient(90deg, #0099D9, #00C4FF)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            the Real World
          </span>
        </motion.h1>

        {/* Subtext */}
        <motion.p
          className="mx-auto mb-8 max-w-[580px] font-sans text-[18px] leading-[1.7] font-normal text-white/[0.72]"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.7 }}
        >
          We don't build demos. We build production systems that handle real load, real edge cases,
          and real business outcomes — across four core disciplines.
        </motion.p>
      </div>
    </section>
  )
}
