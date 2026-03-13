import { Link } from "react-router-dom"
import { Plus, Search, Edit, Trash2 } from "lucide-react"
import { useState } from "react"

// TODO: Replace with actual API calls
const mockProjects = [
  {
    id: "1",
    title: "Guerilla Fi Automation",
    slug: "guerilla-fi",
    industry: "Sales & Marketing",
    tech_category: "Process Automation",
    status: "published",
    created_at: "2025-01-15",
  },
  {
    id: "2",
    title: "Conexus AI",
    slug: "conexus-ai",
    industry: "Sales & Marketing",
    tech_category: "AI Automation",
    status: "published",
    created_at: "2025-06-01",
  },
  {
    id: "3",
    title: "ResRank AI",
    slug: "resrank-ai",
    industry: "Human Resource",
    tech_category: "AI Automation",
    status: "published",
    created_at: "2025-05-01",
  },
  {
    id: "4",
    title: "Fruit Punch AI",
    slug: "fruit-punch-ai",
    industry: "E-Commerce",
    tech_category: "Voice Agents",
    status: "published",
    created_at: "2025-04-01",
  },
  {
    id: "5",
    title: "Ohshi Analytic",
    slug: "ohshi-analytic",
    industry: "Sales & Marketing",
    tech_category: "AI Platform",
    status: "published",
    created_at: "2025-07-01",
  },
  {
    id: "6",
    title: "Prediction Bot",
    slug: "prediction-bot",
    industry: "Sales & Marketing",
    tech_category: "AI Automation",
    status: "published",
    created_at: "2025-05-01",
  },
  {
    id: "7",
    title: "Sunflower Medicine & Ultimate Insurance",
    slug: "sunflower-ultimate-insurance",
    industry: "Sales & Marketing",
    tech_category: "Voice Agents",
    status: "published",
    created_at: "2026-02-01",
  },
  {
    id: "8",
    title: "AI Call Evaluator",
    slug: "ai-call-evaluator",
    industry: "Sales & Marketing",
    tech_category: "AI Platform",
    status: "published",
    created_at: "2026-02-15",
  },
  {
    id: "9",
    title: "David - Reply.io",
    slug: "reply-io",
    industry: "Sales & Marketing",
    tech_category: "Process Automation",
    status: "published",
    created_at: "2026-03-01",
  },
  {
    id: "10",
    title: "Multi-Channel Sales Agent",
    slug: "multi-channel-sales-agent",
    industry: "Sales & Marketing",
    tech_category: "Voice Agents",
    status: "published",
    created_at: "2026-03-01",
  },
  {
    id: "11",
    title: "Builder Buddy",
    slug: "builder-buddy",
    industry: "Sales & Marketing",
    tech_category: "AI Automation",
    status: "published",
    created_at: "2026-03-06",
  },
]

const industryColors: Record<string, string> = {
  "Sales & Marketing": "bg-blue-100 text-blue-700",
  "Human Resource": "bg-green-100 text-green-700",
  "E-Commerce": "bg-purple-100 text-purple-700",
  Insurance: "bg-blue-100 text-blue-700",
  Healthcare: "bg-green-100 text-green-700",
  "Solar Energy": "bg-yellow-100 text-yellow-700",
  "Medical Services": "bg-pink-100 text-pink-700",
  "Tactical Defense": "bg-gray-100 text-gray-700",
}

export function AdminPortfolioListPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [projects] = useState(mockProjects)

  const filteredProjects = searchQuery.trim()
    ? projects.filter(
        (project) =>
          project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          project.industry.toLowerCase().includes(searchQuery.toLowerCase()) ||
          project.tech_category.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : projects

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-heading text-2xl font-bold text-gray-900">Portfolio Projects</h1>
          <p className="mt-1 text-sm text-gray-600">
            Manage your portfolio case studies and projects
          </p>
        </div>
        <Link
          to="/admin/portfolio/new"
          className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-[#0099D9] to-[#1B2A6B] px-4 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90"
        >
          <Plus className="h-4 w-4" />
          New Project
        </Link>
      </div>

      {/* Search Bar */}
      <div className="relative">
        <Search className="absolute top-1/2 left-3 h-5 w-5 -translate-y-1/2 text-gray-400" />
        <input
          type="text"
          placeholder="Search projects by title, industry, or tech..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full rounded-lg border border-gray-300 py-2.5 pr-4 pl-10 text-gray-900 placeholder:text-gray-400 focus:border-[#0099D9] focus:ring-1 focus:ring-[#0099D9] focus:outline-none"
        />
      </div>

      {/* Projects Table */}
      <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-semibold tracking-wider text-gray-600 uppercase">
                  Project
                </th>
                <th className="px-6 py-3 text-left text-xs font-semibold tracking-wider text-gray-600 uppercase">
                  Industry
                </th>
                <th className="px-6 py-3 text-left text-xs font-semibold tracking-wider text-gray-600 uppercase">
                  Tech Category
                </th>
                <th className="px-6 py-3 text-left text-xs font-semibold tracking-wider text-gray-600 uppercase">
                  Status
                </th>
                <th className="px-6 py-3 text-right text-xs font-semibold tracking-wider text-gray-600 uppercase">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {filteredProjects.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-6 py-12 text-center text-sm text-gray-500">
                    No projects found.{" "}
                    <Link to="/admin/portfolio/new" className="text-[#0099D9] hover:underline">
                      Create your first project
                    </Link>
                  </td>
                </tr>
              ) : (
                filteredProjects.map((project) => (
                  <tr key={project.id} className="transition-colors hover:bg-gray-50">
                    <td className="px-6 py-4">
                      <div className="flex flex-col">
                        <span className="font-medium text-gray-900">{project.title}</span>
                        <span className="text-xs text-gray-500">/portfolio/{project.slug}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium ${
                          industryColors[project.industry] || "bg-gray-100 text-gray-700"
                        }`}
                      >
                        {project.industry}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span className="inline-flex rounded-lg bg-gray-100 px-2.5 py-0.5 text-xs font-medium text-gray-700">
                        {project.tech_category}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium ${
                          project.status === "published"
                            ? "bg-green-100 text-green-700"
                            : "bg-gray-100 text-gray-700"
                        }`}
                      >
                        {project.status}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center justify-end gap-2">
                        <Link
                          to={`/admin/portfolio/${project.id}/edit`}
                          className="rounded-lg p-2 text-gray-400 transition-colors hover:bg-gray-100 hover:text-gray-700"
                          title="Edit"
                        >
                          <Edit className="h-4 w-4" />
                        </Link>
                        <button
                          onClick={() => {
                            // TODO: Implement delete functionality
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
          Showing <span className="font-medium text-gray-900">{filteredProjects.length}</span> of{" "}
          <span className="font-medium text-gray-900">{projects.length}</span> projects
        </p>
        {/* TODO: Add pagination */}
      </div>
    </div>
  )
}
