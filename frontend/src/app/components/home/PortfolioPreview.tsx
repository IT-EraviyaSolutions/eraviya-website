import { motion } from "motion/react"
import { useState } from "react"
import { useNavigate, Link } from "react-router-dom"
import { useBreakpoint } from "../../hooks/useBreakpoint"

// Portfolio images
import conexusAiImage from "@/assets/images/portfolio/conexusAiImage.webp"
import guerillaFiImage from "@/assets/images/portfolio/guerilla-fi.webp"
import resrankAiImage from "@/assets/images/portfolio/resrankAiImage.webp"

// Image mapping for projects
const PROJECT_IMAGES: Record<string, string> = {
  "guerilla-fi": guerillaFiImage,
  "conexus-ai": conexusAiImage,
  "resrank-ai": resrankAiImage,
}

const bigProject = {
  slug: "guerilla-fi",
  title: "Guerilla Fi Automation",
  description:
    "GuerillaFi's onboarding system is a fully automated client delivery engine that orchestrates payment processing, contract signing, AI build deployment, and multi-platform ad campaign launches.",
  metrics: "67% faster launch · 7 days to live · Sales & Marketing",
  industryTag: "Sales & Marketing",
  techTag: "Process Automation",
  gradient: "linear-gradient(135deg, #0d1f5c, #0099D9)",
}

const smallProjects = [
  {
    slug: "conexus-ai",
    title: "Conexus AI",
    description:
      "Conexus is an Agentic AI platform that uses advanced sentiment analysis to identify high-intent buyers within target companies, analyzing signals from LinkedIn, Reddit, and YouTube.",
    metrics: "85% less prospecting · 3× response rate",
    industryTag: "Sales & Marketing",
    techTag: "AI Automation",
    gradient: "linear-gradient(135deg, #0a2440, #1B6FA8)",
  },
  {
    slug: "resrank-ai",
    title: "ResRank AI",
    description:
      "ResRank is an AI-powered assistant that helps HR professionals match job descriptions with the most suitable candidates, rapidly analyzing millions of resumes.",
    metrics: "90% faster screening · 40% better hire ratio",
    industryTag: "Human Resource",
    techTag: "AI Automation",
    gradient: "linear-gradient(135deg, #0d2150, #0099D9)",
  },
]

function BigProjectCard() {
  const [isHovered, setIsHovered] = useState(false)
  const navigate = useNavigate()

  return (
    <motion.div
      className="cursor-pointer"
      // Inline styles required: dynamic shadow based on isHovered state
      style={{
        background: "#FFFFFF",
        border: "1px solid #E2E8F5",
        borderRadius: "24px",
        overflow: "hidden",
        boxShadow: isHovered
          ? "0 24px 64px rgba(27, 42, 107, 0.13)"
          : "0 2px 16px rgba(27, 42, 107, 0.06)",
        transition: "all 300ms ease",
      }}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      whileHover={{ y: -6 }}
      onClick={() => navigate(`/portfolio/${bigProject.slug}`)}
    >
      {/* Visual Band / Project Image */}
      {PROJECT_IMAGES[bigProject.slug] ? (
        <div className="relative flex h-[260px] items-center justify-center overflow-hidden">
          <motion.img
            src={PROJECT_IMAGES[bigProject.slug]}
            alt={bigProject.title}
            className="h-full w-full object-cover"
            animate={{ scale: isHovered ? 1.05 : 1 }}
            transition={{ duration: 0.5 }}
          />
        </div>
      ) : (
        <div
          className="relative flex h-[260px] items-center justify-center"
          style={{ background: bigProject.gradient }}
        >
          <svg width="200" height="120" viewBox="0 0 200 120" className="opacity-30">
            <rect x="20" y="60" width="30" height="40" fill="white" opacity="0.7" />
            <rect x="60" y="40" width="30" height="60" fill="white" opacity="0.7" />
            <rect x="100" y="20" width="30" height="80" fill="white" opacity="0.7" />
          </svg>
        </div>
      )}

      {/* Content */}
      <div className="p-8">
        {/* Tags */}
        <div className="mb-3 flex gap-2">
          <span className="bg-primary/[0.10] border-primary/[0.25] text-primary rounded-[50px] border px-[14px] py-1 font-[Space_Grotesk,sans-serif] text-[10px] font-semibold tracking-[1.5px] uppercase">
            {bigProject.industryTag}
          </span>
          <span className="bg-secondary/[0.07] border-secondary/[0.15] text-secondary rounded-[50px] border px-[14px] py-1 font-[Space_Grotesk,sans-serif] text-[10px] font-semibold tracking-[1.5px] uppercase">
            {bigProject.techTag}
          </span>
        </div>

        {/* Title */}
        <h3 className="font-heading text-secondary mb-3 text-[24px] leading-[1.2] font-extrabold">
          {bigProject.title}
        </h3>

        {/* Description */}
        <p className="mb-4 font-sans text-[15px] leading-[1.75] text-[#6B7A99]">
          {bigProject.description}
        </p>

        {/* Metrics */}
        <p className="text-primary mb-4 font-[Space_Grotesk,sans-serif] text-[12px] font-semibold">
          {bigProject.metrics}
        </p>

        {/* Link */}
        <a
          href="#"
          className="text-primary font-sans text-[14px] font-semibold no-underline"
          style={{ display: "inline-flex", alignItems: "center", gap: "6px" }}
        >
          View Case Study
          <svg
            className="card-arrow"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            style={{
              transition: "transform 280ms cubic-bezier(0.34, 1.56, 0.64, 1)",
              transform: isHovered ? "translateX(4px)" : "translateX(0)",
            }}
          >
            <path d="M5 12h14M12 5l7 7-7 7" />
          </svg>
        </a>
      </div>
    </motion.div>
  )
}

function SmallProjectCard({
  project,
  index,
}: {
  project: (typeof smallProjects)[0]
  index: number
}) {
  const [isHovered, setIsHovered] = useState(false)
  const navigate = useNavigate()

  return (
    <motion.div
      className="cursor-pointer"
      // Inline styles required: dynamic shadow based on isHovered state
      style={{
        background: "#FFFFFF",
        border: "1px solid #E2E8F5",
        borderRadius: "24px",
        overflow: "hidden",
        boxShadow: isHovered
          ? "0 20px 56px rgba(27, 42, 107, 0.13)"
          : "0 2px 16px rgba(27, 42, 107, 0.06)",
        transition: "all 300ms ease",
      }}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: 0.15 * index, ease: [0.25, 0.46, 0.45, 0.94] }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      whileHover={{ y: -6 }}
      onClick={() => navigate(`/portfolio/${project.slug}`)}
    >
      {/* Visual Band / Project Image */}
      {PROJECT_IMAGES[project.slug] ? (
        <div className="flex h-[140px] items-center justify-center overflow-hidden">
          <motion.img
            src={PROJECT_IMAGES[project.slug]}
            alt={project.title}
            className="h-full w-full object-cover"
            animate={{ scale: isHovered ? 1.08 : 1 }}
            transition={{ duration: 0.5 }}
          />
        </div>
      ) : (
        <div
          className="flex h-[140px] items-center justify-center"
          style={{ background: project.gradient }}
        >
          <svg width="80" height="60" viewBox="0 0 80 60" className="opacity-30">
            <circle cx="20" cy="30" r="8" fill="white" opacity="0.7" />
            <circle cx="40" cy="30" r="8" fill="white" opacity="0.7" />
            <circle cx="60" cy="30" r="8" fill="white" opacity="0.7" />
          </svg>
        </div>
      )}

      {/* Content */}
      <div className="px-7 pt-6 pb-7">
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
        <p className="mb-3 font-sans text-[14px] leading-[1.65] text-[#6B7A99]">
          {project.description}
        </p>

        {/* Metrics */}
        <p className="text-primary mb-3 font-[Space_Grotesk,sans-serif] text-[11px] font-semibold">
          {project.metrics}
        </p>

        {/* Link */}
        <a
          href="#"
          className="text-primary font-sans text-[13px] font-semibold no-underline"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "6px",
          }}
        >
          View Case Study
          <svg
            className="card-arrow"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            style={{
              transition: "transform 280ms cubic-bezier(0.34, 1.56, 0.64, 1)",
              transform: isHovered ? "translateX(4px)" : "translateX(0)",
            }}
          >
            <path d="M5 12h14M12 5l7 7-7 7" />
          </svg>
        </a>
      </div>
    </motion.div>
  )
}

export function PortfolioPreview() {
  const breakpoint = useBreakpoint()

  return (
    <section className="relative z-10 bg-[rgba(245,248,255,0.60)] px-[7%] py-[110px]">
      <div className="mx-auto max-w-[1280px]">
        {/* Section Header */}
        <motion.div
          className="mb-20 text-center"
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65 }}
        >
          {/* Label */}
          <div className="mb-6 flex items-center justify-center gap-4">
            <div className="bg-primary/[0.4] h-px w-10" />
            <p className="text-primary font-[Space_Grotesk,sans-serif] text-[12px] font-semibold tracking-[4px] uppercase">
              WHAT WE'VE BUILT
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
            Featured Projects
          </h2>

          {/* Subtext */}
          <p className="mx-auto max-w-[520px] font-sans text-[18px] text-[#6B7A99]">
            Real systems. Real outcomes. Built for demanding industries.
          </p>
        </motion.div>

        {/* Project Cards Grid */}
        <div
          className={`mx-auto mb-12 max-w-[900px] gap-6 ${
            breakpoint === "mobile" ? "flex flex-col" : "grid"
          }`}
          // Inline style required: non-standard grid column ratio (1.2fr)
          style={breakpoint !== "mobile" ? { gridTemplateColumns: "1.2fr 1fr" } : undefined}
        >
          {/* Big Card */}
          <div className={breakpoint !== "mobile" ? "row-span-2" : undefined}>
            <BigProjectCard />
          </div>

          {/* Small Cards */}
          <div className="flex flex-col gap-6">
            {smallProjects.map((project, index) => (
              <SmallProjectCard key={project.slug} project={project} index={index} />
            ))}
          </div>
        </div>

        {/* View All Button */}
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <Link to="/portfolio">
            <button
              className="relative inline-flex cursor-pointer items-center gap-2.5 overflow-hidden rounded-[10px] px-8 py-[14px] font-sans text-[15px] font-semibold text-white transition-all duration-[280ms]"
              // Inline styles required: gradient background and complex box-shadow
              style={{
                background: "linear-gradient(135deg, #0099D9, #1B2A6B)",
                boxShadow: "0 4px 16px rgba(0,153,217,0.25)",
              }}
              // Inline styles below required: JS-driven hover state with complex transitions
              onMouseEnter={(e) => {
                const el = e.currentTarget
                el.style.background = "linear-gradient(135deg, #00AAEE, #1B2A6B)"
                el.style.boxShadow =
                  "0 8px 32px rgba(0,153,217,0.45), 0 2px 8px rgba(27,42,107,0.20)"
                const svg = el.querySelector(".arrow-icon") as HTMLElement
                if (svg) svg.style.transform = "translateX(5px)"
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget
                el.style.background = "linear-gradient(135deg, #0099D9, #1B2A6B)"
                el.style.boxShadow = "0 4px 16px rgba(0,153,217,0.25)"
                const svg = el.querySelector(".arrow-icon") as HTMLElement
                if (svg) svg.style.transform = "translateX(0)"
              }}
              onMouseDown={(e) => {
                e.currentTarget.style.boxShadow = "0 2px 8px rgba(0,153,217,0.20)"
              }}
              onMouseUp={(e) => {
                e.currentTarget.style.boxShadow = "0 8px 32px rgba(0,153,217,0.45)"
              }}
            >
              <span>View All Projects</span>
              <svg
                className="arrow-icon block"
                width="13"
                height="13"
                viewBox="0 0 24 24"
                fill="none"
                stroke="white"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                // Inline style required: custom cubic-bezier easing function
                style={{
                  transition: "transform 280ms cubic-bezier(0.34, 1.56, 0.64, 1)",
                }}
              >
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </button>
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
