import { ArrowLeft } from "lucide-react"
import { motion } from "motion/react"
import { Link, useParams } from "react-router-dom"
import { useState, useEffect } from "react"
import { CTABanner } from "../components/CTABanner"
import { blogApi, type BlogArticle } from "../lib/api"

export function BlogDetailPage() {
  const { slug } = useParams()
  const [article, setArticle] = useState<BlogArticle | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  // TODO: Replace with actual API call
  // API Endpoint: GET /api/v1/blog/articles/{slug}
  useEffect(() => {
    async function loadArticle() {
      try {
        setIsLoading(true)
        setError(null)
        const data = await blogApi.getArticleBySlug(slug || "")
        if (data) {
          setArticle(data)
        } else {
          setError("Article not found")
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to load article")
      } finally {
        setIsLoading(false)
      }
    }
    loadArticle()
  }, [slug])

  // Loading state
  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="text-center">
          <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-solid border-[#0099D9] border-r-transparent motion-reduce:animate-[spin_1.5s_linear_infinite]" />
          <p className="mt-4 text-gray-600">Loading article...</p>
        </div>
      </div>
    )
  }

  // Error state
  if (error || !article) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="text-center">
          <h1 className="font-heading text-2xl font-bold text-gray-900">Article Not Found</h1>
          <p className="mt-2 text-gray-600">{error || "The article you're looking for doesn't exist."}</p>
          <Link
            to="/blog"
            className="mt-6 inline-flex items-center gap-2 rounded-lg bg-[#0099D9] px-6 py-2.5 font-semibold text-white transition-opacity hover:opacity-90"
          >
            Back to Blog
          </Link>
        </div>
      </div>
    )
  }

  // Blog-specific gradient
  const blogGradient = "linear-gradient(135deg, #0d1f5c, #0099D9)"

  return (
    <>
      {/* Hero Section */}
      <section
        className="relative h-screen w-full overflow-hidden"
        style={{ background: blogGradient }}
      >
        {/* Content wrapper */}
        <div className="flex h-full flex-col justify-center px-3 pt-[104px] pb-12 sm:px-4 sm:pt-[116px] sm:pb-16 lg:px-[7%] lg:pt-[96px] lg:pb-24">
          <div className="w-full max-w-[600px]">
            {/* BACK BUTTON */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <Link
                to="/blog"
                className="mb-4 inline-flex w-fit cursor-pointer items-center gap-1.5 rounded-[10px] border border-white/[0.28] bg-white/[0.12] px-3 py-[8px] font-sans text-[13px] font-semibold text-white no-underline backdrop-blur-[8px] transition-all duration-[250ms] ease-out hover:-translate-x-[-4px] sm:mb-6 sm:gap-2 sm:px-5 sm:py-[10px] sm:text-[14px]"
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
                <ArrowLeft size={16} className="text-white" />
                <span className="hidden sm:inline">Back to Blog</span>
                <span className="sm:hidden">Back</span>
              </Link>
            </motion.div>

            {/* ARTICLE label */}
            <motion.p
              className="mb-2 font-[Space_Grotesk,sans-serif] text-[11px] font-semibold tracking-[2px] text-[#00C4FF] uppercase sm:mb-3 sm:text-[12px] sm:tracking-[4px]"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              ARTICLE
            </motion.p>

            {/* Title */}
            <motion.h1
              className="font-heading mb-3 text-[clamp(24px,8vw,44px)] leading-[1.15] font-extrabold text-white sm:mb-4 sm:text-[clamp(28px,5vw,52px)] sm:leading-[1.1]"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              {article.title}
            </motion.h1>

            {/* Tags */}
            <motion.div
              className="mb-4 flex flex-wrap gap-1.5 sm:mb-6 sm:gap-2"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5 }}
            >
              <span className="text-secondary rounded-[50px] bg-white px-2 py-0.5 font-[Space_Grotesk,sans-serif] text-[9px] font-semibold tracking-[1.5px] uppercase sm:px-[14px] sm:py-1 sm:text-[10px]">
                {article.category}
              </span>
              <span className="text-secondary rounded-[50px] bg-white px-2 py-0.5 font-[Space_Grotesk,sans-serif] text-[9px] font-semibold tracking-[1.5px] uppercase sm:px-[14px] sm:py-1 sm:text-[10px]">
                {article.read_time_minutes} min read
              </span>
            </motion.div>

            {/* Author & Date Info */}
            <motion.div
              className="flex flex-col gap-2 sm:flex-row sm:gap-3"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.6 }}
            >
              <div className="rounded-[12px] border border-white/[0.20] bg-white/[0.12] px-3 py-2 sm:min-w-[100px] sm:flex-1 sm:px-4 sm:py-3">
                <p className="font-heading mb-0.5 text-[clamp(14px,3vw,16px)] font-semibold text-white">
                  {article.author_name}
                </p>
                <p className="font-sans text-[11px] text-white/[0.70] sm:text-[12px]">Author</p>
              </div>
              <div className="rounded-[12px] border border-white/[0.20] bg-white/[0.12] px-3 py-2 sm:min-w-[100px] sm:flex-1 sm:px-4 sm:py-3">
                <p className="font-heading mb-0.5 text-[clamp(14px,3vw,16px)] font-semibold text-white">
                  {new Date(article.published_at).toLocaleDateString("en-US", { month: "long", year: "numeric" })}
                </p>
                <p className="font-sans text-[11px] text-white/[0.70] sm:text-[12px]">Published</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Article Body */}
      <section className="z-[1] bg-white/60 px-[7%] py-16">
        <div className="mx-auto max-w-[720px] bg-white">
          <h2
            style={{
              fontFamily: "Plus Jakarta Sans, sans-serif",
              fontSize: "28px",
              fontWeight: 700,
              color: "#1B2A6B",
              marginTop: "40px",
              marginBottom: "16px",
            }}
          >
            The Problem With Starting With Tools
          </h2>
          <p
            style={{
              fontFamily: "Inter, sans-serif",
              fontSize: "17px",
              color: "#0D1B3E",
              lineHeight: 1.85,
              marginBottom: "16px",
            }}
          >
            Most organizations approach AI backwards. They start by evaluating tools — comparing GPT
            models, testing automation platforms, demoing voice agents — before understanding
            whether their processes are ready for AI at all.
          </p>
          <p
            style={{
              fontFamily: "Inter, sans-serif",
              fontSize: "17px",
              color: "#0D1B3E",
              lineHeight: 1.85,
              marginBottom: "32px",
            }}
          >
            The result? AI projects that look promising in demos but fail spectacularly in
            production. Not because the AI wasn't good enough — but because it was applied to broken
            processes.
          </p>

          <blockquote
            style={{
              borderLeft: "3px solid #0099D9",
              paddingLeft: "24px",
              margin: "32px 0",
              fontFamily: "Inter, sans-serif",
              fontSize: "19px",
              fontStyle: "italic",
              color: "#1B2A6B",
            }}
          >
            "AI doesn't fix broken processes — it amplifies them."
          </blockquote>

          <h2
            style={{
              fontFamily: "Plus Jakarta Sans, sans-serif",
              fontSize: "28px",
              fontWeight: 700,
              color: "#1B2A6B",
              marginTop: "40px",
              marginBottom: "16px",
            }}
          >
            What Process Maturity Actually Means
          </h2>
          <p
            style={{
              fontFamily: "Inter, sans-serif",
              fontSize: "17px",
              color: "#0D1B3E",
              lineHeight: 1.85,
              marginBottom: "16px",
            }}
          >
            Before deploying AI, ask yourself: Is this process documented? Is it repeatable? Do we
            have clear success metrics? If the answer to any of these is no, AI will only create
            expensive chaos.
          </p>
        </div>
      </section>

      <CTABanner />
    </>
  )
}
