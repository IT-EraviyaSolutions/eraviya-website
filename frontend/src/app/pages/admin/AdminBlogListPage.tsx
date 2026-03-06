import { Link } from "react-router-dom"
import { Plus, Search, Edit, Trash2, Eye, EyeOff } from "lucide-react"
import { useState } from "react"

// TODO: Replace with actual API calls
const mockArticles = [
  {
    id: "1",
    title: "Why Most AI Projects Fail Before They Start",
    slug: "ai-projects-fail",
    category: "AI Strategy",
    status: "published",
    featured: true,
    published_at: "2024-12-01",
    read_time: "8 min",
  },
  {
    id: "2",
    title: "Building Voice Agents That Actually Work at Scale",
    slug: "voice-agents-scale",
    category: "Engineering",
    status: "published",
    featured: false,
    published_at: "2024-11-15",
    read_time: "12 min",
  },
  {
    id: "3",
    title: "How We Cut Insurance Claims Processing by 73%",
    slug: "claims-73-percent",
    category: "Case Studies",
    status: "published",
    featured: true,
    published_at: "2024-11-10",
    read_time: "10 min",
  },
  {
    id: "4",
    title: "AI in Healthcare: What's Real vs. Hype in 2025",
    slug: "ai-healthcare-2025",
    category: "Industry Insights",
    status: "published",
    featured: false,
    published_at: "2024-10-20",
    read_time: "9 min",
  },
  {
    id: "5",
    title: "Why We Chose n8n Over Custom Automation Pipelines",
    slug: "n8n-vs-custom",
    category: "Engineering",
    status: "published",
    featured: false,
    published_at: "2024-10-05",
    read_time: "7 min",
  },
  {
    id: "6",
    title: "The Anatomy of a Successful AI Pilot",
    slug: "ai-pilot-anatomy",
    category: "AI Strategy",
    status: "published",
    featured: false,
    published_at: "2024-09-15",
    read_time: "6 min",
  },
]

const categoryColors: Record<string, string> = {
  "AI Strategy": "bg-blue-100 text-blue-700",
  Engineering: "bg-purple-100 text-purple-700",
  "Case Studies": "bg-green-100 text-green-700",
  "Industry Insights": "bg-orange-100 text-orange-700",
}

export function AdminBlogListPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [articles] = useState(mockArticles)

  const filteredArticles = searchQuery.trim()
    ? articles.filter(
        (article) =>
          article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          article.category.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : articles

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-heading text-2xl font-bold text-gray-900">Blog Posts</h1>
          <p className="mt-1 text-sm text-gray-600">
            Manage your blog articles and content
          </p>
        </div>
        <Link
          to="/admin/blog/new"
          className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-[#0099D9] to-[#1B2A6B] px-4 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90"
        >
          <Plus className="h-4 w-4" />
          New Post
        </Link>
      </div>

      {/* Search Bar */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
        <input
          type="text"
          placeholder="Search articles by title or category..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full rounded-lg border border-gray-300 py-2.5 pl-10 pr-4 text-gray-900 placeholder:text-gray-400 focus:border-[#0099D9] focus:outline-none focus:ring-1 focus:ring-[#0099D9]"
        />
      </div>

      {/* Articles Table */}
      <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-600">
                  Title
                </th>
                <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-600">
                  Category
                </th>
                <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-600">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-600">
                  Published
                </th>
                <th className="px-6 py-3 text-right text-xs font-semibold uppercase tracking-wider text-gray-600">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {filteredArticles.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-6 py-12 text-center text-sm text-gray-500">
                    No articles found.{" "}
                    <Link to="/admin/blog/new" className="text-[#0099D9] hover:underline">
                      Create your first post
                    </Link>
                  </td>
                </tr>
              ) : (
                filteredArticles.map((article) => (
                  <tr key={article.id} className="transition-colors hover:bg-gray-50">
                    <td className="px-6 py-4">
                      <div className="flex items-start gap-3">
                        <div className="flex flex-1 flex-col">
                          <span className="font-medium text-gray-900">{article.title}</span>
                          <span className="text-xs text-gray-500">
                            /blog/{article.slug} · {article.read_time} read
                          </span>
                        </div>
                        {article.featured && (
                          <span className="flex rounded-full bg-amber-100 px-2 py-0.5 text-xs font-medium text-amber-700">
                            Featured
                          </span>
                        )}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium ${
                          categoryColors[article.category] || "bg-gray-100 text-gray-700"
                        }`}
                      >
                        {article.category}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium ${
                          article.status === "published"
                            ? "bg-green-100 text-green-700"
                            : "bg-gray-100 text-gray-700"
                        }`}
                      >
                        {article.status === "published" ? (
                          <Eye className="h-3 w-3" />
                        ) : (
                          <EyeOff className="h-3 w-3" />
                        )}
                        {article.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600">
                      {new Date(article.published_at).toLocaleDateString("en-US", {
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                      })}
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center justify-end gap-2">
                        <Link
                          to={`/admin/blog/${article.id}/edit`}
                          className="rounded-lg p-2 text-gray-400 transition-colors hover:bg-gray-100 hover:text-gray-700"
                          title="Edit"
                        >
                          <Edit className="h-4 w-4" />
                        </Link>
                        <button
                          onClick={() => {
                            // TODO: Implement delete
                            console.log("Delete article", article.id)
                          }}
                          className="rounded-lg p-2 text-gray-400 transition-colors hover:bg-red-50 hover:text-red-600"
                          title="Delete"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Pagination */}
      <div className="flex items-center justify-between">
        <p className="text-sm text-gray-600">
          Showing <span className="font-medium text-gray-900">{filteredArticles.length}</span> of{" "}
          <span className="font-medium text-gray-900">{articles.length}</span> articles
        </p>
        {/* TODO: Add pagination */}
      </div>
    </div>
  )
}
