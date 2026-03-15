import { ArrowRight, Briefcase, FileText, MessageSquare, TrendingUp } from "lucide-react"
import { Link } from "react-router-dom"
import { useState, useEffect } from "react"
import { dashboardApi, type DashboardStats, type RecentActivity } from "../../lib/api"

interface StatCardProps {
  title: string
  value: string | number
  change?: string
  icon: React.ComponentType<{ className?: string }>
  href: string
  color: string
}

function StatCard({ title, value, change, icon: Icon, href, color }: StatCardProps) {
  return (
    <Link
      to={href}
      className="group relative overflow-hidden rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition-all hover:shadow-md"
    >
      <div className="relative">
        <div className="mb-4 flex items-center justify-between">
          <div className={`rounded-lg p-2.5 ${color.replace("bg-", "bg-").replace("-500", "/10")}`}>
            <Icon className={`h-5 w-5 ${color.replace("bg-", "text-")}`} />
          </div>
          {change && (
            <span className="flex items-center text-xs font-medium text-green-600">
              <TrendingUp className="mr-1 h-3 w-3" />
              {change}
            </span>
          )}
        </div>

        <h3 className="mb-1 text-2xl font-bold text-gray-900">{value}</h3>
        <p className="text-sm text-gray-600">{title}</p>

        <div className="mt-4 flex items-center text-xs font-medium text-[#0099D9] opacity-0 transition-opacity group-hover:opacity-100">
          View all
          <ArrowRight className="ml-1 h-3 w-3" />
        </div>
      </div>
    </Link>
  )
}

export function AdminDashboardPage() {
  const [stats, setStats] = useState<DashboardStats | null>(null)
  const [recentActivity, setRecentActivity] = useState<RecentActivity[]>([])
  const [isLoading, setIsLoading] = useState(true)

  // TODO: Replace with actual API calls
  // API Endpoints: GET /api/v1/admin/dashboard/stats, GET /api/v1/admin/dashboard/activity
  useEffect(() => {
    async function loadDashboardData() {
      try {
        setIsLoading(true)
        const [statsData, activityData] = await Promise.all([
          dashboardApi.getStats(),
          dashboardApi.getRecentActivity(),
        ])
        setStats(statsData)
        setRecentActivity(activityData)
      } catch (err) {
        // Error is silently ignored - UI shows default values
      } finally {
        setIsLoading(false)
      }
    }
    loadDashboardData()
  }, [])

  // Loading state
  if (isLoading) {
    return (
      <div className="flex min-h-[400px] items-center justify-center">
        <div className="text-center">
          <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-solid border-[#0099D9] border-r-transparent motion-reduce:animate-[spin_1.5s_linear_infinite]" />
          <p className="mt-4 text-gray-600">Loading dashboard...</p>
        </div>
      </div>
    )
  }

  // Transform stats API response to stat cards format
  const statCards = stats
    ? [
        {
          title: "Total Blog Posts",
          value: stats.total_blog_posts,
          change: stats.blog_posts_change,
          icon: FileText,
          href: "/admin/blog",
          color: "bg-blue-500 text-blue-500",
        },
        {
          title: "Portfolio Projects",
          value: stats.portfolio_projects,
          change: stats.projects_change,
          icon: Briefcase,
          href: "/admin/portfolio",
          color: "bg-purple-500 text-purple-500",
        },
        {
          title: "Contact Messages",
          value: stats.contact_messages,
          change: stats.messages_change,
          icon: MessageSquare,
          href: "/admin/contact",
          color: "bg-green-500 text-green-500",
        },
      ]
    : []

  const quickActions = [
    { label: "New Blog Post", href: "/admin/blog/new", icon: FileText, color: "bg-blue-500" },
    { label: "New Project", href: "/admin/portfolio/new", icon: Briefcase, color: "bg-purple-500" },
  ]

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-heading text-2xl font-bold text-gray-900">Dashboard</h1>
          <p className="mt-1 text-sm text-gray-600">Welcome back! Here's what's happening.</p>
        </div>
        <div className="flex gap-3">
          {quickActions.map((action) => (
            <Link
              key={action.href}
              to={action.href}
              className="inline-flex items-center gap-2 rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50"
            >
              <action.icon className="h-4 w-4" />
              {action.label}
            </Link>
          ))}
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {statCards.map((stat) => (
          <StatCard key={stat.href} {...stat} />
        ))}
      </div>

      {/* Two column layout */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Recent Activity */}
        <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
          <h2 className="mb-4 text-lg font-semibold text-gray-900">Recent Activity</h2>
          <div className="space-y-4">
            {recentActivity.map((activity) => (
              <div key={activity.id} className="flex items-start gap-3">
                <div
                  className={`mt-0.5 flex h-2 w-2 rounded-full ${
                    activity.type === "blog"
                      ? "bg-blue-500"
                      : activity.type === "contact"
                        ? "bg-green-500"
                        : "bg-purple-500"
                  }`}
                />
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-900">{activity.title}</p>
                  <p className="text-xs text-gray-500">{activity.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Stats */}
        <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
          <h2 className="mb-4 text-lg font-semibold text-gray-900">Overview</h2>
          <div className="space-y-4">
            <div className="flex items-center justify-between pb-3">
              <span className="text-sm text-gray-600">Published Blog Posts</span>
              <span className="text-sm font-semibold text-gray-900">{stats?.total_blog_posts || "0"}</span>
            </div>
            <div className="flex items-center justify-between border-t border-gray-100 pt-3 pb-3">
              <span className="text-sm text-gray-600">Published Projects</span>
              <span className="text-sm font-semibold text-gray-900">{stats?.portfolio_projects || "0"}</span>
            </div>
            <div className="flex items-center justify-between border-t border-gray-100 pt-3">
              <span className="text-sm text-gray-600">Unread Messages</span>
              <span className="flex items-center gap-1.5 text-sm font-semibold text-gray-900">
                <span className="flex h-2 w-2 rounded-full bg-[#0099D9]" />
                {stats?.contact_messages || "0"}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
