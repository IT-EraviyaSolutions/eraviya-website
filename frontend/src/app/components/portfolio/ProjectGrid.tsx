import { motion } from "motion/react"
import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { useBreakpoint } from "../../hooks/useBreakpoint"

// Portfolio images
import aiCallEvaluatorImage from "@/assets/images/portfolio/ai-call-evaluator.webp"
import builderBuddyImage from "@/assets/images/portfolio/builder-buddy.webp"
import conexusAiImage from "@/assets/images/portfolio/conexusAiImage.webp"
import fruitpunchAiImage from "@/assets/images/portfolio/fruitpunchAiImage.webp"
import guerillaFiImage from "@/assets/images/portfolio/guerilla-fi.webp"
import multiChannelSalesAgentImage from "@/assets/images/portfolio/multi-channel-sales-agent.webp"
import ohshiAnalyticsImage from "@/assets/images/portfolio/ohshiAnalyticsImage.webp"
import predictionBotImage from "@/assets/images/portfolio/predictionBotImage.webp"
import replyIoImage from "@/assets/images/portfolio/reply-io.webp"
import resrankAiImage from "@/assets/images/portfolio/resrankAiImage.webp"
import sunflowerUltimateInsuranceImage from "@/assets/images/portfolio/sunflower-ultimate-insurance.webp"

interface ProjectGridProps {
  activeFilter?: string
}

// Image mapping for projects
const PROJECT_IMAGES: Record<string, string> = {
  "ai-call-evaluator": aiCallEvaluatorImage,
  "builder-buddy": builderBuddyImage,
  "conexus-ai": conexusAiImage,
  "fruit-punch-ai": fruitpunchAiImage,
  "guerilla-fi": guerillaFiImage,
  "multi-channel-sales-agent": multiChannelSalesAgentImage,
  "ohshi-analytic": ohshiAnalyticsImage,
  "prediction-bot": predictionBotImage,
  "reply-io": replyIoImage,
  "resrank-ai": resrankAiImage,
  "sunflower-ultimate-insurance": sunflowerUltimateInsuranceImage,
}

const projects = [
  {
    slug: "guerilla-fi",
    industry: "sales",
    bandGradient: "linear-gradient(135deg, #0d1f5c, #0099D9)",
    industryTag: "Sales & Marketing",
    techTag: "Process Automation",
    title: "Guerilla Fi Automation",
    description:
      "GuerillaFi's onboarding system is a fully automated client delivery engine that orchestrates payment processing, contract signing, AI build deployment, and multi-platform ad campaign launches.",
    metrics: "67% faster launch · 7 days to live · 100% automated",
  },
  {
    slug: "conexus-ai",
    industry: "sales",
    bandGradient: "linear-gradient(135deg, #0a2440, #1B6FA8)",
    industryTag: "Sales & Marketing",
    techTag: "AI Automation",
    title: "Conexus AI",
    description:
      "Conexus is an Agentic AI platform that uses advanced sentiment analysis to identify high-intent buyers within target companies, analyzing public signals from LinkedIn, Reddit, Stack Overflow, and YouTube.",
    metrics: "85% less prospecting · 3× response rate · 24/7",
  },
  {
    slug: "resrank-ai",
    industry: "hr",
    bandGradient: "linear-gradient(135deg, #0d2150, #0099D9)",
    industryTag: "Human Resource",
    techTag: "AI Automation",
    title: "ResRank AI",
    description:
      "ResRank is an AI-powered assistant that helps HR professionals and staffing agencies match job descriptions with the most suitable candidates, rapidly analyzing millions of resumes to deliver ranked recommendations.",
    metrics: "90% faster screening · 40% better hire ratio",
  },
  {
    slug: "fruit-punch-ai",
    industry: "ecommerce",
    bandGradient: "linear-gradient(135deg, #1B2A6B, #1B6FA8)",
    industryTag: "E-Commerce",
    techTag: "Intelligent Voice Agents",
    title: "Fruit Punch AI",
    description:
      "FruitPunch is an AI-powered SaaS platform designed to automate customer interactions across social media platforms like Facebook and Instagram, delivering instant, brand-aligned responses and booking meetings.",
    metrics: "100% instant response · 25% more conversions · 24/7",
  },
  {
    slug: "ohshi-analytic",
    industry: "sales",
    bandGradient: "linear-gradient(135deg, #0a1628, #1B2A6B)",
    industryTag: "Sales & Marketing",
    techTag: "AI Platform",
    title: "Ohshi Analytic",
    description:
      "Ohshi is an AI-powered RAG platform that analyzes sales meetings, enabling leadership to ask questions about call summaries, deals, client concerns, and emerging trends to improve sales team performance.",
    metrics: "50% less training time · 15% higher win rate",
  },
  {
    slug: "prediction-bot",
    industry: "sales",
    bandGradient: "linear-gradient(135deg, #0d1f5c, #00C4FF)",
    industryTag: "Sales & Marketing",
    techTag: "AI Automation",
    title: "Prediction Bot",
    description:
      "PredictionBot is an intelligent Discord bot that integrates with Prediction Market APIs, enabling users to query the likelihood of real-world events via simple commands and delivering clean, interactive graphs.",
    metrics: "<2s response · 100% uptime during events",
  },
  {
    slug: "sunflower-ultimate-insurance",
    industry: "sales",
    bandGradient: "linear-gradient(135deg, #1B2A6B, #0099D9)",
    industryTag: "Sales & Marketing",
    techTag: "Voice Agents",
    title: "Sunflower Medicine & Ultimate Insurance",
    description:
      "AI-powered automated appointment booking for medical practices and intelligent lead qualification system for insurance services. The medical agent handles patient inquiries and schedules doctor visits, while the insurance agent qualifies leads and books appointments for interested prospects.",
    metrics: "Automated booking · Lead qualification · 24/7 availability",
  },
  {
    slug: "ai-call-evaluator",
    industry: "sales",
    bandGradient: "linear-gradient(135deg, #0a2440, #00C4FF)",
    industryTag: "Sales & Marketing",
    techTag: "AI Platform",
    title: "AI Call Evaluator",
    description:
      "A full-stack AI call evaluation platform that automatically pulls call recordings, scores them using OpenAI via LangChain, and surfaces KPIs through a clean dashboard. Integrates with GoHighLevel CRM, Stripe for billing, and sends real-time alerts via Gmail.",
    metrics: "Automated scoring · Multi-tenant · Real-time alerts",
  },
  {
    slug: "reply-io",
    industry: "sales",
    bandGradient: "linear-gradient(135deg, #0d2150, #1B6FA8)",
    industryTag: "Sales & Marketing",
    techTag: "Process Automation",
    title: "Reply.io",
    description:
      "An automated outreach system that helps businesses generate new customers through personalized emails, SMS, and AI-powered calls at scale. Capable of handling large contact lists (18,000+ leads) while maintaining smooth delivery and performance.",
    metrics: "18,000+ leads · Multi-channel · Human-like AI calls",
  },
  {
    slug: "multi-channel-sales-agent",
    industry: "sales",
    bandGradient: "linear-gradient(135deg, #1B2A6B, #0099D9)",
    industryTag: "Sales & Marketing",
    techTag: "Voice Agents",
    title: "Multi-Channel Sales Agent",
    description:
      "AI-powered inbound voice agent that automatically answers calls, understands customer intent, and transfers to multiple sales representatives. Integrates with CRM and booking platforms for seamless workflows, reducing manual handling and standardizing the sales process.",
    metrics: "10+ sales reps · Call routing · Standardized process",
  },
  {
    slug: "builder-buddy",
    industry: "sales",
    bandGradient: "linear-gradient(135deg, #0a1628, #00C4FF)",
    industryTag: "Sales & Marketing",
    techTag: "AI Automation",
    title: "Builder Buddy",
    description:
      "A WhatsApp-based AI agent for construction workers that helps manage project budgets, track expenses, and handle all project-related tasks. Reduced response time from 50 seconds to under 10 seconds by migrating from N8N to a pure Python backend with LangChain and FastAPI.",
    metrics: "50s → 10s latency · Budget tracking · Project management",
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
      {/* Visual Band / Project Image */}
      {PROJECT_IMAGES[project.slug] ? (
        <div className="flex items-center justify-center overflow-hidden bg-white">
          <img
            src={PROJECT_IMAGES[project.slug]}
            alt={project.title}
            className="h-auto w-full object-cover"
          />
        </div>
      ) : (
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
      )}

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
