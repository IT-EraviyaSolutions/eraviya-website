import { motion } from "motion/react"
import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { useBreakpoint } from "../../hooks/useBreakpoint"

interface ProjectGridProps {
  activeFilter?: string
}

const projects = [
  {
    slug: "claims-platform",
    industry: "insurance",
    bandGradient: "linear-gradient(135deg, #0d1f5c, #0099D9)",
    industryTag: "Insurance",
    techTag: "AI Automation",
    title: "Automated Claims Intelligence Platform",
    description:
      "End-to-end AI platform triaging insurance claims, extracting key data, routing to adjusters — reducing processing time by 73%.",
    metrics: "73% faster processing · 12k+ claims/month",
  },
  {
    slug: "voice-agent",
    industry: "healthcare",
    bandGradient: "linear-gradient(135deg, #0a2440, #1B6FA8)",
    industryTag: "Healthcare",
    techTag: "Voice AI",
    title: "Patient Intake Voice Agent",
    description:
      "AI voice agent handling appointment scheduling, pre-visit data collection, and patient triage across 3 healthcare networks.",
    metrics: "40% admin reduction · 24/7 coverage",
  },
  {
    slug: "solar-saas",
    industry: "solar",
    bandGradient: "linear-gradient(135deg, #0d2150, #0099D9)",
    industryTag: "Solar Energy",
    techTag: "SaaS Application",
    title: "Solar Lead Automation SaaS",
    description:
      "SaaS platform qualifying inbound solar leads, generating proposals automatically, and routing to sales reps with AI scoring.",
    metrics: "3× lead conversion · Real-time scoring",
  },
  {
    slug: "billing-engine",
    industry: "medical",
    bandGradient: "linear-gradient(135deg, #1B2A6B, #1B6FA8)",
    industryTag: "Medical Services",
    techTag: "Process Automation",
    title: "Medical Billing Automation Engine",
    description:
      "Intelligent billing workflow auto-generating claims, validating codes, submitting to insurers, and tracking payment status end to end.",
    metrics: "85% less manual entry · $2M+ processed/month",
  },
  {
    slug: "logistics-system",
    industry: "defense",
    bandGradient: "linear-gradient(135deg, #0a1628, #1B2A6B)",
    industryTag: "Tactical Defense",
    techTag: "AI Platform",
    title: "Logistics Intelligence Command System",
    description:
      "Secure AI system providing real-time logistics visibility, predictive supply chain optimization, and automated procurement decisions.",
    metrics: "60% faster decisions · 99.99% uptime",
  },
  {
    slug: "clinical-platform",
    industry: "healthcare",
    bandGradient: "linear-gradient(135deg, #0d1f5c, #00C4FF)",
    industryTag: "Healthcare",
    techTag: "SaaS + AI",
    title: "Clinical Operations Management Platform",
    description:
      "Full-stack SaaS managing clinical staff scheduling, patient flow, and capacity optimization across multi-location health systems.",
    metrics: "35% efficiency gain · 8 facilities deployed",
  },
]

function ProjectCard({ project }: { project: (typeof projects)[0] }) {
  const [isHovered, setIsHovered] = useState(false)
  const navigate = useNavigate()
  const breakpoint = useBreakpoint()

  return (
    <motion.div
      className="flex cursor-pointer flex-col"
      // Inline styles required: dynamic shadow and border based on isHovered state
      style={{
        background: "#FFFFFF",
        border: isHovered ? "1px solid rgba(0, 153, 217, 0.30)" : "1px solid #E2E8F5",
        borderRadius: "20px",
        overflow: "hidden",
        boxShadow: isHovered
          ? "0 20px 56px rgba(27, 42, 107, 0.13)"
          : "0 2px 16px rgba(27, 42, 107, 0.06)",
        transition: "all 300ms ease",
      }}
      // Inline styles below required: JS-driven hover state with complex transitions
      onMouseEnter={(e) => {
        setIsHovered(true)

        // Arrow box effect
        const card = e.currentTarget
        const box = card.querySelector(".arrow-box") as HTMLElement
        const svg = card.querySelector(".arrow-svg") as SVGElement
        const ctaText = card.querySelector(".cta-text") as HTMLElement

        if (box) {
          box.style.background = "#0099D9"
          box.style.borderColor = "#0099D9"
          box.style.transform = "translateX(4px)"
        }
        if (svg) svg.setAttribute("stroke", "white")
        if (ctaText) ctaText.style.color = "#007BB5"
      }}
      onMouseLeave={(e) => {
        setIsHovered(false)

        // Arrow box reset
        const card = e.currentTarget
        const box = card.querySelector(".arrow-box") as HTMLElement
        const svg = card.querySelector(".arrow-svg") as SVGElement
        const ctaText = card.querySelector(".cta-text") as HTMLElement

        if (box) {
          box.style.background = "rgba(0,153,217,0.08)"
          box.style.borderColor = "rgba(0,153,217,0.20)"
          box.style.transform = "translateX(0)"
        }
        if (svg) svg.setAttribute("stroke", "#0099D9")
        if (ctaText) ctaText.style.color = "#0099D9"
      }}
      whileHover={{ y: -8 }}
      onClick={() => navigate(`/portfolio/${project.slug}`)}
    >
      {/* Visual Band */}
      {/* Inline style required: dynamic gradient per project */}
      <div
        className="flex items-center justify-center py-[60px]"
        style={{ background: project.bandGradient }}
      >
        <svg width="120" height="80" viewBox="0 0 120 80" className="opacity-30">
          <rect x="10" y="40" width="20" height="30" fill="white" opacity="0.7" />
          <rect x="40" y="30" width="20" height="40" fill="white" opacity="0.7" />
          <rect x="70" y="20" width="20" height="50" fill="white" opacity="0.7" />
        </svg>
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col px-7 pt-6 pb-7">
        {/* Tags */}
        <div className="mb-3 flex gap-2">
          <span className="bg-primary/[0.10] border-primary/[0.25] text-primary rounded-[50px] border px-[14px] py-1 font-[Space_Grotesk,sans-serif] text-[10px] font-semibold tracking-[1.5px] uppercase">
            {project.industryTag}
          </span>
          <span className="bg-secondary/[0.07] border-secondary/[0.15] text-secondary rounded-[50px] border px-[14px] py-1 font-[Space_Grotesk,sans-serif] text-[10px] font-semibold tracking-[1.5px] uppercase">
            {project.techTag}
          </span>
        </div>

        {/* Title */}
        <h3 className="font-heading text-secondary mb-2.5 text-[18px] leading-[1.3] font-bold">
          {project.title}
        </h3>

        {/* Description */}
        {/* Inline styles required: -webkit- line clamp (no Tailwind equivalent for line-clamp: 3) */}
        <p
          className="overflow-hidden font-sans text-[14px] leading-[1.65] text-[#6B7A99]"
          style={{
            display: "-webkit-box",
            WebkitLineClamp: 3,
            WebkitBoxOrient: "vertical",
          }}
        >
          {project.description}
        </p>

        {/* Bottom Section - pushed to bottom with margin-top: auto */}
        <div className="mt-auto pt-4">
          {/* Divider */}
          <div className="mb-3.5 h-px bg-[#E2E8F5]" />

          {/* Metrics */}
          <p className="text-primary mb-3.5 font-[Space_Grotesk,sans-serif] text-[12px] leading-[1.4] font-semibold">
            {project.metrics}
          </p>

          {/* View Case Study Button */}
          <div
            className="flex w-full cursor-pointer items-center justify-between border-0 bg-transparent p-0"
            onClick={(e) => {
              e.stopPropagation()
              navigate(`/portfolio/${project.slug}`)
            }}
          >
            {/* Text — left side */}
            <span className="cta-text text-primary font-sans text-[13px] font-semibold transition-colors duration-[220ms]">
              View Case Study
            </span>

            {/* Arrow box — right side */}
            <div className="arrow-box bg-primary/[0.08] border-primary/[0.20] flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-[7px] border transition-all duration-[220ms]">
              <svg
                className="arrow-svg"
                width="12"
                height="12"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#0099D9"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                style={{ transition: "stroke 220ms ease" }}
              >
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

export function ProjectGrid({ activeFilter = "all" }: ProjectGridProps) {
  const bp = useBreakpoint()

  // Filter projects based on activeFilter
  const filteredProjects =
    activeFilter === "all"
      ? projects
      : projects.filter((project) => project.industry === activeFilter)

  return (
    <>
      {/* Inline styles required: responsive padding and overflow based on breakpoint */}
      <section
        className="z-[1] bg-white/60"
        style={{
          padding: bp === "mobile" ? "52px 20px" : "60px 7% 110px",
          overflowX: bp === "mobile" ? "hidden" : "visible",
        }}
      >
        {/* Inline styles required: complex responsive grid with breakpoint-specific columns */}
        <div
          className="w-full gap-6"
          style={{
            display: "grid",
            gridTemplateColumns:
              bp === "mobile"
                ? "1fr"
                : bp === "tablet"
                  ? "repeat(2, 1fr)"
                  : "repeat(auto-fit, minmax(300px, 1fr))",
            maxWidth: bp === "mobile" ? "100%" : bp === "tablet" ? "600px" : "900px",
            margin: "0 auto",
            overflow: bp === "mobile" ? "hidden" : "visible",
          }}
        >
          {filteredProjects.map((project) => (
            <div
              key={project.slug}
              id={`project-${project.slug}`}
              className="mx-auto w-full"
              style={{ maxWidth: bp === "mobile" ? "340px" : "100%" }}
            >
              <ProjectCard project={project} />
            </div>
          ))}
        </div>
      </section>
    </>
  )
}
