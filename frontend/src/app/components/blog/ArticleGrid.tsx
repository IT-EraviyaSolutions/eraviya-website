import { motion } from "motion/react"
import { useState } from "react"
import { useNavigate } from "react-router-dom"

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
  },
  {
    slug: "voice-agents-scale",
    category: "Engineering",
    band: "linear-gradient(135deg,#0a2440,#1B6FA8)",
    title: "Building Voice Agents That Actually Work at Scale",
    excerpt: "The technical architecture behind production-grade AI voice systems.",
    date: "Nov 2024",
    readTime: "12 min",
  },
  {
    slug: "claims-73-percent",
    category: "Case Studies",
    band: "linear-gradient(135deg,#0d1f5c,#0099D9)",
    title: "How We Cut Insurance Claims Processing by 73%",
    excerpt: "A deep-dive into the architecture, challenges, and results.",
    date: "Nov 2024",
    readTime: "10 min",
  },
  {
    slug: "ai-healthcare-2025",
    category: "Industry Insights",
    band: "linear-gradient(135deg,#1B2A6B,#1B6FA8)",
    title: "AI in Healthcare: What's Real vs. Hype in 2025",
    excerpt: "Separating the deployable from the demo — a practitioner's guide.",
    date: "Oct 2024",
    readTime: "9 min",
  },
  {
    slug: "n8n-vs-custom",
    category: "Engineering",
    band: "linear-gradient(135deg,#0a1628,#0099D9)",
    title: "Why We Chose n8n Over Custom Automation Pipelines",
    excerpt: "Trade-offs, gotchas, and when it makes sense for enterprise workflows.",
    date: "Oct 2024",
    readTime: "7 min",
  },
  {
    slug: "ai-pilot-anatomy",
    category: "AI Strategy",
    band: "linear-gradient(135deg,#0d2150,#00C4FF)",
    title: "The Anatomy of a Successful AI Pilot",
    excerpt: "Scope, success metrics, stakeholder alignment — the framework we use every time.",
    date: "Sep 2024",
    readTime: "6 min",
  },
]

function ArticleCard({ article }: { article: (typeof articles)[0] }) {
  const [isHovered, setIsHovered] = useState(false)
  const navigate = useNavigate()

  return (
    <motion.div
      className="bg-background hover:border-primary/[0.25] flex h-full cursor-pointer flex-col overflow-hidden rounded-[20px] border shadow-[0_2px_12px_rgba(27,42,107,0.05)] transition-all duration-[280ms] ease-out hover:shadow-[0_20px_56px_rgba(27,42,107,0.13)]"
      // Inline styles below required: JS-driven hover state with complex transitions
      onMouseEnter={(e) => {
        setIsHovered(true)
        const card = e.currentTarget
        const box = card.querySelector(".read-arrow-box") as HTMLElement
        const svg = card.querySelector(".read-arrow-svg") as SVGElement
        const readText = card.querySelector(".read-text") as HTMLElement
        if (box) {
          box.style.background = "#0099D9"
          box.style.borderColor = "#0099D9"
          box.style.transform = "translateX(3px)"
        }
        if (svg) (svg as any).style.stroke = "white"
        if (readText) readText.style.color = "#007BB5"
      }}
      onMouseLeave={(e) => {
        setIsHovered(false)
        const card = e.currentTarget
        const box = card.querySelector(".read-arrow-box") as HTMLElement
        const svg = card.querySelector(".read-arrow-svg") as SVGElement
        const readText = card.querySelector(".read-text") as HTMLElement
        if (box) {
          box.style.background = ""
          box.style.borderColor = ""
          box.style.transform = ""
        }
        if (svg) (svg as any).style.stroke = ""
        if (readText) readText.style.color = ""
      }}
      whileHover={{ y: -6 }}
      onClick={() => navigate(`/blog/${article.slug}`)}
    >
      {/* Image Band */}
      {/* Inline style required: dynamic gradient unique per article */}
      <div
        className="flex aspect-video w-full items-center justify-center"
        style={{ background: article.band }}
      >
        <svg width="80" height="60" viewBox="0 0 80 60" className="opacity-30">
          <rect x="10" y="20" width="60" height="30" fill="white" opacity={0.7} />
          <circle cx="40" cy="35" r="8" fill="white" opacity={0.5} />
        </svg>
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
          <div
            className="flex cursor-pointer items-center gap-2"
            onClick={(e) => {
              e.stopPropagation()
              navigate(`/blog/${article.slug}`)
            }}
          >
            <span className="read-text text-primary font-sans text-[12px] font-semibold transition-colors duration-[220ms] ease-out">
              Read
            </span>

            <div className="read-arrow-box bg-primary/[0.08] border-primary/[0.20] flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-[6px] border transition-all duration-[220ms] ease-out">
              <svg
                className="read-arrow-svg transition-[stroke] duration-[220ms]"
                width="10"
                height="10"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#0099D9"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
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
    <section className="bg-[rgba(255, 255, 255, 0.60)] px-[7%] py-[110px]">
      <div className="mx-auto grid max-w-[1280px] grid-cols-[repeat(auto-fit,minmax(340px,1fr))] items-stretch gap-6">
        {filteredArticles.map((article) => (
          <ArticleCard key={article.slug} article={article} />
        ))}
      </div>
    </section>
  )
}
