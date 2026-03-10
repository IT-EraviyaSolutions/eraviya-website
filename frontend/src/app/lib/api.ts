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
      "claims-platform": {
        id: "1",
        slug: "claims-platform",
        title: "Automated Claims Intelligence Platform",
        industry: "Insurance",
        tech_category: "AI Automation",
        band_gradient: "linear-gradient(135deg, #0d1f5c, #0099D9)",
        description:
          "End-to-end AI platform triaging insurance claims, extracting key data, routing to adjusters — reducing processing time by 73%.",
        challenge:
          "A major regional insurance provider was manually processing 12,000+ claims per month across a team of 40 adjusters. The process was slow, error-prone, and impossible to scale.",
        solution:
          "We designed and deployed an end-to-end AI claims intelligence platform that automatically ingests incoming claims via email, portal, and API.",
        status: "published",
        metrics: [
          { number: "73%", label: "Faster Processing" },
          { number: "12k+", label: "Claims/Month" },
          { number: "99.9%", label: "Uptime" },
        ],
        results: [
          { number: "73%", label: "Faster Processing" },
          { number: "$650K", label: "Annual Savings" },
          { number: "12k+", label: "Monthly Capacity" },
        ],
        tech_stack: [
          "Python",
          "TensorFlow",
          "AWS Lambda",
          "PostgreSQL",
          "React",
          "REST APIs",
          "OpenAI",
        ],
        features: [
          {
            icon_name: "Download",
            title: "Automated Ingestion",
            description: "Multi-channel claim intake",
          },
          {
            icon_name: "Brain",
            title: "AI Data Extraction",
            description: "NLP-powered data parsing",
          },
          {
            icon_name: "GitBranch",
            title: "Smart Routing",
            description: "Intelligent adjuster assignment",
          },
          {
            icon_name: "ShieldAlert",
            title: "Anomaly Detection",
            description: "Fraud pattern recognition",
          },
        ],
        timeline: [
          { phase: "Discovery", duration: "Week 1–2" },
          { phase: "Design", duration: "Week 3–4" },
          { phase: "Build", duration: "Week 5–12" },
          { phase: "Deploy", duration: "Week 13–14" },
        ],
      },
    }
    return mockData[slug] || mockData["claims-platform"] || null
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
