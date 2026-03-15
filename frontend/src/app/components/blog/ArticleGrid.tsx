import { motion } from "motion/react"
import { useNavigate } from "react-router-dom"
import { ArrowRight } from "lucide-react"

// Blog images
import aiProjectsFailImage from "@/assets/images/blogs/ai-projects-fail.webp"
import voiceAgentsScaleImage from "@/assets/images/blogs/voice-agents-scale.webp"
import claims73PercentImage from "@/assets/images/blogs/claims-73-percen.webp"
import aiHealthcare2026Image from "@/assets/images/blogs/ai-healthcare-2026.webp"
import n8nVsCustomImage from "@/assets/images/blogs/n8n-vs-custom.webp"
import aiPilotAnatomyImage from "@/assets/images/blogs/ai-pilot-anatomy.webp"

interface ArticleGridProps {
  searchQuery?: string
}

const articles = [
  {
    slug: "ai-projects-fail",
    category: "AI Strategy",
    band: "linear-gradient(135deg,#0d2150,#0099D9)",
    title: "Why Most AI Projects Fail Before They Start",
    excerpt: "How to diagnose process maturity before investing in AI tooling.",
    date: "Dec 2024",
    readTime: "8 min",
    image: aiProjectsFailImage,
  },
  {
    slug: "voice-agents-scale",
    category: "Engineering",
    band: "linear-gradient(135deg,#0a2440,#1B6FA8)",
    title: "Building Voice Agents That Actually Work at Scale",
    excerpt: "The technical architecture behind production-grade AI voice systems.",
    date: "Nov 2024",
    readTime: "12 min",
    image: voiceAgentsScaleImage,
  },
  {
    slug: "claims-73-percent",
    category: "Case Studies",
    band: "linear-gradient(135deg,#0d1f5c,#0099D9)",
    title: "How We Cut Insurance Claims Processing by 73%",
    excerpt: "A deep-dive into the architecture, challenges, and results.",
    date: "Nov 2024",
    readTime: "10 min",
    image: claims73PercentImage,
  },
  {
    slug: "ai-healthcare-2026",
    category: "Industry Insights",
    band: "linear-gradient(135deg,#1B2A6B,#1B6FA8)",
    title: "AI in Healthcare: What's Real vs. Hype in 2026",
    excerpt: "Separating the deployable from the demo, a practitioner's guide.",
    date: "Oct 2024",
    readTime: "9 min",
    image: aiHealthcare2026Image,
  },
  {
    slug: "n8n-vs-custom",
    category: "Engineering",
    band: "linear-gradient(135deg,#0a1628,#0099D9)",
    title: "Why We Chose n8n Over Custom Automation Pipelines",
    excerpt: "Trade-offs, gotchas, and when it makes sense for enterprise workflows.",
    date: "Oct 2024",
    readTime: "7 min",
    image: n8nVsCustomImage,
  },
  {
    slug: "ai-pilot-anatomy",
    category: "AI Strategy",
    band: "linear-gradient(135deg,#0d2150,#00C4FF)",
    title: "The Anatomy of a Successful AI Pilot",
    excerpt: "Scope, success metrics, stakeholder alignment, the framework we use every time.",
    date: "Sep 2024",
    readTime: "6 min",
    image: aiPilotAnatomyImage,
  },
]

function ArticleCard({ article }: { article: (typeof articles)[0] }) {
  const navigate = useNavigate()

  return (
    <motion.div
      className="group bg-background hover:border-primary/[0.25] flex h-full cursor-pointer flex-col overflow-hidden rounded-[20px] border shadow-[0_2px_12px_rgba(27,42,107,0.05)] transition-all duration-[280ms] ease-out hover:shadow-[0_20px_56px_rgba(27,42,107,0.13)]"
      whileHover={{ y: -6 }}
      onClick={() => navigate(`/blog/${article.slug}`)}
    >
      {/* Image Band */}
      <div className="relative aspect-video w-full overflow-hidden">
        <img
          src={article.image}
          alt={article.title}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {/* Gradient overlay for consistency */}
        <div
          className="absolute inset-0 opacity-10"
          style={{ background: article.band }}
        />
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col px-6 py-5 pb-6">
        {/* Top Row */}
        <div className="mb-3 flex flex-shrink-0 flex-wrap gap-2">
          <span className="bg-primary/[0.08] border-primary/[0.20] text-primary rounded-[50px] border px-[14px] py-1 font-[Space_Grotesk,sans-serif] text-[10px] font-semibold tracking-[1.5px] uppercase">
            {article.category}
          </span>
          <span className="border-border text-muted-foreground rounded-[50px] border bg-[#F5F8FF] px-3 py-1 font-sans text-[11px] font-medium">
            {article.readTime} read
          </span>
        </div>

        {/* Title */}
        <h3 className="font-heading text-secondary mb-2 flex-shrink-0 text-[17px] leading-[1.3] font-bold">
          {article.title}
        </h3>

        {/* Excerpt */}
        <p className="text-muted-foreground line-clamp-2 flex-shrink-0 font-sans text-[13px] leading-[1.65] font-normal">
          {article.excerpt}
        </p>

        {/* Bottom Row */}
        <div className="border-border mt-auto flex items-center justify-between border-t pt-3.5">
          {/* Left — Author + Date */}
          <span className="text-muted-foreground font-sans text-[12px] font-normal">
            Eraviya Team · {article.date}
          </span>

          {/* Right — Read link + arrow box */}
          <div className="flex items-center gap-2 group-hover:translate-x-1 transition-transform duration-220 ease-out">
            <span className="text-primary font-sans text-[12px] font-semibold">
              Read
            </span>

            <div className="bg-primary/10 border-primary/25 flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-[6px] border transition-all duration-220 ease-out group-hover:bg-primary group-hover:border-primary">
              <ArrowRight className="h-3 w-3 text-primary transition-colors duration-220 ease-out group-hover:text-white" strokeWidth={2.5} />
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

export function ArticleGrid({ searchQuery = "" }: ArticleGridProps) {
  // Filter articles based on search query
  const filteredArticles = searchQuery.trim()
    ? articles.filter(
        (article) =>
          article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          article.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
          article.category.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : articles

  return (
    <section className="z-[1] bg-white/60 px-[7%] py-[110px]">
      <div className="mx-auto grid max-w-[1280px] grid-cols-[repeat(auto-fit,minmax(340px,1fr))] items-stretch gap-6">
        {filteredArticles.map((article) => (
          <ArticleCard key={article.slug} article={article} />
        ))}
      </div>
    </section>
  )
}
