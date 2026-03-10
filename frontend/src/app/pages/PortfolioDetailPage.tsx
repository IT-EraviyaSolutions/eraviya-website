import { useParams, Link, useNavigate } from "react-router-dom"
import { CTABanner } from "../components/CTABanner"
import { Download, Brain, GitBranch, ShieldAlert, Webhook, Cpu, Cloud } from "lucide-react"
import { useState, useEffect, useRef } from "react"
import { useBreakpoint } from "../hooks/useBreakpoint"
import { SiPython, SiTensorflow, SiAmazon, SiPostgresql, SiReact, SiOpenai } from "react-icons/si"
import { motion } from "motion/react"
import type { LucideIcon } from "lucide-react"

// TODO: Replace with API types from backend
// Type definitions for portfolio project data
interface ProjectMetric {
  number: string
  label: string
}

interface ProjectFeature {
  icon: LucideIcon
  title: string
  desc: string
}

interface ProjectResult {
  number: string
  label: string
}

interface TimelineStep {
  phase: string
  duration: string
}

interface Project {
  title: string
  industry: string
  tech: string
  gradient: string
  metrics: ProjectMetric[]
  challenge: string
  solution: string
  features: ProjectFeature[]
  results: ProjectResult[]
  techStack: string[]
  timeline: TimelineStep[]
}

// Tech Icons Map
const TECH_ICONS: Record<string, { icon: React.ReactNode; color: string }> = {
  Python: { icon: <SiPython />, color: "#3776AB" },
  TensorFlow: { icon: <SiTensorflow />, color: "#FF6F00" },
  AWS: { icon: <SiAmazon />, color: "#FF9900" },
  "AWS Lambda": { icon: <SiAmazon />, color: "#FF9900" },
  PostgreSQL: { icon: <SiPostgresql />, color: "#4169E1" },
  React: { icon: <SiReact />, color: "#61DAFB" },
  OpenAI: { icon: <SiOpenai />, color: "#10A37F" },
  "REST APIs": { icon: <Webhook size={14} />, color: "#0099D9" },
}

// Tech Badge Component
interface TechBadgeProps {
  name: string
}

function TechBadge({ name }: TechBadgeProps) {
  const tech = TECH_ICONS[name]

  return (
    <div
      className="bg-background border-border inline-flex cursor-default items-center gap-[7px] rounded-[50px] border px-[14px] py-[7px] shadow-[0_1px_4px_rgba(27,42,107,0.06)] transition-all duration-[220ms] ease-in-out hover:-translate-y-[-2px]"
      // Dynamic hover effect with tech-specific color - kept inline for tech-specific brand color
      style={tech?.color ? ({ "--tech-color": tech.color } as React.CSSProperties) : undefined}
      onMouseEnter={(e) => {
        const el = e.currentTarget
        const color = (el.style.getPropertyValue("--tech-color") as string) || "#0099D9"
        el.style.borderColor = color
        el.style.boxShadow = `0 4px 16px ${color}26`
      }}
      onMouseLeave={(e) => {
        const el = e.currentTarget
        el.style.borderColor = ""
        el.style.boxShadow = ""
      }}
    >
      {/* Icon */}
      {tech && (
        <span
          className="flex flex-shrink-0 items-center leading-none"
          style={{ color: tech.color, fontSize: "15px" }}
        >
          {tech.icon}
        </span>
      )}

      {/* Name */}
      <span className="text-secondary font-sans text-[13px] font-medium whitespace-nowrap">
        {name}
      </span>
    </div>
  )
}

export function PortfolioDetailPage() {
  const { slug } = useParams()
  const navigate = useNavigate()
  const [cardsVisible, setCardsVisible] = useState(false)
  const cardsRef = useRef<HTMLDivElement>(null)
  const bp = useBreakpoint()

  // Intersection Observer for card entry animation
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !cardsVisible) {
            setCardsVisible(true)
          }
        })
      },
      { threshold: 0.15 }
    )

    if (cardsRef.current) {
      observer.observe(cardsRef.current)
    }

    return () => {
      if (cardsRef.current) {
        observer.unobserve(cardsRef.current)
      }
    }
  }, [cardsVisible])

  // Project data map
  // TODO: Replace with actual API call to fetch project by slug
  const projectData: Record<string, Project> = {
    "claims-platform": {
      title: "Automated Claims Intelligence Platform",
      industry: "Insurance",
      tech: "AI Automation",
      gradient: "linear-gradient(135deg, #0d1f5c, #0099D9)",
      metrics: [
        { number: "73%", label: "Faster Processing" },
        { number: "12k+", label: "Claims/Month" },
        { number: "99.9%", label: "Uptime" },
      ],
      challenge:
        "A major regional insurance provider was manually processing 12,000+ claims per month across a team of 40 adjusters. The process was slow, error-prone, and impossible to scale. Duplicate claims, missed deadlines, and inconsistent routing were costing the business over $800K annually in operational overhead.",
      solution:
        "We designed and deployed an end-to-end AI claims intelligence platform that automatically ingests incoming claims via email, portal, and API, extracts structured data using NLP, validates against policy rules, and routes to the appropriate adjuster — all within seconds of submission.",
      features: [
        { icon: Download, title: "Automated Ingestion", desc: "Multi-channel claim intake" },
        { icon: Brain, title: "AI Data Extraction", desc: "NLP-powered data parsing" },
        { icon: GitBranch, title: "Smart Routing", desc: "Intelligent adjuster assignment" },
        { icon: ShieldAlert, title: "Anomaly Detection", desc: "Fraud pattern recognition" },
      ],
      results: [
        { number: "73%", label: "Faster Processing" },
        { number: "$650K", label: "Annual Savings" },
        { number: "12k+", label: "Monthly Capacity" },
      ],
      techStack: [
        "Python",
        "TensorFlow",
        "AWS Lambda",
        "PostgreSQL",
        "React",
        "REST APIs",
        "OpenAI",
      ],
      timeline: [
        { phase: "Discovery", duration: "Week 1–2" },
        { phase: "Design", duration: "Week 3–4" },
        { phase: "Build", duration: "Week 5–12" },
        { phase: "Deploy", duration: "Week 13–14" },
      ],
    },
  }

  const project = projectData[slug || ""] || projectData["claims-platform"]

  return (
    <>
      {/* Hero Section */}
      <section
        className="relative h-screen w-full overflow-hidden"
        // Gradient background kept inline - unique per project
        style={{ background: project.gradient }}
      >
        {/* Content wrapper */}
        <div className="flex h-full flex-col justify-center px-3 pt-[104px] pb-12 sm:px-4 sm:pt-[116px] sm:pb-16 lg:px-[7%] lg:pt-[96px] lg:pb-24">
          <div className="w-full max-w-[600px]">
            {/* BACK BUTTON — first element inside content wrapper */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <Link
                to="/portfolio"
                className="mb-4 inline-flex w-fit cursor-pointer items-center gap-1.5 rounded-[10px] border border-white/[0.28] bg-white/[0.12] px-3 py-[8px] font-sans text-[13px] font-semibold text-white no-underline backdrop-blur-[8px] transition-all duration-[250ms] ease-out hover:-translate-x-[-4px] sm:mb-6 sm:gap-2 sm:px-5 sm:py-[10px] sm:text-[14px]"
                // Dynamic hover effects - kept inline for complex state changes
                onMouseEnter={(e) => {
                  const el = e.currentTarget
                  el.style.background = "rgba(255,255,255,0.22)"
                  el.style.borderColor = "rgba(255,255,255,0.50)"
                  el.style.boxShadow = "0 4px 20px rgba(0,0,0,0.20)"
                }}
                onMouseLeave={(e) => {
                  const el = e.currentTarget
                  el.style.background = ""
                  el.style.borderColor = ""
                  el.style.boxShadow = ""
                }}
              >
                {/* Arrow icon */}
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="sm:h-[16px] sm:w-[16px]"
                >
                  <path d="M19 12H5M12 19l-7-7 7-7" />
                </svg>
                <span className="hidden sm:inline">Back to Portfolio</span>
                <span className="sm:hidden">Back</span>
              </Link>
            </motion.div>

            {/* CASE STUDY label */}
            <motion.p
              className="mb-2 font-[Space_Grotesk,sans-serif] text-[11px] font-semibold tracking-[2px] text-[#00C4FF] uppercase sm:mb-3 sm:text-[12px] sm:tracking-[4px]"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              CASE STUDY
            </motion.p>

            {/* Title */}
            <motion.h1
              className="font-heading mb-3 text-[clamp(24px,8vw,44px)] leading-[1.15] font-extrabold text-white sm:mb-4 sm:text-[clamp(28px,5vw,52px)] sm:leading-[1.1]"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              {project.title}
            </motion.h1>

            {/* Tags */}
            <motion.div
              className="mb-4 flex flex-wrap gap-1.5 sm:mb-6 sm:gap-2"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5 }}
            >
              <span className="text-secondary rounded-[50px] bg-white px-2 py-0.5 font-[Space_Grotesk,sans-serif] text-[9px] font-semibold tracking-[1.5px] uppercase sm:px-[14px] sm:py-1 sm:text-[10px]">
                {project.industry}
              </span>
              <span className="text-secondary rounded-[50px] bg-white px-2 py-0.5 font-[Space_Grotesk,sans-serif] text-[9px] font-semibold tracking-[1.5px] uppercase sm:px-[14px] sm:py-1 sm:text-[10px]">
                {project.tech}
              </span>
            </motion.div>

            {/* Metrics */}
            <motion.div
              className="flex flex-col gap-2 sm:flex-row sm:gap-3"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.6 }}
            >
              {project.metrics.map((metric: ProjectMetric, idx: number) => (
                <div
                  key={idx}
                  className="rounded-[12px] border border-white/[0.20] bg-white/[0.12] px-3 py-2 sm:min-w-[100px] sm:flex-1 sm:px-4 sm:py-3"
                >
                  <p className="font-heading mb-0.5 text-[clamp(20px,6vw,28px)] font-extrabold text-white sm:mb-1 sm:text-[clamp(24px,4vw,32px)]">
                    {metric.number}
                  </p>
                  <p className="font-sans text-[11px] text-white/[0.70] sm:text-[12px]">
                    {metric.label}
                  </p>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Content Body */}
      <section className="z-[1] bg-white/60 px-[7%] py-20">
        <div className="mx-auto max-w-[900px]">
          {/* The Challenge */}
          <div className="mb-16">
            <p className="text-primary mb-3 font-[Space_Grotesk,sans-serif] text-[11px] font-semibold tracking-[3px] uppercase">
              THE CHALLENGE
            </p>
            <h2 className="font-heading text-secondary mb-4 text-[26px] font-bold">
              What the client needed to solve
            </h2>
            <p className="text-foreground font-sans text-[17px] leading-[1.85]">
              {project.challenge}
            </p>
          </div>

          {/* The Solution */}
          <div className="mb-16">
            <p className="text-primary mb-3 font-[Space_Grotesk,sans-serif] text-[11px] font-semibold tracking-[3px] uppercase">
              THE SOLUTION
            </p>
            <h2 className="font-heading text-secondary mb-4 text-[26px] font-bold">
              What we built
            </h2>
            <p className="text-foreground mb-8 font-sans text-[17px] leading-[1.85]">
              {project.solution}
            </p>

            {/* Feature Grid */}
            <div ref={cardsRef} className="mx-auto mt-8 grid max-w-[860px] grid-cols-2 gap-5">
              {[
                {
                  number: "01",
                  icon: Download,
                  accent: "#0099D9",
                  bg: "linear-gradient(135deg, #EBF5FF, #D0E8F8)",
                  title: "Automated Ingestion",
                  description:
                    "Multi-channel claim intake via email, portal API, and direct upload — processed and queued within milliseconds.",
                },
                {
                  number: "02",
                  icon: Brain,
                  accent: "#1B4A8A",
                  bg: "linear-gradient(135deg, #EDF0FD, #D8DEFA)",
                  title: "AI Data Extraction",
                  description:
                    "NLP-powered parsing pulls structured fields from unstructured documents with 97%+ accuracy across claim types.",
                },
                {
                  number: "03",
                  icon: GitBranch,
                  accent: "#1B6FA8",
                  bg: "linear-gradient(135deg, #E6F7FD, #C8EEFA)",
                  title: "Smart Routing",
                  description:
                    "Intelligent adjuster assignment based on claim type, workload, expertise, and SLA priority rules.",
                },
                {
                  number: "04",
                  icon: ShieldAlert,
                  accent: "#1B2A6B",
                  bg: "linear-gradient(135deg, #E8F0FE, #C5D5F8)",
                  title: "Anomaly Detection",
                  description:
                    "Real-time fraud pattern recognition flags suspicious submissions before they enter the adjuster queue.",
                },
              ].map((card, idx) => {
                const Icon = card.icon
                return (
                  <div
                    key={idx}
                    className="feature-card relative cursor-default overflow-hidden rounded-[20px] px-7 py-8 transition-all duration-300 ease-[cubic-bezier(0.25,0.46,0.45,0.94)]"
                    // Complex dynamic styles - kept inline for card-specific colors and animations
                    style={{
                      background: card.bg,
                      border: `1px solid rgba(255,255,255,0.80)`,
                      borderLeft: `3px solid ${card.accent}`,
                      boxShadow:
                        "0 4px 20px rgba(27,42,107,0.08), inset 0 1px 0 rgba(255,255,255,0.60)",
                      opacity: cardsVisible ? 1 : 0,
                      transform: cardsVisible
                        ? "translateY(0) scale(1)"
                        : "translateY(32px) scale(0.97)",
                      transitionDelay: `${idx * 100}ms`,
                      transitionDuration: "550ms",
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.transform = "translateY(-6px)"
                      e.currentTarget.style.boxShadow = `0 16px 48px rgba(27,42,107,0.14), 0 4px 16px ${card.accent}33, inset 0 1px 0 rgba(255,255,255,0.60)`
                      e.currentTarget.style.borderColor = `${card.accent}66`
                      e.currentTarget.style.filter = "brightness(1.02)"
                      const bottomLine = e.currentTarget.querySelector(
                        ".bottom-accent-line"
                      ) as HTMLElement
                      if (bottomLine) bottomLine.style.opacity = "1"
                      const iconContainer = e.currentTarget.querySelector(
                        ".icon-container"
                      ) as HTMLElement
                      if (iconContainer) {
                        iconContainer.style.transform = "scale(1.08) rotate(-4deg)"
                        iconContainer.style.boxShadow = `0 8px 24px ${card.accent}4D`
                      }
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = "translateY(0)"
                      e.currentTarget.style.boxShadow =
                        "0 4px 20px rgba(27,42,107,0.08), inset 0 1px 0 rgba(255,255,255,0.60)"
                      e.currentTarget.style.borderColor = "rgba(255,255,255,0.80)"
                      e.currentTarget.style.filter = "brightness(1)"
                      const bottomLine = e.currentTarget.querySelector(
                        ".bottom-accent-line"
                      ) as HTMLElement
                      if (bottomLine) bottomLine.style.opacity = "0"
                      const iconContainer = e.currentTarget.querySelector(
                        ".icon-container"
                      ) as HTMLElement
                      if (iconContainer) {
                        iconContainer.style.transform = "scale(1) rotate(0deg)"
                        iconContainer.style.boxShadow = `0 4px 16px ${card.accent}33, 0 1px 4px rgba(27,42,107,0.08)`
                      }
                    }}
                  >
                    {/* Card Number */}
                    <span
                      className="absolute top-5 right-6 font-[Space_Grotesk,sans-serif] text-[11px] font-semibold tracking-[2px] uppercase"
                      style={{ color: `${card.accent}59` }}
                    >
                      {card.number}
                    </span>

                    {/* Icon Container */}
                    <div
                      className="icon-container mb-5 flex h-13 w-13 items-center justify-center rounded-[14px] bg-white transition-all duration-300 ease-out"
                      style={{
                        boxShadow: `0 4px 16px ${card.accent}33, 0 1px 4px rgba(27,42,107,0.08)`,
                      }}
                    >
                      <Icon size={24} strokeWidth={1.75} color={card.accent} />
                    </div>

                    {/* Title */}
                    <h3 className="font-heading text-secondary mb-2 text-[17px] leading-[1.3] font-bold">
                      {card.title}
                    </h3>

                    {/* Description */}
                    <p className="text-muted-foreground font-sans text-[14px] leading-[1.65]">
                      {card.description}
                    </p>

                    {/* Bottom Accent Line */}
                    <div
                      className="bottom-accent-line absolute right-0 bottom-0 left-0 h-0.5 opacity-0 transition-opacity duration-300 ease-out"
                      style={{ background: `linear-gradient(90deg, ${card.accent}, transparent)` }}
                    />
                  </div>
                )
              })}
            </div>
          </div>

          {/* The Results */}
          <div className="mb-16">
            <p className="text-primary mb-3 font-[Space_Grotesk,sans-serif] text-[11px] font-semibold tracking-[3px] uppercase">
              THE RESULTS
            </p>
            <h2 className="font-heading text-secondary mb-6 text-[26px] font-bold">
              Impact delivered
            </h2>
            <div
              className={`mx-auto grid max-w-full gap-4 ${
                bp === "mobile" ? "grid-cols-1" : "grid-cols-3"
              }`}
            >
              {project.results.map((result: ProjectResult, idx: number) => (
                <div
                  key={idx}
                  className={`border-border w-full rounded-[20px] border bg-[#F5F8FF] text-center ${
                    bp === "mobile" ? "px-5 py-6" : "px-10 py-8"
                  }`}
                >
                  {/* Gradient text kept inline - custom gradient */}
                  <p
                    className="font-heading mb-2 text-[48px] font-extrabold"
                    style={{
                      background: "linear-gradient(90deg, #0099D9, #1B2A6B)",
                      WebkitBackgroundClip: "text",
                      WebkitTextFillColor: "transparent",
                      backgroundClip: "text",
                    }}
                  >
                    {result.number}
                  </p>
                  <p className="text-muted-foreground font-sans text-[14px]">{result.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Tech Stack */}
          <div className="border-border my-10 border-y py-10 text-center">
            <p className="text-muted-foreground mb-4 text-center font-[Space_Grotesk,sans-serif] text-[11px] font-semibold tracking-[3px] uppercase">
              TECH STACK
            </p>
            <div className="mx-auto flex max-w-[700px] flex-wrap justify-center gap-2.5">
              {project.techStack.map((tech: string) => (
                <TechBadge key={tech} name={tech} />
              ))}
            </div>
          </div>

          {/* Project Timeline */}
          <div className="py-12 text-center">
            <p className="text-muted-foreground mb-10 text-center font-[Space_Grotesk,sans-serif] text-[11px] font-semibold tracking-[3px] uppercase">
              PROJECT TIMELINE
            </p>
            <div className="relative mx-auto grid max-w-[700px] grid-cols-4 gap-0">
              {/* Connecting Line */}
              {/* Multi-stop gradient kept inline - complex gradient */}
              <div
                className="absolute top-[31px] right-[calc(12.5%)] left-[calc(12.5%)] z-0 h-0.5"
                style={{
                  background: "linear-gradient(90deg, #0099D9 0%, #00C4FF 50%, #1B2A6B 100%)",
                }}
              />

              {/* Timeline Steps */}
              {project.timeline.map((step: TimelineStep, idx: number) => (
                <div key={idx} className="relative z-10 flex flex-col items-center text-center">
                  {/* Circle */}
                  {/* Complex gradient border kept inline */}
                  <div
                    className="relative mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-white"
                    style={{
                      boxShadow: "0 4px 16px rgba(0, 153, 217, 0.15)",
                      background:
                        "linear-gradient(#FFFFFF, #FFFFFF) padding-box, linear-gradient(135deg, #0099D9, #00C4FF) border-box",
                      border: "2px solid transparent",
                    }}
                  >
                    <span
                      className="font-heading text-[20px] font-extrabold"
                      style={{
                        background: "linear-gradient(135deg, #0099D9, #1B2A6B)",
                        WebkitBackgroundClip: "text",
                        WebkitTextFillColor: "transparent",
                        backgroundClip: "text",
                      }}
                    >
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <h4 className="font-heading text-secondary mb-1 text-[15px] font-bold">
                    {step.phase}
                  </h4>
                  <p className="text-muted-foreground font-sans text-[13px] font-normal">
                    {step.duration}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* CTA */}
          <div className="border-border rounded-[24px] border bg-[#F5F8FF] px-12 py-12 text-center">
            <h3 className="font-heading text-secondary mb-3 text-[24px] font-bold">
              Interested in a similar solution?
            </h3>
            <p className="text-muted-foreground mb-6 font-sans text-[16px]">
              Let's discuss how we can build a custom system for your business.
            </p>
            {/* Gradient background kept inline - custom gradient */}
            <button
              onClick={() => navigate("/contact")}
              className="cursor-pointer rounded-[10px] border-0 px-8 py-[14px] font-sans text-[15px] font-semibold text-white"
              style={{ background: "linear-gradient(135deg, #0099D9, #1B2A6B)" }}
            >
              Start a Conversation →
            </button>
          </div>
        </div>
      </section>

      <CTABanner />
    </>
  )
}
