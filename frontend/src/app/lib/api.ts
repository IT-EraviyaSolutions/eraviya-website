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
    // Mock implementation with full article content
    const mockData: Record<string, BlogArticle> = {
      "ai-projects-fail": {
        id: "1",
        slug: "ai-projects-fail",
        title: "Why Most AI Projects Fail Before They Start",
        excerpt: "How to diagnose process maturity before investing in AI tooling.",
        content: `
          <h2>The Problem With Starting With Tools</h2>
          <p>Most organizations approach AI backwards. They start by evaluating tools, comparing GPT models, testing automation platforms, and demoing voice agents, before understanding whether their processes are ready for AI at all.</p>
          <p>The result? AI projects that look promising in demos but fail spectacularly in production. Not because the AI wasn't good enough, but because it was applied to broken processes.</p>
          <blockquote>"AI doesn't fix broken processes, it amplifies them."</blockquote>
          <h2>What Process Maturity Actually Means</h2>
          <p>Before deploying AI, ask yourself: Is this process documented? Is it repeatable? Do we have clear success metrics? If the answer to any of these is no, AI will only create expensive chaos.</p>
          <p>At Eraviya, we've developed a Process Maturity Framework that evaluates readiness across five dimensions: documentation, repeatability, measurability, handoff clarity, and exception handling. Only when a process scores sufficiently high do we recommend AI automation.</p>
          <h2>The Right Way to Start</h2>
          <p>Start with the problem, not the tool. Map your current process. Identify the friction points. Calculate the ROI of improvement. Then, and only then, evaluate whether AI is the right solution.</p>
          <p>Sometimes the answer is a simple workflow change. Sometimes it's process reengineering. And sometimes, when the foundation is solid, AI can deliver transformative results.</p>
        `,
        category: "AI Strategy",
        author_name: "Eraviya Team",
        read_time_minutes: 8,
        featured: true,
        status: "published",
        cover_image_url: "",
        published_at: "2024-12-01",
      },
      "voice-agents-scale": {
        id: "2",
        slug: "voice-agents-scale",
        title: "Building Voice Agents That Actually Work at Scale",
        excerpt: "The technical architecture behind production-grade AI voice systems.",
        content: `
          <h2>The Voice Agent Architecture Gap</h2>
          <p>Most voice agent demos are impressive. They handle a single turn well, respond reasonably to a scripted set of queries, and seem ready for production. But when you send 1,000 calls their way, things break down fast.</p>
          <p>Latency spikes. Conversations lose context. Intent detection accuracy drops. The agent starts hallucinating features your product doesn't have. These aren't model limitations, they're architectural issues.</p>
          <h2>The Three-Layer Architecture</h2>
          <p>Production-grade voice agents need three distinct layers: a telephony layer for low-latency audio streaming, an orchestration layer for conversation state management, and an intelligence layer for intent and response generation.</p>
          <p>The telephony layer handles WebRTC or SIP connections, streaming audio in both directions with sub-200ms latency. This isn't where LLMs live, it's where raw audio becomes transcribed text and vice versa.</p>
          <h2>State Management at Scale</h2>
          <p>The biggest failure point we see is poor conversation state management. Each turn needs context: user identity, conversation history, business rules, pending actions, and exit conditions. Without robust state management, every call starts from zero.</p>
          <p>We use a combination of Redis for hot state and PostgreSQL for persistence, with state machines that define valid conversation paths. This lets us handle complex multi-turn conversations while maintaining the ability to hand off to human agents seamlessly.</p>
          <h2>When to Scale vs. When to Simplify</h2>
          <p>Not every voice agent needs enterprise-scale architecture. For simple FAQ bots, a single-function implementation works fine. But for transactional voice agents, those that handle bookings, purchases, or account changes, you need the full architecture from day one.</p>
        `,
        category: "Engineering",
        author_name: "Eraviya Team",
        read_time_minutes: 12,
        featured: false,
        status: "published",
        cover_image_url: "",
        published_at: "2024-11-15",
      },
      "claims-73-percent": {
        id: "3",
        slug: "claims-73-percent",
        title: "How We Cut Insurance Claims Processing by 73%",
        excerpt: "A deep-dive into the architecture, challenges, and results.",
        content: `
          <h2>The Baseline: Manual Chaos</h2>
          <p>Our client, a mid-sized insurance carrier, was processing 2,500 claims per month with a team of 12 adjusters. The average claim took 4.2 days from submission to decision, with customers complaining about lack of visibility and repeated requests for the same information.</p>
          <p>The process was entirely manual: emails to request documents, phone calls for clarifications, handwritten notes on physical files, and data entry into three separate systems. It was expensive, slow, and error-prone.</p>
          <h2>The Discovery Phase</h2>
          <p>We spent two weeks shadowing the claims team, mapping every step in their process. We identified 47 distinct handoffs, 8 systems that didn't talk to each other, and 3 approval bottlenecks that accounted for 60% of delays.</p>
          <p>Critically, we found that 80% of claims were straightforward, with the same documentation types, same decision rules, and same approval paths. These were prime candidates for automation. The complex 20% would still need human expertise, but even those could benefit from better orchestration.</p>
          <h2>The Solution Architecture</h2>
          <p>We built a three-tiered system: an intake layer that uses OCR and NLP to extract and classify claim data, an orchestration layer that routes claims to the appropriate workflow, and a decision layer that combines rules engines with AI recommendations.</p>
          <p>Simple claims flow through automatically with human spot-checks. Complex claims are augmented with AI assistance, including document summaries, inconsistency flags, and decision recommendations, but always require human approval.</p>
          <h2>The Results</h2>
          <p>Six months after launch: average claim processing time dropped from 4.2 days to 1.1 days (73% reduction). The same 12 adjusters now handle 6,800 claims per month, a 172% capacity increase. Customer satisfaction scores rose from 62% to 89%, with the biggest gain coming from transparency about claim status.</p>
          <blockquote>The lesson: start by understanding the process, then apply AI where it matters most.</blockquote>
        `,
        category: "Case Studies",
        author_name: "Eraviya Team",
        read_time_minutes: 10,
        featured: false,
        status: "published",
        cover_image_url: "",
        published_at: "2024-11-01",
      },
      "ai-healthcare-2026": {
        id: "4",
        slug: "ai-healthcare-2026",
        title: "AI in Healthcare: What's Real vs. Hype in 2026",
        excerpt: "Separating the deployable from the demo, a practitioner's guide.",
        content: `
          <h2>The Hype Cycle</h2>
          <p>Every healthcare conference in 2024 had an AI track. And every presentation promised revolutionary change: AI that diagnoses diseases better than doctors, AI that discovers drugs in weeks instead of years, AI that personalizes treatment at scale.</p>
          <p>Some of this is real. Much of it isn't. The gap between demo and deployment in healthcare is wider than in any other industry, and for good reason.</p>
          <h2>What's Actually Working</h2>
          <p>Three areas have proven genuinely deployable: medical documentation, imaging triage, and patient engagement.</p>
          <p><strong>Documentation:</strong> Ambient scribes that listen to patient visits and generate structured notes are reducing physician burnout while improving record completeness. The technology works because it's augmenting, not replacing, clinical judgment.</p>
          <p><strong>Imaging triage:</strong> AI flagging urgent cases for radiologist review is cutting diagnosis times for stroke, cancer, and trauma. The key is that AI doesn't diagnose, it prioritizes. The human still decides.</p>
          <p><strong>Patient engagement:</strong> Chatbots that handle appointment scheduling, medication reminders, and basic FAQ are improving access while reducing staff burden. The successes are narrowly scoped with clear handoff protocols.</p>
          <h2>What's Still Hype</h2>
          <p>AI diagnosis, treatment recommendation, and drug discovery are impressive in research settings but face massive deployment challenges: regulatory uncertainty, liability questions, data integration complexity, and validation requirements.</p>
          <blockquote>The difference between deployable and demoable in healthcare is often measured in years, not months.</blockquote>
          <h2>The Realistic Timeline</h2>
          <p>Expect incremental progress in 2026, not revolution. Documentation and engagement tools will mature. Imaging AI will expand beyond flagship hospitals. But autonomous diagnosis and AI-driven treatment plans remain 3-5 years out for mainstream deployment.</p>
        `,
        category: "Industry Insights",
        author_name: "Eraviya Team",
        read_time_minutes: 9,
        featured: false,
        status: "published",
        cover_image_url: "",
        published_at: "2024-10-20",
      },
      "n8n-vs-custom": {
        id: "5",
        slug: "n8n-vs-custom",
        title: "Why We Chose n8n Over Custom Automation Pipelines",
        excerpt: "Trade-offs, gotchas, and when it makes sense for enterprise workflows.",
        content: `
          <h2>The Build vs. Buy Decision</h2>
          <p>Every technical team faces this question repeatedly: do we build this automation ourselves or use a platform? For workflow automation specifically, the ecosystem has matured to the point where "buy" is often the right answer.</p>
          <p>Last year, we evaluated building custom Python automation scripts vs. adopting n8n (an open-source workflow automation platform). Here's our analysis and decision.</p>
          <h2>The Custom Build Appeal</h2>
          <p>Building custom automation gives you complete control. No limitations on logic, no dependency on a third-party platform, total flexibility in deployment. For one-off automations, custom scripts are often faster with no learning curve, just code.</p>
          <p>But as automation count grows, the hidden costs emerge: error handling, logging, monitoring, credential management, retry logic, rate limiting, and version control. Each custom script needs all of this infrastructure.</p>
          <h2>The n8n Advantage</h2>
          <p>n8n handles the boring infrastructure: retry logic, credential vault, execution logs, error handling, webhook management, and scheduling. It provides a visual editor that non-technical stakeholders can understand, which dramatically improves collaboration.</p>
          <p>Most importantly, n8n has 400+ integrations pre-built. Connecting to Salesforce, Slack, Google Sheets, or a dozen other services is configuration, not development.</p>
          <h2>The Gotchas</h2>
          <p>n8n isn't perfect. Complex business logic sometimes requires custom code nodes. The hosted version has pricing that scales with execution volume. Self-hosting requires infrastructure management you were trying to avoid.</p>
          <p>The workflow versioning story is weaker than git. Multi-environment management requires manual configuration. And debugging complex workflows can be challenging compared to stepping through code.</p>
          <h2>Our Decision Framework</h2>
          <p>We now default to n8n for any workflow that involves multiple external integrations or has business stakeholders who need visibility. We build custom only when: logic is highly algorithmic, performance requirements exceed platform capabilities, or the automation is a one-off internal tool.</p>
          <blockquote>The right tool depends on workflow complexity, team skills, and organizational maturity, not engineering purity.</blockquote>
        `,
        category: "Engineering",
        author_name: "Eraviya Team",
        read_time_minutes: 7,
        featured: false,
        status: "published",
        cover_image_url: "",
        published_at: "2024-10-05",
      },
      "ai-pilot-anatomy": {
        id: "6",
        slug: "ai-pilot-anatomy",
        title: "The Anatomy of a Successful AI Pilot",
        excerpt: "Scope, success metrics, stakeholder alignment, the framework we use every time.",
        content: `
          <h2>Why Pilots Fail</h2>
          <p>Most AI pilots fail for predictable reasons: scope creep, vague success criteria, insufficient data quality, or lack of stakeholder buy-in. The technology is rarely the problem, the pilot design is.</p>
          <p>After running dozens of AI pilots across industries, we've developed a framework that addresses these failure modes before they happen.</p>
          <h2>The 6-Question Framework</h2>
          <p><strong>1. What specific problem are we solving?</strong> Vague problems like "improve efficiency" doom pilots. Specific problems like "reduce customer service response time by 50%" create focus.</p>
          <p><strong>2. What does success look like?</strong> Quantitative metrics are mandatory. Response time, cost reduction, accuracy improvement, throughput increase. If you can't measure it, you can't claim success.</p>
          <p><strong>3. What's the baseline?</strong> You can't improve what you don't measure. Every pilot should start with 2-4 weeks of baseline measurement, capturing current performance before AI touches the process.</p>
          <p><strong>4. What data do we need?</strong> AI needs data. Is it available? Is it clean? Is it representative? Missing or low-quality data is the most common pilot-killer we encounter.</p>
          <p><strong>5. Who needs to approve?</strong> Identify stakeholders upfront. Legal, security, compliance, operations, finance. Get their requirements and sign-offs before building.</p>
          <p><strong>6. What happens after success?</strong> Pilot success without a path to production is worse than failure, as it wastes momentum. Define the scale-up path before starting.</p>
          <h2>The Timeline Reality</h2>
          <p>Proper pilots take 8-12 weeks: 2-4 weeks for baseline measurement and design, 4-6 weeks for development and testing, 2-4 weeks for live pilot and measurement. Anything shorter is likely skipping critical preparation.</p>
          <blockquote>The best pilots are scoped for learning, not just for success. Negative results are valuable if they're well-measured.</blockquote>
          <h2>The Go/No-Go Decision</h2>
          <p>At pilot end, you should have clear quantitative results and a qualitative assessment of organizational readiness. The decision to scale, modify, or cancel should be data-driven, not emotional.</p>
        `,
        category: "AI Strategy",
        author_name: "Eraviya Team",
        read_time_minutes: 6,
        featured: false,
        status: "published",
        cover_image_url: "",
        published_at: "2024-09-15",
      },
    }
    return mockData[slug] || null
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
          "We built a RAG-based (Retrieval-Augmented Generation) ranking system using Pinecone and LangChain. The AI understands the semantic context of a job description, beyond just keywords, and matches it against candidate experience, skills, and potential 'culture fit' indicators. Recruiters can now identify the top 5% of candidates within seconds.",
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
        tech_stack: [
          "Python",
          "FastAPI",
          "LangChain",
          "OpenAI",
          "GoHighLevel",
          "Pinecone",
          "React",
          "AWS",
        ],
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
      "sunflower-ultimate-insurance": {
        id: "7",
        slug: "sunflower-ultimate-insurance",
        title: "Sunflower Medicine & Ultimate Insurance",
        industry: "Sales & Marketing",
        tech_category: "Voice Agents",
        band_gradient: "linear-gradient(135deg, #1B2A6B, #0099D9)",
        description:
          "A dual AI agent system: Sunflower Family Medicine automates patient appointment bookings with doctor visits scheduled in advance, while Ultimate Insurance qualifies leads for insurance purchases and books appointments for interested prospects.",
        challenge:
          "The client was experiencing slow response times due to a high volume of leads. Previously, all leads were contacted manually, causing delays and missed opportunities. The medical practice needed efficient appointment scheduling, while the insurance service needed lead qualification and automated booking.",
        solution:
          "We built two automated AI voice agents using N8N and Retell AI. For Sunflower Medicine, the agent integrates with Advanced MD APIs to get book slots, block slots, get schedules, book/cancel/update appointments, and create/update patient records. For Ultimate Insurance, the agent uses a knowledge base (RAG via Retell AI) to handle objections and qualify leads before booking appointments. A daily refreshing token workflow generates new API tokens automatically.",
        status: "published",
        metrics: [
          { number: "Automated", label: "Appointment Booking" },
          { number: "RAG", label: "Lead Qualification" },
          { number: "24/7", label: "Availability" },
        ],
        results: [
          { number: "Zero", label: "Manual Booking Required" },
          { number: "Instant", label: "Lead Response" },
          { number: "All", label: "Objections Handled" },
        ],
        tech_stack: ["N8N", "Retell AI", "Advanced MD", "GoHighLevel"],
        features: [
          {
            icon_name: "Calendar",
            title: "Automated Booking",
            description: "Book, cancel, and update patient appointments",
          },
          {
            icon_name: "Database",
            title: "Patient Management",
            description: "Create and update patient records automatically",
          },
          {
            icon_name: "Brain",
            title: "Lead Qualification",
            description: "RAG-based knowledge base for handling objections",
          },
          {
            icon_name: "RefreshCw",
            title: "Token Management",
            description: "Daily refreshing token workflow for API security",
          },
        ],
        timeline: [
          { phase: "Discovery", duration: "January 2026" },
          { phase: "Build", duration: "February 2026" },
          { phase: "Deploy", duration: "March 2026" },
        ],
      },
      "ai-call-evaluator": {
        id: "8",
        slug: "ai-call-evaluator",
        title: "AI Call Evaluator",
        industry: "Sales & Marketing",
        tech_category: "AI Platform",
        band_gradient: "linear-gradient(135deg, #0a2440, #00C4FF)",
        description:
          "A full-stack AI call evaluation platform that automatically pulls call recordings from Retell AI, scores them using OpenAI via LangChain, and surfaces KPIs through a clean dashboard. Features multi-tenant support, real-time monitoring, and subscription-based billing.",
        challenge:
          "The client was struggling to efficiently evaluate agent calls, monitor performance across workspaces, detect performance issues in real time, and manage usage-based billing. All of this was handled manually without centralized visibility and automation.",
        solution:
          "We built a modular FastAPI backend with clean architecture (Routes → Interactors → Services → Database) and React frontend. The system integrates with Retell AI for call data, GoHighLevel for CRM sync, Stripe for subscription billing, and Gmail for alerts. Dockerized deployment on DigitalOcean ensures scalability.",
        status: "published",
        metrics: [
          { number: "Automated", label: "Call Scoring" },
          { number: "Multi-tenant", label: "Workspace Support" },
          { number: "Real-time", label: "Performance Alerts" },
        ],
        results: [
          { number: "100%", label: "Manual Review Eliminated" },
          { number: "Instant", label: "Error Detection" },
          { number: "Usage-Based", label: "Billing Accuracy" },
        ],
        tech_stack: [
          "FastAPI",
          "PostgreSQL",
          "React",
          "Docker",
          "Retell AI",
          "Stripe",
          "LangChain",
        ],
        features: [
          {
            icon_name: "Phone",
            title: "Retell Integration",
            description: "Pull call recordings and transcriptions automatically",
          },
          {
            icon_name: "Brain",
            title: "AI Scoring",
            description: "OpenAI-powered call evaluation via LangChain",
          },
          {
            icon_name: "CreditCard",
            title: "Stripe Billing",
            description: "Subscription and usage-based billing management",
          },
          {
            icon_name: "Bell",
            title: "Real-time Alerts",
            description: "Email notifications for errors and performance issues",
          },
        ],
        timeline: [
          { phase: "Discovery", duration: "February 2026" },
          { phase: "Design", duration: "February 2026" },
          { phase: "Build", duration: "March 2026" },
          { phase: "Deploy", duration: "March 2026" },
        ],
      },
      "reply-io": {
        id: "9",
        slug: "reply-io",
        title: "Reply.io",
        industry: "Sales & Marketing",
        tech_category: "Process Automation",
        band_gradient: "linear-gradient(135deg, #0d2150, #1B6FA8)",
        description:
          "An automated outreach system that helps businesses generate new customers through personalized emails, SMS, and AI-powered calls that sound like real humans. Capable of handling large contact lists (18,000+ leads) while maintaining smooth delivery and performance.",
        challenge:
          "Before this solution, the client was manually sending emails and making calls to generate leads, which was time-consuming and inefficient. They needed a way to scale outreach without losing the personal touch that makes outreach effective.",
        solution:
          "We built an automation workflow using N8N that orchestrates multi-channel outreach campaigns. The system integrates with GoHighLevel for CRM, Smartlead for email deliverability, and Retell AI for human-sounding voice calls. Using OpenAI GPT-4.1, the system generates personalized outreach that feels authentic while handling thousands of prospects simultaneously.",
        status: "published",
        metrics: [
          { number: "18,000+", label: "Leads Managed" },
          { number: "Multi-channel", label: "Outreach" },
          { number: "Human-like", label: "AI Voice Calls" },
        ],
        results: [
          { number: "100%", label: "Manual Outreach Replaced" },
          { number: "High", label: "Delivery Rate" },
          { number: "Scalable", label: "Contact Processing" },
        ],
        tech_stack: ["N8N", "GoHighLevel", "Smartlead", "Retell AI", "OpenAI GPT-4.1"],
        features: [
          {
            icon_name: "Mail",
            title: "Email Automation",
            description: "Personalized email campaigns at scale",
          },
          {
            icon_name: "MessageSquare",
            title: "SMS Outreach",
            description: "Automated text message sequences",
          },
          {
            icon_name: "Phone",
            title: "AI Voice Calls",
            description: "Human-sounding voice calls via Retell AI",
          },
          {
            icon_name: "Users",
            title: "Lead Management",
            description: "Handle thousands of prospects simultaneously",
          },
        ],
        timeline: [
          { phase: "Discovery", duration: "February 2026" },
          { phase: "Build", duration: "March 2026" },
          { phase: "Deploy", duration: "March 2026" },
        ],
      },
      "multi-channel-sales-agent": {
        id: "10",
        slug: "multi-channel-sales-agent",
        title: "Multi-Channel Sales Agent",
        industry: "Sales & Marketing",
        tech_category: "Voice Agents",
        band_gradient: "linear-gradient(135deg, #1B2A6B, #0099D9)",
        description:
          "AI-powered inbound voice agent that automatically answers calls, understands customer intent, and transfers to multiple sales representatives. Integrates with CRM and booking platforms for seamless workflows, reducing manual handling and standardizing the sales process.",
        challenge:
          "The client needed an inbound voice agent that could transfer calls to many sales reps efficiently. Additional projects included fixing errors in Sunflower APIs, getting sales approvals from site owners, and standardizing multi-channel agent operations.",
        solution:
          "We built a modular voice agent system using Retell AI and N8N with GoHighLevel and Mindbody API integrations. The agent handles real-time call transfer to 10+ sales reps based on customer input. OpenAI GPT-4.1 and GPT-5.2 models power the conversations. For the multi-channel agent, we implemented a centralized database for standardization across channels. API key-based authentication and secure webhook validation ensure security.",
        status: "published",
        metrics: [
          { number: "10+", label: "Sales Reps" },
          { number: "Real-time", label: "Call Transfer" },
          { number: "Standardized", label: "Sales Process" },
        ],
        results: [
          { number: "Zero", label: "Manual Intervention Needed" },
          { number: "Reduced", label: "Manual Handling" },
          { number: "Improved", label: "Response Speed" },
        ],
        tech_stack: ["Retell AI", "N8N", "GoHighLevel", "Mindbody API", "OpenAI GPT-4.1/5.2"],
        features: [
          {
            icon_name: "Phone",
            title: "Intelligent Routing",
            description: "Transfer calls to 10+ sales representatives",
          },
          {
            icon_name: "Calendar",
            title: "Booking Integration",
            description: "Seamless CRM and booking platform sync",
          },
          {
            icon_name: "Database",
            title: "Centralized Database",
            description: "Standardized data across all channels",
          },
          {
            icon_name: "Shield",
            title: "Secure Authentication",
            description: "API key-based auth and webhook validation",
          },
        ],
        timeline: [
          { phase: "Discovery", duration: "February 2026" },
          { phase: "Build", duration: "March 2026" },
          { phase: "Deploy", duration: "March 2026" },
        ],
      },
      "builder-buddy": {
        id: "11",
        slug: "builder-buddy",
        title: "Builder Buddy",
        industry: "Sales & Marketing",
        tech_category: "AI Automation",
        band_gradient: "linear-gradient(135deg, #0a1628, #00C4FF)",
        description:
          "A WhatsApp-based AI agent for construction workers that helps manage project budgets, track expenses, add/delete projects, and handle all project-related tasks. Reduced response time from 50 seconds to under 10 seconds by migrating from N8N to pure Python backend.",
        challenge:
          "The agent was taking 50 seconds on average to answer queries. The client wanted to reduce response time significantly. The previous N8N system used three different agents (Orchestrator, Transaction, Budget) making multiple tool calls, each adding latency. A template-based approach wouldn't work because users don't follow templates.",
        solution:
          "We migrated the entire project from N8N to a pure Python backend using LangChain and FastAPI. This eliminated the overhead of multiple N8N tool calls. By shifting to Python, we achieved dynamic conversation handling without templates while dramatically reducing latency. The project is hosted on AWS EC2 and uses OpenAI GPT-4o as the primary model with Gemini 3 Preview for extracting information from docs, images, and PDFs. PostgreSQL (Supabase) serves as the main database.",
        status: "published",
        metrics: [
          { number: "50s → 10s", label: "Response Time" },
          { number: "80%", label: "Latency Reduction" },
          { number: "Dynamic", label: "Conversation Handling" },
        ],
        results: [
          { number: "<10s", label: "Average Response Time" },
          { number: "100%", label: "Tool Calls Included" },
          { number: "Non-template", label: "Dynamic Interactions" },
        ],
        tech_stack: [
          "Python",
          "FastAPI",
          "LangChain",
          "OpenAI GPT-4o",
          "Gemini 3 Preview",
          "PostgreSQL",
          "WhatsApp",
        ],
        features: [
          {
            icon_name: "Wallet",
            title: "Budget Management",
            description: "Track and update construction project budgets",
          },
          {
            icon_name: "Receipt",
            title: "Expense Tracking",
            description: "Record and manage project expenses",
          },
          {
            icon_name: "FileText",
            title: "Document Processing",
            description: "Extract info from docs, images, and PDFs via Gemini",
          },
          {
            icon_name: "MessageSquare",
            title: "WhatsApp Native",
            description: "Conversational interface for construction workers",
          },
        ],
        timeline: [
          { phase: "Discovery", duration: "February 2026" },
          { phase: "Migration", duration: "March 2026" },
          { phase: "Deploy", duration: "March 2026" },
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
      portfolio_projects: 11,
      projects_change: "+5 this month",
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
