import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { motion } from "motion/react"
import { Timeline } from "@/app/components/ui/timeline"
import { useBreakpoint } from "@/app/hooks/useBreakpoint"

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

interface Project {
  slug: string
  title: string
  description: string
  industryTag: string
  techTag: string
  metrics: string
  image: string
  bandGradient: string
}

const projects: Project[] = [
  {
    slug: "conexus-ai",
    title: "Conexus AI",
    description:
      "Conexus is an Agentic AI platform that uses advanced sentiment analysis to identify high-intent buyers within target companies.",
    industryTag: "Sales & Marketing",
    techTag: "AI Sales Automation",
    metrics: "85% less prospecting · 3× response rate · 24/7",
    image: conexusAiImage,
    bandGradient: "linear-gradient(135deg, #0a2440, #1B6FA8)",
  },
  {
    slug: "resrank-ai",
    title: "ResRank AI",
    description:
      "ResRank is an AI-powered assistant that helps HR professionals match job descriptions with the most suitable candidates.",
    industryTag: "Human Resource",
    techTag: "AI Sales Automation",
    metrics: "90% faster screening · 40% better hire ratio",
    image: resrankAiImage,
    bandGradient: "linear-gradient(135deg, #0d2150, #0099D9)",
  },
  {
    slug: "builder-buddy",
    title: "Builder Buddy",
    description:
      "A WhatsApp-based AI agent for construction workers that helps manage project budgets, track expenses, and handle project tasks.",
    industryTag: "Sales & Marketing",
    techTag: "AI Sales Automation",
    metrics: "50s → 10s latency · Budget tracking · Project management",
    image: builderBuddyImage,
    bandGradient: "linear-gradient(135deg, #0a1628, #00C4FF)",
  },
  {
    slug: "prediction-bot",
    title: "Prediction Bot",
    description:
      "PredictionBot is an intelligent Discord bot that integrates with Prediction Market APIs to query event likelihoods.",
    industryTag: "Sales & Marketing",
    techTag: "AI Sales Automation",
    metrics: "<2s response · 100% uptime during events",
    image: predictionBotImage,
    bandGradient: "linear-gradient(135deg, #0d1f5c, #00C4FF)",
  },
  {
    slug: "fruit-punch-ai",
    title: "Fruit Punch AI",
    description:
      "FruitPunch is an AI-powered SaaS platform designed to automate customer interactions across social media platforms.",
    industryTag: "E-Commerce",
    techTag: "Intelligent Voice Agents",
    metrics: "100% instant response · 25% more conversions · 24/7",
    image: fruitpunchAiImage,
    bandGradient: "linear-gradient(135deg, #1B2A6B, #1B6FA8)",
  },
  {
    slug: "multi-channel-sales-agent",
    title: "Multi-Channel Sales Agent",
    description:
      "AI-powered inbound voice agent that automatically answers calls, understands customer intent, and transfers to sales reps.",
    industryTag: "Sales & Marketing",
    techTag: "Voice Agents",
    metrics: "10+ sales reps · Call routing · Standardized process",
    image: multiChannelSalesAgentImage,
    bandGradient: "linear-gradient(135deg, #1B2A6B, #0099D9)",
  },
  {
    slug: "sunflower-ultimate-insurance",
    title: "Sunflower Medicine & Ultimate Insurance",
    description:
      "AI-powered automated appointment booking for medical practices and intelligent lead qualification for insurance services.",
    industryTag: "Sales & Marketing",
    techTag: "Voice Agents",
    metrics: "Automated booking · Lead qualification · 24/7 availability",
    image: sunflowerUltimateInsuranceImage,
    bandGradient: "linear-gradient(135deg, #1B2A6B, #0099D9)",
  },
  {
    slug: "guerilla-fi",
    title: "Guerilla Fi Automation",
    description:
      "GuerillaFi's onboarding system is a fully automated client delivery engine for payment processing and ad campaigns.",
    industryTag: "Sales & Marketing",
    techTag: "Process Automation",
    metrics: "67% faster launch · 7 days to live · 100% automated",
    image: guerillaFiImage,
    bandGradient: "linear-gradient(135deg, #0d1f5c, #0099D9)",
  },
  {
    slug: "reply-io",
    title: "Reply.io",
    description:
      "An automated outreach system that helps businesses generate new customers through personalized emails, SMS, and AI calls.",
    industryTag: "Sales & Marketing",
    techTag: "Process Automation",
    metrics: "18,000+ leads · Multi-channel · Human-like AI calls",
    image: replyIoImage,
    bandGradient: "linear-gradient(135deg, #0d2150, #1B6FA8)",
  },
  {
    slug: "ohshi-analytic",
    title: "Ohshi Analytic",
    description:
      "Ohshi is an AI-powered RAG platform that analyzes sales meetings, enabling leadership to ask questions about performance.",
    industryTag: "Sales & Marketing",
    techTag: "AI Platform",
    metrics: "50% less training time · 15% higher win rate",
    image: ohshiAnalyticsImage,
    bandGradient: "linear-gradient(135deg, #0a1628, #1B2A6B)",
  },
  {
    slug: "ai-call-evaluator",
    title: "AI Call Evaluator",
    description:
      "A full-stack AI call evaluation platform that automatically scores calls and surfaces KPIs through a dashboard.",
    industryTag: "Sales & Marketing",
    techTag: "AI Platform",
    metrics: "Automated scoring · Multi-tenant · Real-time alerts",
    image: aiCallEvaluatorImage,
    bandGradient: "linear-gradient(135deg, #0a2440, #00C4FF)",
  },
]

// Project card component with hover overlay
function ProjectCardImage({ project }: { project: Project }) {
  const [isHovered, setIsHovered] = useState(false)
  const navigate = useNavigate()
  const bp = useBreakpoint()

  // Responsive dimensions based on breakpoint
  const cardDimensions = {
    mobile: { height: "200px", width: "100%" },
    tablet: { height: "180px", width: "100%" },
    desktop: { height: "200px", width: "100%" },
  }

  const { height, width } = cardDimensions[bp] || cardDimensions.desktop

  return (
    <motion.div
      className="group relative cursor-pointer overflow-hidden rounded-lg"
      style={{
        height,
        width,
        boxShadow: isHovered
          ? "0 20px 56px rgba(27, 42, 107, 0.2)"
          : "0 2px 16px rgba(27, 42, 107, 0.06)",
        transition: "box-shadow 300ms ease",
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      whileHover={{ y: -4 }}
      onClick={() => navigate(`/portfolio/${project.slug}`)}
    >
      {/* Background Image */}
      <img
        src={project.image}
        alt={project.title}
        className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
      />

      {/* Gradient Overlay (appears on hover) */}
      <div
        className="absolute inset-0 transition-opacity duration-300"
        style={{
          background: project.bandGradient,
          opacity: isHovered ? 0.95 : 0,
        }}
      />

      {/* Card Content (appears on hover) */}
      <div
        className="absolute inset-0 flex flex-col justify-between p-4 transition-opacity duration-300"
        style={{
          opacity: isHovered ? 1 : 0,
        }}
      >
        {/* Top: Tags */}
        <div className="flex flex-wrap gap-2">
          <span className="rounded-full border border-white/30 bg-white/20 px-3 py-1 text-[10px] font-semibold tracking-wider text-white uppercase backdrop-blur-sm">
            {project.industryTag}
          </span>
          <span className="rounded-full border border-white/30 bg-white/20 px-3 py-1 text-[10px] font-semibold tracking-wider text-white uppercase backdrop-blur-sm">
            {project.techTag}
          </span>
        </div>

        {/* Bottom: Title and description */}
        <div>
          <h3 className="font-heading mb-1 line-clamp-1 text-sm font-bold text-white">
            {project.title}
          </h3>
          <p className="mb-2 line-clamp-2 text-xs text-white/80">{project.description}</p>
          <p className="text-[10px] font-semibold text-white">{project.metrics}</p>
        </div>
      </div>

      {/* Default State: Show title (visible when not hovered) */}
      <div
        className="absolute right-0 bottom-0 left-0 p-3 transition-transform duration-300"
        style={{
          transform: isHovered ? "translateY(100%)" : "translateY(0)",
        }}
      >
        <div className="rounded-lg bg-black/60 px-3 py-2 backdrop-blur-sm">
          <h3 className="font-heading truncate text-sm font-semibold text-white">
            {project.title}
          </h3>
        </div>
      </div>
    </motion.div>
  )
}

export function PortfolioTimeline() {
  const data = [
    {
      title: "Intelligent Voice Agents",
      content: (
        <div>
          <p className="mb-8 text-xs font-normal text-neutral-800 md:text-sm dark:text-neutral-200">
            Next-generation intelligent voice agents that handle customer interactions 24/7. From
            inbound sales calls to appointment booking, our agents deliver human-like conversations
            at scale.
          </p>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {projects
              .filter(
                (p) => p.techTag === "Voice Agents" || p.techTag === "Intelligent Voice Agents"
              )
              .map((project) => (
                <ProjectCardImage key={project.slug} project={project} />
              ))}
          </div>
        </div>
      ),
    },
    {
      title: "AI Sales Automation",
      content: (
        <div>
          <p className="mb-8 text-xs font-normal text-neutral-800 md:text-sm dark:text-neutral-200">
            Transforming business operations with intelligent automation solutions. From HR
            screening to sales prospecting, our AI agents handle complex tasks autonomously.
          </p>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {projects
              .filter((p) => p.techTag === "AI Sales Automation")
              .map((project) => (
                <ProjectCardImage key={project.slug} project={project} />
              ))}
          </div>
        </div>
      ),
    },
    {
      title: "Process Automation",
      content: (
        <div>
          <p className="mb-8 text-xs font-normal text-neutral-800 md:text-sm dark:text-neutral-200">
            Streamlining operations with intelligent automation. From client onboarding to
            multi-channel outreach, we build systems that scale.
          </p>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {projects
              .filter((p) => p.techTag === "Process Automation")
              .map((project) => (
                <ProjectCardImage key={project.slug} project={project} />
              ))}
          </div>
        </div>
      ),
    },
    {
      title: "AI Platforms",
      content: (
        <div>
          <p className="mb-8 text-xs font-normal text-neutral-800 md:text-sm dark:text-neutral-200">
            Advanced AI platforms for insights and analytics. We build systems that understand your
            data and surface actionable intelligence.
          </p>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {projects
              .filter((p) => p.techTag === "AI Platform")
              .map((project) => (
                <ProjectCardImage key={project.slug} project={project} />
              ))}
          </div>
        </div>
      ),
    },
  ]

  return (
    <div className="min-h-screen w-full bg-white dark:bg-neutral-950">
      <Timeline data={data} />
    </div>
  )
}
