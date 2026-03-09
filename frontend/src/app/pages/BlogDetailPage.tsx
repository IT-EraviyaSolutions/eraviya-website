import { useParams, Link } from "react-router-dom"
import { CTABanner } from "../components/CTABanner"
import { ArrowLeft } from "lucide-react"
import { motion } from "motion/react"

export function BlogDetailPage() {
  const { slug } = useParams()

  const articleData: any = {
    "ai-projects-fail": {
      category: "AI Strategy",
      title: "Why Most AI Projects Fail Before They Start",
      excerpt: "How to diagnose process maturity before investing in AI tooling.",
      author: "Eraviya Team",
      date: "December 2024",
      readTime: "8 min",
    },
  }

  const article = articleData[slug || ""] || articleData["ai-projects-fail"]

  return (
    <>
      {/* Article Header */}
      <section
        className="min-h-screen px-[7%] pt-[108px] pb-20 md:pt-[120px] lg:pt-[92px]"
        style={{
          background: "#F5F8FF",
          backgroundImage:
            "radial-gradient(circle at 20% 50%, rgba(0,153,217,0.04) 0%, transparent 50%), radial-gradient(circle at 80% 20%, rgba(27,42,107,0.03) 0%, transparent 50%)",
          display: "flex",
          alignItems: "center",
        }}
      >
        <div className="mx-auto w-full max-w-[800px]">
          {/* Prominent Back Button */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <Link
              to="/blog"
              className="mb-6 inline-flex items-center transition-all duration-250"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                padding: "10px 20px",
                background: "#FFFFFF",
                border: "1.5px solid #E2E8F5",
                borderRadius: "10px",
                cursor: "pointer",
                textDecoration: "none",
                boxShadow: "0 2px 8px rgba(27, 42, 107, 0.08)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "#F5F8FF"
                e.currentTarget.style.borderColor = "#0099D9"
                e.currentTarget.style.transform = "translateX(-3px)"
                e.currentTarget.style.boxShadow = "0 4px 16px rgba(0, 153, 217, 0.15)"
                const icon = e.currentTarget.querySelector("svg")
                const text = e.currentTarget.querySelector("span")
                if (icon) (icon as HTMLElement).style.color = "#0099D9"
                if (text) (text as HTMLElement).style.color = "#0099D9"
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "#FFFFFF"
                e.currentTarget.style.borderColor = "#E2E8F5"
                e.currentTarget.style.transform = "translateX(0)"
                e.currentTarget.style.boxShadow = "0 2px 8px rgba(27, 42, 107, 0.08)"
                const icon = e.currentTarget.querySelector("svg")
                const text = e.currentTarget.querySelector("span")
                if (icon) (icon as HTMLElement).style.color = "#1B2A6B"
                if (text) (text as HTMLElement).style.color = "#1B2A6B"
              }}
            >
              <ArrowLeft
                style={{
                  width: "18px",
                  height: "18px",
                  color: "#1B2A6B",
                  transition: "color 250ms",
                }}
              />
              <span
                style={{
                  fontFamily: "Inter, sans-serif",
                  fontSize: "14px",
                  fontWeight: 600,
                  color: "#1B2A6B",
                  transition: "color 250ms",
                }}
              >
                Back to Blog
              </span>
            </Link>
          </motion.div>

          {/* Pills */}
          <motion.div
            className="mb-4 flex gap-2"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <span
              style={{
                background: "rgba(0, 153, 217, 0.10)",
                border: "1px solid rgba(0, 153, 217, 0.25)",
                color: "#0099D9",
                fontFamily: "Space Grotesk, sans-serif",
                fontSize: "10px",
                fontWeight: 600,
                padding: "4px 14px",
                borderRadius: "50px",
                textTransform: "uppercase",
                letterSpacing: "1.5px",
              }}
            >
              {article.category}
            </span>
            <span
              style={{
                background: "#F5F8FF",
                border: "1px solid #E2E8F5",
                color: "#6B7A99",
                fontFamily: "Inter, sans-serif",
                fontSize: "11px",
                fontWeight: 500,
                padding: "4px 12px",
                borderRadius: "50px",
              }}
            >
              {article.readTime} read
            </span>
          </motion.div>

          {/* Title */}
          <motion.h1
            style={{
              fontFamily: "Plus Jakarta Sans, sans-serif",
              fontSize: "clamp(36px, 5vw, 52px)",
              fontWeight: 800,
              color: "#1B2A6B",
              lineHeight: 1.1,
              marginBottom: "16px",
            }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
          >
            {article.title}
          </motion.h1>

          {/* Excerpt */}
          <motion.p
            style={{
              fontFamily: "Inter, sans-serif",
              fontSize: "20px",
              color: "#6B7A99",
              lineHeight: 1.6,
              marginBottom: "24px",
            }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.6 }}
          >
            {article.excerpt}
          </motion.p>

          {/* Author row */}
          <motion.div
            className="flex items-center gap-3"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.7 }}
          >
            <div
              style={{
                width: "36px",
                height: "36px",
                borderRadius: "50%",
                background: "linear-gradient(135deg, #0099D9, #1B2A6B)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "white",
                fontFamily: "Plus Jakarta Sans, sans-serif",
                fontSize: "14px",
                fontWeight: 800,
              }}
            >
              ET
            </div>
            <span
              style={{
                fontFamily: "Inter, sans-serif",
                fontSize: "14px",
                fontWeight: 500,
                color: "#1B2A6B",
              }}
            >
              {article.author}
            </span>
            <span style={{ color: "#6B7A99" }}>·</span>
            <span
              style={{
                fontFamily: "Inter, sans-serif",
                fontSize: "13px",
                color: "#6B7A99",
              }}
            >
              {article.date}
            </span>
          </motion.div>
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
