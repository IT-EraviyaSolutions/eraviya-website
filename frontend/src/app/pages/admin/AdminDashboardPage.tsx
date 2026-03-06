import { ArrowRight, Briefcase, FileText, MessageSquare, TrendingUp } from "lucide-react"
import { Link } from "react-router-dom"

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
  // TODO: Fetch actual stats from API
  const stats = [
    {
      title: "Total Blog Posts",
      value: "6",
      change: "+2 this month",
      icon: FileText,
      href: "/admin/blog",
      color: "bg-blue-500 text-blue-500",
    },
    {
      title: "Portfolio Projects",
      value: "6",
      change: "+1 this month",
      icon: Briefcase,
      href: "/admin/portfolio",
      color: "bg-purple-500 text-purple-500",
    },
    {
      title: "Contact Messages",
      value: "24",
      change: "+8 this week",
      icon: MessageSquare,
      href: "/admin/contact",
      color: "bg-green-500 text-green-500",
    },
  ]

  const recentActivity = [
    { type: "blog", title: "New blog post published", time: "2 hours ago" },
    { type: "contact", title: "New contact form submission", time: "5 hours ago" },
    { type: "portfolio", title: "Project updated", time: "1 day ago" },
    { type: "blog", title: "Blog post edited", time: "2 days ago" },
  ]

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
        {stats.map((stat) => (
          <StatCard key={stat.href} {...stat} />
        ))}
      </div>

      {/* Two column layout */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Recent Activity */}
        <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
          <h2 className="mb-4 text-lg font-semibold text-gray-900">Recent Activity</h2>
          <div className="space-y-4">
            {recentActivity.map((activity, idx) => (
              <div key={idx} className="flex items-start gap-3">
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
              <span className="text-sm font-semibold text-gray-900">6</span>
            </div>
            <div className="flex items-center justify-between border-t border-gray-100 pt-3 pb-3">
              <span className="text-sm text-gray-600">Draft Blog Posts</span>
              <span className="text-sm font-semibold text-gray-900">0</span>
            </div>
            <div className="flex items-center justify-between border-t border-gray-100 pt-3 pb-3">
              <span className="text-sm text-gray-600">Published Projects</span>
              <span className="text-sm font-semibold text-gray-900">6</span>
            </div>
            <div className="flex items-center justify-between border-t border-gray-100 pt-3">
              <span className="text-sm text-gray-600">Unread Messages</span>
              <span className="flex items-center gap-1.5 text-sm font-semibold text-gray-900">
                <span className="flex h-2 w-2 rounded-full bg-[#0099D9]" />5
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
