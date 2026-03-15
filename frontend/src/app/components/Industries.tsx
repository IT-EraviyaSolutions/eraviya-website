import { motion, useInView } from "motion/react"
import { Shield, Sun, Activity, Plus, Target, TrendingUp } from "lucide-react"
import { useState, useEffect, useRef } from "react"
import { Link } from "react-router-dom"
import { useBreakpoint } from "../hooks/useBreakpoint"

const industries = [
  {
    icon: TrendingUp,
    name: "Sales & Marketing",
    tag: "REVENUE ACCELERATION",
    description: "Lead scoring, campaign automation, and AI-powered customer engagement platforms.",
    accentColor: "#EC4899",
    projectSlug: "sales-automation",
  },
  {
    icon: Shield,
    name: "Insurance",
    tag: "RISK INTELLIGENCE",
    description: "Automated underwriting, claims triage, and AI-driven policy management systems.",
    accentColor: "#0099D9",
    projectSlug: "claims-platform",
  },
  {
    icon: Sun,
    name: "Solar Energy",
    tag: "ENERGY OPTIMIZATION",
    description: "Lead qualification agents, proposal automation, and smart monitoring platforms.",
    accentColor: "#F59E0B",
    projectSlug: "solar-saas",
  },
  {
    icon: Activity,
    name: "Healthcare",
    tag: "CLINICAL AUTOMATION",
    description:
      "Patient intake automation, scheduling agents, and AI-assisted clinical documentation.",
    accentColor: "#10B981",
    projectSlug: "voice-agent",
  },
  {
    icon: Plus,
    name: "Medical Services",
    tag: "PATIENT OPERATIONS",
    description:
      "Billing automation, referral management, and intelligent patient communication systems.",
    accentColor: "#8B5CF6",
    projectSlug: "billing-engine",
  },
  {
    icon: Target,
    name: "Tactical Defense",
    tag: "MISSION SYSTEMS",
    description:
      "Secure AI systems for operational intelligence, logistics automation, and decision support.",
    accentColor: "#EF4444",
    projectSlug: "logistics-system",
  },
]

const stats = [
  { value: 6, suffix: "+", label: "Industries Served" },
  { value: 20, suffix: "+", label: "AI Systems Deployed" },
  { value: 99.9, suffix: "%", label: "Uptime SLA" },
  { value: 3, suffix: "×", label: "Avg. Efficiency Gain" },
]

function CountUpStat({ target, suffix, label }: { target: number; suffix: string; label: string }) {
  const [count, setCount] = useState(0)
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })

  useEffect(() => {
    if (!isInView) return

    const duration = 1800
    const steps = 60
    const increment = target / steps
    let current = 0
    let step = 0

    const timer = setInterval(() => {
      step++
      current += increment
      if (step >= steps) {
        setCount(target)
        clearInterval(timer)
      } else {
        setCount(current)
      }
    }, duration / steps)

    return () => clearInterval(timer)
  }, [isInView, target])

  return (
    <div ref={ref} className="px-6 py-9 text-center">
      {/* Inline styles required: gradient text with vendor prefixes */}
      <div
        className="font-heading mb-2 text-[48px] font-extrabold"
        style={{
          background: "linear-gradient(90deg, #0099D9, #1B2A6B)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          backgroundClip: "text",
        }}
      >
        {count.toFixed(target % 1 !== 0 ? 1 : 0)}
        {suffix}
      </div>
      <p className="font-sans text-[13px] font-normal text-[#6B7A99]">{label}</p>
    </div>
  )
}

function IndustryCard({ industry, index }: { industry: (typeof industries)[0]; index: number }) {
  const [isHovered, setIsHovered] = useState(false)
  const Icon = industry.icon

  // Parse hex color for opacity adjustments
  const hexToRgba = (hex: string, alpha: number) => {
    const r = parseInt(hex.slice(1, 3), 16)
    const g = parseInt(hex.slice(3, 5), 16)
    const b = parseInt(hex.slice(5, 7), 16)
    return `rgba(${r}, ${g}, ${b}, ${alpha})`
  }

  return (
    <Link
      to={`/portfolio#project-${industry.projectSlug}`}
      className="block no-underline"
      style={{ textDecoration: "none" }}
    >
      <motion.div
        className="relative flex h-full cursor-pointer flex-col items-center text-center"
        // Inline styles required: dynamic border, shadow based on isHovered and accent color
        style={{
          background: "#FFFFFF",
          border: isHovered
            ? `1px solid ${hexToRgba(industry.accentColor, 0.5)}`
            : "1px solid #E2E8F5",
          borderRadius: "20px",
          overflow: "hidden",
          boxShadow: isHovered
            ? `0 28px 64px ${hexToRgba(industry.accentColor, 0.18)}, 0 8px 20px rgba(27, 42, 107, 0.08)`
            : "0 2px 12px rgba(27, 42, 107, 0.05)",
          transition: "all 320ms cubic-bezier(0.25, 0.46, 0.45, 0.94)",
        }}
        initial={{ opacity: 0, y: 48, scale: 0.96 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.55, delay: index * 0.08, ease: "easeOut" }}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        whileHover={{ y: -12 }}
      >
        {/* Radial Glow Background (on hover) */}
        {isHovered && (
          <motion.div
            className="pointer-events-none absolute inset-0"
            // Inline style required: dynamic radial gradient based on accent color
            style={{
              background: `radial-gradient(circle at top center, ${hexToRgba(industry.accentColor, 0.06)}, transparent)`,
            }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
          />
        )}

        {/* Top Colored Accent Bar */}
        <motion.div
          className="absolute top-0 right-0 left-0"
          // Inline styles required: dynamic height and background color based on accent
          style={{
            height: isHovered ? "8px" : "6px",
            background: industry.accentColor,
            transition: "height 320ms",
          }}
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: index * 0.08 + 0.15 }}
        >
          {/* Shimmer effect on hover */}
          {isHovered && (
            <motion.div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.6), transparent)",
              }}
              initial={{ x: "-100%" }}
              animate={{ x: "100%" }}
              transition={{ duration: 0.5 }}
            />
          )}
        </motion.div>

        {/* Card Content */}
        <div className="relative z-10 flex flex-1 flex-col px-7 pt-8 pb-4">
          {/* Large Icon Container */}
          {/* Inline styles required: dynamic background, border based on accent color and hover state */}
          <motion.div
            className="mx-auto mb-5 flex flex-shrink-0 items-center justify-center"
            style={{
              width: "72px",
              height: "72px",
              borderRadius: "50%",
              background: isHovered
                ? hexToRgba(industry.accentColor, 0.18)
                : hexToRgba(industry.accentColor, 0.1),
              border: `1.5px solid ${hexToRgba(industry.accentColor, 0.3)}`,
              transition: "all 300ms",
            }}
            animate={{
              scale: isHovered ? 1.12 : 1,
            }}
            transition={{ duration: 0.3 }}
          >
            {/* Inline styles required: dynamic icon size and color */}
            <Icon
              style={{
                width: "36px",
                height: "36px",
                color: industry.accentColor,
                strokeWidth: 2,
              }}
            />
          </motion.div>

          {/* Industry Name */}
          <h3 className="font-heading text-secondary mb-1.5 text-[17px] font-bold">
            {industry.name}
          </h3>

          {/* Industry Tag */}
          {/* Inline style required: dynamic color based on accent */}
          <p
            className="mb-4 font-[Space_Grotesk,sans-serif] text-[10px] font-semibold tracking-[2px]"
            style={{ color: industry.accentColor }}
          >
            {industry.tag}
          </p>

          {/* Decorative Divider Line */}
          {/* Inline style required: dynamic background based on accent */}
          <div
            className="mx-auto h-0.5 w-8"
            style={{ background: hexToRgba(industry.accentColor, 0.4) }}
          />

          {/* Description - Always Visible */}
          <p className="mb-3 font-sans text-[13px] leading-[1.65] font-normal text-[#6B7A99]">
            {industry.description}
          </p>

          {/* Explore Link */}
          {/* Inline styles required: dynamic border color and text color */}
          <div
            className="mt-auto flex w-full items-center justify-center border-t pt-4"
            style={{ borderTopColor: hexToRgba(industry.accentColor, 0.2) }}
          >
            <div
              className="inline-flex items-center gap-2.5 font-sans text-[12px] font-semibold transition-opacity duration-300"
              style={{
                color: industry.accentColor,
                opacity: isHovered ? 1 : 0.6,
              }}
            >
              <span>Explore</span>
              <svg
                className="explore-arrow-icon block"
                width="13"
                height="13"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                // Inline style required: dynamic transform based on hover state
                style={{
                  transition: "transform 280ms cubic-bezier(0.34, 1.56, 0.64, 1)",
                  transform: isHovered ? "translateX(5px)" : "translateX(0)",
                }}
              >
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </div>
          </div>
        </div>
      </motion.div>
    </Link>
  )
}

export function Industries() {
  const breakpoint = useBreakpoint()

  // Responsive grid columns - 3 columns across tablet/desktop, 2 on mobile
  const gridCols = breakpoint === "mobile" ? "repeat(1, 1fr)" : "repeat(3, 1fr)"
  const gap = breakpoint === "mobile" ? "16px" : "20px"
  const sectionPaddingY =
    breakpoint === "mobile" ? "60px" : breakpoint === "tablet" ? "80px" : "110px"
  const sectionPaddingX = breakpoint === "mobile" ? "20px" : breakpoint === "tablet" ? "5%" : "7%"

  return (
    <section
      id="industries"
      className="relative overflow-hidden"
      // Inline styles required: complex background with dot pattern and responsive padding
      style={{
        zIndex: 1,
        position: "relative",
        background: "rgba(245, 248, 255, 0.60)",
        backgroundImage: "radial-gradient(circle, rgba(0, 153, 217, 0.04) 1px, transparent 1px)",
        backgroundSize: "24px 24px",
        paddingTop: sectionPaddingY,
        paddingBottom: sectionPaddingY,
        paddingLeft: sectionPaddingX,
        paddingRight: sectionPaddingX,
      }}
    >
      <div className="relative z-10 mx-auto max-w-[1280px]">
        {/* Section Header */}
        <motion.div
          className="mb-16 text-center"
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65 }}
        >
          {/* Label with Decorative Lines */}
          <div className="mb-6 flex items-center justify-center gap-4">
            <div className="bg-primary/[0.4] h-px w-10" />
            <p className="text-primary font-[Space_Grotesk,sans-serif] text-[12px] font-semibold tracking-[4px] uppercase">
              WHERE WE OPERATE
            </p>
            <div className="bg-primary/[0.4] h-px w-10" />
          </div>

          {/* Heading */}
          {/* Inline style required: gradient text with vendor prefixes */}
          <h2
            className="font-heading mb-4 text-[52px] leading-[1.1] font-extrabold"
            style={{
              background: "linear-gradient(90deg, #0099D9, #1B2A6B)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            Built for Complex Industries
          </h2>

          {/* Subtext */}
          <p className="mx-auto max-w-[540px] font-sans text-[18px] font-normal text-[#6B7A99]">
            We don't build generic solutions. Every system is engineered around the specific
            demands, regulations, and workflows of your industry.
          </p>
        </motion.div>

        {/* Stats Bar */}
        {/* Inline styles required: backdrop-filter and responsive grid */}
        <motion.div
          className="grid rounded-[20px] border border-[#E2E8F5]"
          style={{
            maxWidth: "1000px",
            margin: "0 auto 64px auto",
            background: "rgba(255, 255, 255, 0.90)",
            backdropFilter: "blur(20px)",
            WebkitBackdropFilter: "blur(20px)",
            gridTemplateColumns: breakpoint === "mobile" ? "repeat(2, 1fr)" : "repeat(4, 1fr)",
            boxShadow: "0 4px 24px rgba(27, 42, 107, 0.06)",
          }}
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        >
          {stats.map((stat, idx) => (
            <div key={stat.label} className="relative">
              <CountUpStat target={stat.value} suffix={stat.suffix} label={stat.label} />
              {((breakpoint === "mobile" && idx % 2 === 0 && idx < stats.length - 1) ||
                (breakpoint !== "mobile" && idx < stats.length - 1)) && (
                <div className="absolute top-6 right-0 bottom-6 w-px bg-[#E2E8F5]" />
              )}
            </div>
          ))}
        </motion.div>

        {/* Industry Cards - Responsive Grid */}
        {/* Inline styles required: responsive grid with dynamic columns */}
        <div
          className="grid"
          style={{
            gridTemplateColumns: gridCols,
            gap: gap,
            maxWidth: "1200px",
            margin: "0 auto",
            alignItems: "stretch",
          }}
        >
          {industries.map((industry, idx) => (
            <IndustryCard key={industry.name} industry={industry} index={idx} />
          ))}
        </div>
      </div>
    </section>
  )
}
