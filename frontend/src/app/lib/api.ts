/**
 * API Service Type Definitions and Stubs
 *
 * TODO: Replace these stub functions with actual API calls to backend
 * When the backend is ready, import and use the apiRequest helper from lib/auth.ts
 */

// ============================================================================
// BLOG API TYPES
// ============================================================================

export interface BlogArticle {
  id: string
  slug: string
  title: string
  excerpt: string
  content: string
  category: string
  author_name: string
  read_time_minutes: number
  featured: boolean
  status: "draft" | "published"
  cover_image_url?: string
  published_at: string
}

export interface BlogArticleResponse {
  data: BlogArticle
}

export interface BlogListResponse {
  data: BlogArticle[]
  total: number
}

// ============================================================================
// PORTFOLIO API TYPES
// ============================================================================

export interface PortfolioProject {
  id: string
  slug: string
  title: string
  industry: string
  tech_category: string
  band_gradient: string
  description: string
  challenge: string
  solution: string
  status: "draft" | "published"
  metrics: Array<{ number: string; label: string }>
  results: Array<{ number: string; label: string }>
  tech_stack: string[]
  features: Array<{
    icon_name: string
    title: string
    description: string
  }>
  timeline: Array<{ phase: string; duration: string }>
}

export interface PortfolioProjectResponse {
  data: PortfolioProject
}

export interface PortfolioListResponse {
  data: PortfolioProject[]
  total: number
}

// ============================================================================
// DASHBOARD API TYPES
// ============================================================================

export interface DashboardStats {
  total_blog_posts: number
  blog_posts_change: string
  portfolio_projects: number
  projects_change: string
  contact_messages: number
  messages_change: string
}

export interface RecentActivity {
  id: string
  type: "blog" | "portfolio" | "contact"
  title: string
  time: string
}

export interface DashboardResponse {
  stats: DashboardStats
  recent_activity: RecentActivity[]
}

// ============================================================================
// API STUB FUNCTIONS
// ============================================================================

/**
 * Blog API Stubs
 * TODO: Replace with actual API calls to /api/v1/blog/*
 */
export const blogApi = {
  /**
   * Fetch article by slug
   * TODO: GET /api/v1/blog/articles/{slug}
   */
  async getArticleBySlug(slug: string): Promise<BlogArticle | null> {
    // Mock implementation
    const mockData: Record<string, BlogArticle> = {
      "ai-projects-fail": {
        id: "1",
        slug: "ai-projects-fail",
        title: "Why Most AI Projects Fail Before They Start",
        excerpt: "How to diagnose process maturity before investing in AI tooling.",
        content: "",
        category: "AI Strategy",
        author_name: "Eraviya Team",
        read_time_minutes: 8,
        featured: true,
        status: "published",
        cover_image_url: "",
        published_at: "2024-12-01",
      },
    }
    return mockData[slug] || mockData["ai-projects-fail"] || null
  },

  /**
   * Fetch all published articles
   * TODO: GET /api/v1/blog/articles?status=published
   */
  async getArticles(): Promise<BlogArticle[]> {
    // TODO: Implement API call
    return []
  },
}

/**
 * Portfolio API Stubs
 * TODO: Replace with actual API calls to /api/v1/portfolio/*
 */
export const portfolioApi = {
  /**
   * Fetch project by slug
   * TODO: GET /api/v1/portfolio/projects/{slug}
   */
  async getProjectBySlug(slug: string): Promise<PortfolioProject | null> {
    // Mock implementation
    const mockData: Record<string, PortfolioProject> = {
      "guerilla-fi": {
        id: "1",
        slug: "guerilla-fi",
        title: "Guerilla Fi Automation",
        industry: "Sales & Marketing",
        tech_category: "Process Automation",
        band_gradient: "linear-gradient(135deg, #0d1f5c, #0099D9)",
        description:
          "GuerillaFi's onboarding system is a fully automated client delivery engine that orchestrates payment processing, contract signing, AI build deployment, and multi-platform ad campaign launches through synchronized workflows.",
        challenge:
          "GuerillaFi was scaling rapidly, offering AI-powered call automation + paid ads management to local service businesses. However, their onboarding process was a bottleneck: Manual chaos with payment received → someone manually sends welcome email → someone else creates Slack channels → another person builds Google Drive folders → builds started days later. Inconsistent naming: Client folders called different things across platforms (Drive vs Slack vs ClickUp vs Twilio). No visibility: Clients didn't know what was happening; internal team didn't know who owned what. Delayed launches: Builds took 14-21 days because tasks sat idle waiting for someone to notice. QA failures: Ads or AI went live without proper review, causing client complaints. Team burnout: Kasey (Ads Lead) and Daylon (AI Lead) were constantly chasing status updates. The core problem: There was no single source of truth, no automation, and no forcing function to keep builds moving.",
        solution:
          "We built a fully automated onboarding system that triggers parallel workflows the moment payment is received. The system orchestrates across GoHighLevel, ClickUp, Slack, and Google Drive with synchronized workflows. It builds telephony (Twilio/Retell), Google Ads, Meta Ads, and custom AI agents in parallel. Includes built-in QA gates and 7-day delay alerts to ensure every client goes live within one week. Zero manual tasks from payment to Slack/Drive/ClickUp creation with 100% naming consistency across all platforms.",
        status: "published",
        metrics: [
          { number: "67%", label: "Faster Launch" },
          { number: "7", label: "Days to Live" },
          { number: "100%", label: "Automated" },
        ],
        results: [
          { number: "67%", label: "Faster Time-to-Launch" },
          { number: "15+", label: "Hours/Week Saved" },
          { number: "10+", label: "Concurrent Clients" },
        ],
        tech_stack: ["N8N", "Tally", "GoHighLevel", "Twilio", "ClickUp", "Slack", "Google Drive"],
        features: [
          {
            icon_name: "Zap",
            title: "Payment Trigger",
            description: "Instant workflow activation on payment received",
          },
          {
            icon_name: "GitBranch",
            title: "Parallel Builds",
            description: "Simultaneous deployment across all platforms",
          },
          {
            icon_name: "ShieldAlert",
            title: "QA Gates",
            description: "Mandatory sign-off before live deployment",
          },
          {
            icon_name: "Users",
            title: "7-Day Alerts",
            description: "Automatic stalled build notifications",
          },
        ],
        timeline: [
          { phase: "Discovery", duration: "December 2025" },
          { phase: "Design", duration: "December 2025" },
          { phase: "Build", duration: "January 2026" },
          { phase: "Deploy", duration: "January 2026" },
        ],
      },
      "conexus-ai": {
        id: "2",
        slug: "conexus-ai",
        title: "Conexus AI",
        industry: "Sales & Marketing",
        tech_category: "AI Automation",
        band_gradient: "linear-gradient(135deg, #0a2440, #1B6FA8)",
        description:
          "Conexus is an Agentic AI platform that uses advanced sentiment analysis to identify high-intent buyers within target companies, analyzing public signals from LinkedIn, Reddit, Stack Overflow, and YouTube.",
        challenge:
          "Sales teams were spending hours manually scouring social platforms to find qualified leads, often missing the 'window of intent' where a buyer is actively seeking a solution. Manual prospecting was inefficient and resulted in missed opportunities.",
        solution:
          "Eraviya developed an automated lead generation engine that monitors cross-platform social signals. Using LLMs, the system filters noise from actual buying intent and automatically drafts hyper-personalized outreach messages based on the lead's specific social activity. The platform transitioned lead generation from a manual search process to an automated 'inbox-ready' system.",
        status: "published",
        metrics: [
          { number: "85%", label: "Less Prospecting Time" },
          { number: "3×", label: "Response Rate" },
          { number: "24/7", label: "Monitoring" },
        ],
        results: [
          { number: "85%", label: "Manual Time Saved" },
          { number: "3×", label: "Lead Response Rate" },
          { number: "Qualified", label: "Meeting Bookings" },
        ],
        tech_stack: ["Python", "FastAPI", "PostgreSQL", "OpenAI", "React", "AWS"],
        features: [
          {
            icon_name: "Brain",
            title: "Sentiment Analysis",
            description: "Advanced intent detection from social signals",
          },
          {
            icon_name: "Globe",
            title: "Multi-Platform Monitoring",
            description: "LinkedIn, Reddit, Stack Overflow, YouTube tracking",
          },
          {
            icon_name: "Cpu",
            title: "LLM-Powered Filtering",
            description: "Distinguishes noise from actual buying intent",
          },
          {
            icon_name: "Zap",
            title: "Personalized Outreach",
            description: "Hyper-personalized message generation",
          },
        ],
        timeline: [
          { phase: "Discovery", duration: "May 2025" },
          { phase: "Design", duration: "May 2025" },
          { phase: "Build", duration: "June 2025" },
          { phase: "Deploy", duration: "June 2025" },
        ],
      },
      "resrank-ai": {
        id: "3",
        slug: "resrank-ai",
        title: "ResRank AI",
        industry: "Human Resource",
        tech_category: "AI Automation",
        band_gradient: "linear-gradient(135deg, #0d2150, #0099D9)",
        description:
          "ResRank is an AI-powered assistant that helps HR professionals and staffing agencies match job descriptions with the most suitable candidates, rapidly analyzing millions of resumes to deliver ranked recommendations.",
        challenge:
          "HR departments were overwhelmed by high volumes of applications, leading to 'resume fatigue' and top-tier candidates being overlooked due to slow manual screening processes. Finding the right candidate from thousands of resumes was time-consuming and error-prone.",
        solution:
          "We built a RAG-based (Retrieval-Augmented Generation) ranking system using Pinecone and LangChain. The AI understands the semantic context of a job description—beyond just keywords—and matches it against candidate experience, skills, and potential 'culture fit' indicators. Recruiters can now identify the top 5% of candidates within seconds.",
        status: "published",
        metrics: [
          { number: "90%", label: "Faster Screening" },
          { number: "40%", label: "Better Hire Ratio" },
          { number: "Top 5%", label: "Candidate Accuracy" },
        ],
        results: [
          { number: "90%", label: "Time-to-Screen Reduced" },
          { number: "40%", label: "Interview-to-Hire Improvement" },
          { number: "Millions", label: "Resumes Analyzed" },
        ],
        tech_stack: ["Python", "FastAPI", "LangChain", "OpenAI", "Pinecone", "React", "AWS"],
        features: [
          {
            icon_name: "Database",
            title: "RAG-Based Ranking",
            description: "Retrieval-Augmented Generation system",
          },
          {
            icon_name: "Brain",
            title: "Semantic Understanding",
            description: "Beyond keyword matching to true context",
          },
          {
            icon_name: "TrendingUp",
            title: "Culture Fit Detection",
            description: "Analyzes potential cultural alignment",
          },
          {
            icon_name: "Users",
            title: "Top 5% Selection",
            description: "Identifies best candidates instantly",
          },
        ],
        timeline: [
          { phase: "Discovery", duration: "April 2025" },
          { phase: "Design", duration: "May 2025" },
          { phase: "Build", duration: "May 2025" },
          { phase: "Deploy", duration: "May 2025" },
        ],
      },
      "fruit-punch-ai": {
        id: "4",
        slug: "fruit-punch-ai",
        title: "Fruit Punch AI",
        industry: "E-Commerce",
        tech_category: "Intelligent Voice Agents",
        band_gradient: "linear-gradient(135deg, #1B2A6B, #1B6FA8)",
        description:
          "FruitPunch is an AI-powered SaaS platform designed to automate customer interactions across social media platforms like Facebook and Instagram, delivering instant, brand-aligned responses, booking meetings, and placing orders without human intervention.",
        challenge:
          "E-commerce brands lose up to 40% of potential social media sales because they cannot respond to comments or DMs instantly outside of business hours. Manual social media management was labor-intensive and resulted in lost sales opportunities due to delayed responses.",
        solution:
          "Eraviya built an 'Agentic' chatbot that integrates directly with Meta APIs. Unlike basic chatbots, FruitPunch uses NLP to understand context and sentiment, allowing it to handle complex queries, manage cart additions, and finalize bookings directly within the chat interface. Businesses achieved 24/7 sales coverage on social media.",
        status: "published",
        metrics: [
          { number: "100%", label: "Instant Response" },
          { number: "25%", label: "More Conversions" },
          { number: "24/7", label: "Coverage" },
        ],
        results: [
          { number: "100%", label: "Instant Response Rate" },
          { number: "25%", label: "Increase in Social Conversions" },
          { number: "Zero", label: "Headcount Increase Needed" },
        ],
        tech_stack: ["Python", "FastAPI", "MongoDB", "React", "AWS"],
        features: [
          {
            icon_name: "Cpu",
            title: "Context-Aware AI",
            description: "Understands sentiment and conversation context",
          },
          {
            icon_name: "Settings",
            title: "Meta API Integration",
            description: "Direct Facebook & Instagram integration",
          },
          {
            icon_name: "ShoppingCart",
            title: "In-Chat Purchasing",
            description: "Cart management and order completion",
          },
          {
            icon_name: "Calendar",
            title: "Meeting Booking",
            description: "Automated appointment scheduling",
          },
        ],
        timeline: [
          { phase: "Discovery", duration: "March 2025" },
          { phase: "Design", duration: "March 2025" },
          { phase: "Build", duration: "April 2025" },
          { phase: "Deploy", duration: "April 2025" },
        ],
      },
      "ohshi-analytic": {
        id: "5",
        slug: "ohshi-analytic",
        title: "Ohshi Analytic",
        industry: "Sales & Marketing",
        tech_category: "AI Platform",
        band_gradient: "linear-gradient(135deg, #0a1628, #1B2A6B)",
        description:
          "Ohshi is an AI-powered RAG platform that analyzes sales meetings, enabling leadership to ask questions about call summaries, deals, client concerns, and emerging trends to improve sales team performance.",
        challenge:
          "Sales managers were struggling to maintain quality control across hundreds of weekly discovery calls. Without a way to 'hear' every conversation, high-value insights regarding competitor mentions, customer objections, and successful closing patterns were being lost in unrecorded data. Coaching was based on gut-feeling rather than data.",
        solution:
          "Eraviya developed a sophisticated intelligence layer that integrates with communication tools to capture and transcribe sales meetings in real-time using Whisper AI. We implemented a custom NLP engine that performs 'topic mining' and 'sentiment tracking,' allowing the system to flag specific moments where a prospect showed high interest or hesitated due to pricing. Managers can now review a 30-minute call in 2 minutes.",
        status: "published",
        metrics: [
          { number: "50%", label: "Less Training Time" },
          { number: "15%", label: "Higher Win Rate" },
          { number: "2min", label: "Call Review Time" },
        ],
        results: [
          { number: "50%", label: "Reduction in Sales Training Time" },
          { number: "15%", label: "Increase in Team Win Rate" },
          { number: "Data-Driven", label: "Coaching Approach" },
        ],
        tech_stack: ["Python", "FastAPI", "LangChain", "OpenAI", "GoHighLevel", "Pinecone", "React", "AWS"],
        features: [
          {
            icon_name: "Mic",
            title: "Real-Time Transcription",
            description: "Whisper AI powered meeting capture",
          },
          {
            icon_name: "Brain",
            title: "Topic Mining",
            description: "Identifies key discussion themes",
          },
          {
            icon_name: "TrendingUp",
            title: "Sentiment Tracking",
            description: "Flags high-interest and hesitation moments",
          },
          {
            icon_name: "ShieldAlert",
            title: "Competitor Intelligence",
            description: "Tracks competitor mentions automatically",
          },
        ],
        timeline: [
          { phase: "Discovery", duration: "June 2025" },
          { phase: "Design", duration: "June 2025" },
          { phase: "Build", duration: "July 2025" },
          { phase: "Deploy", duration: "July 2025" },
        ],
      },
      "prediction-bot": {
        id: "6",
        slug: "prediction-bot",
        title: "Prediction Bot",
        industry: "Sales & Marketing",
        tech_category: "AI Automation",
        band_gradient: "linear-gradient(135deg, #0d1f5c, #00C4FF)",
        description:
          "PredictionBot is an intelligent Discord bot that integrates with Prediction Market APIs, enabling users to query the likelihood of real-world events via simple commands and delivering clean, interactive graphs directly within Discord.",
        challenge:
          "Communities interested in prediction markets (like Polymarket or Kalshi) previously had to leave their discussion platforms to check odds manually, leading to fragmented conversations and delayed insights. There was a need for a 'single source of truth' that could pull complex market data into a readable format for Discord users.",
        solution:
          "Eraviya developed a high-concurrency bot that interfaces with market APIs to fetch real-time probability data. We built a custom visualization engine that converts raw API data into clean, interactive trend graphs. The bot was optimized for low latency to ensure that as market odds shifted (e.g., during live political events or sports), the Discord community received updates within seconds.",
        status: "published",
        metrics: [
          { number: "<2s", label: "Response Time" },
          { number: "100%", label: "Uptime During Events" },
          { number: "Real-time", label: "Market Tracking" },
        ],
        results: [
          { number: "<2s", label: "Response Time During Events" },
          { number: "Interactive", label: "Graph Generation" },
          { number: "Increased", label: "Community Engagement" },
        ],
        tech_stack: ["Python", "Discord", "Node.js"],
        features: [
          {
            icon_name: "Zap",
            title: "Instant API Queries",
            description: "Real-time market data fetching",
          },
          {
            icon_name: "TrendingUp",
            title: "Interactive Graphs",
            description: "Clean probability trend visualization",
          },
          {
            icon_name: "Cpu",
            title: "Low Latency",
            description: "Optimized for high-concurrency events",
          },
          {
            icon_name: "ShieldAlert",
            title: "Reliable Updates",
            description: "100% uptime during high-traffic events",
          },
        ],
        timeline: [
          { phase: "Discovery", duration: "April 2025" },
          { phase: "Design", duration: "May 2025" },
          { phase: "Build", duration: "May 2025" },
          { phase: "Deploy", duration: "May 2025" },
        ],
      },
    }
    return mockData[slug] || null
  },

  /**
   * Fetch all published projects
   * TODO: GET /api/v1/portfolio/projects?status=published
   */
  async getProjects(): Promise<PortfolioProject[]> {
    // TODO: Implement API call
    return []
  },
}

/**
 * Dashboard API Stubs
 * TODO: Replace with actual API calls to /api/v1/admin/dashboard
 */
export const dashboardApi = {
  /**
   * Fetch dashboard statistics
   * TODO: GET /api/v1/admin/dashboard/stats
   */
  async getStats(): Promise<DashboardStats> {
    return {
      total_blog_posts: 6,
      blog_posts_change: "+2 this month",
      portfolio_projects: 6,
      projects_change: "+1 this month",
      contact_messages: 24,
      messages_change: "+8 this week",
    }
  },

  /**
   * Fetch recent activity
   * TODO: GET /api/v1/admin/dashboard/activity
   */
  async getRecentActivity(): Promise<RecentActivity[]> {
    return [
      { id: "1", type: "blog", title: "New blog post published", time: "2 hours ago" },
      { id: "2", type: "contact", title: "New contact form submission", time: "5 hours ago" },
      { id: "3", type: "portfolio", title: "Project updated", time: "1 day ago" },
      { id: "4", type: "blog", title: "Blog post edited", time: "2 days ago" },
    ]
  },
}
