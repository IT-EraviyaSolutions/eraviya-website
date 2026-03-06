import { useState } from "react"
import { Search, Download, Eye, Trash2, Mail, ExternalLink } from "lucide-react"

// TODO: Replace with actual API calls
const mockSubmissions = [
  {
    id: "1",
    name: "John Smith",
    email: "john.smith@acme-corp.com",
    company: "Acme Corporation",
    service_interest: "AI-Powered Applications",
    budget: "75k-150k",
    message:
      "We're looking to automate our customer service with AI. Currently have a team of 15 support agents handling ~5000 tickets daily.",
    attachments: [],
    status: "new",
    ip_address: "192.168.1.1",
    created_at: "2024-12-10T10:30:00Z",
  },
  {
    id: "2",
    name: "Sarah Johnson",
    email: "sarah.j@techstartup.io",
    company: "TechStartup Inc",
    service_interest: "Process Automation",
    budget: "25k-75k",
    message:
      "Interested in automating our invoice processing workflow. We process about 200 invoices per month manually.",
    attachments: [{ filename: "requirements.pdf", size: "1.2 MB" }],
    status: "contacted",
    ip_address: "10.0.0.1",
    created_at: "2024-12-09T14:20:00Z",
  },
  {
    id: "3",
    name: "Michael Chen",
    email: "mchen@logistics-co.com",
    company: "Logistics Co",
    service_interest: "Custom SaaS Platform",
    budget: "150k+",
    message:
      "Need a custom platform for fleet management and route optimization. Have 50+ vehicles in our fleet.",
    attachments: [],
    status: "new",
    ip_address: "172.16.0.1",
    created_at: "2024-12-08T09:15:00Z",
  },
  {
    id: "4",
    name: "Emily Davis",
    email: "emily.d@healthcare.org",
    company: "Regional Healthcare",
    service_interest: "Intelligent Voice Agents",
    budget: "75k-150k",
    message: "Looking for voice AI for patient intake and appointment scheduling across 3 clinics.",
    attachments: [
      { filename: "current-workflow.pdf", size: "2.5 MB" },
      { filename: "requirements.docx", size: "850 KB" },
    ],
    status: "converted",
    ip_address: "192.168.100.1",
    created_at: "2024-12-05T16:45:00Z",
  },
  {
    id: "5",
    name: "Robert Wilson",
    email: "rwilson@manufacturing.net",
    company: "Precision Manufacturing",
    service_interest: "AI-Powered Applications",
    budget: "discuss",
    message: "Exploring AI for quality control and defect detection in our production line.",
    attachments: [],
    status: "new",
    ip_address: "10.20.30.1",
    created_at: "2024-12-04T11:00:00Z",
  },
]

const statusConfig = {
  new: { label: "New", color: "bg-blue-100 text-blue-700" },
  contacted: { label: "Contacted", color: "bg-yellow-100 text-yellow-700" },
  converted: { label: "Converted", color: "bg-green-100 text-green-700" },
  archived: { label: "Archived", color: "bg-gray-100 text-gray-700" },
}

const serviceLabels: Record<string, string> = {
  "AI-Powered Applications": "AI Apps",
  "Process Automation": "Automation",
  "Custom SaaS Platform": "SaaS",
  "Intelligent Voice Agents": "Voice AI",
  "Not Sure Yet": "Unsure",
}

const budgetLabels: Record<string, string> = {
  "under-25k": "< $25K",
  "25k-75k": "$25K–$75K",
  "75k-150k": "$75K–$150K",
  "150k+": "$150K+",
  discuss: "Discuss",
}

export function AdminContactSubmissionsPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [submissions] = useState(mockSubmissions)
  const [selectedSubmission, setSelectedSubmission] = useState<(typeof mockSubmissions)[0] | null>(
    null
  )
  const [filterStatus, setFilterStatus] = useState<string>("all")

  const filteredSubmissions = submissions.filter((submission) => {
    const matchesSearch =
      !searchQuery.trim() ||
      submission.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      submission.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      submission.company?.toLowerCase().includes(searchQuery.toLowerCase())

    const matchesStatus = filterStatus === "all" || submission.status === filterStatus

    return matchesSearch && matchesStatus
  })

  const stats = {
    total: submissions.length,
    new: submissions.filter((s) => s.status === "new").length,
    contacted: submissions.filter((s) => s.status === "contacted").length,
    converted: submissions.filter((s) => s.status === "converted").length,
  }

  const updateStatus = (id: string, newStatus: string) => {
    // TODO: Call actual API
    console.log("Update status:", id, newStatus)
  }

  const deleteSubmission = (id: string) => {
    // TODO: Call actual API
    if (confirm("Are you sure you want to delete this submission?")) {
      console.log("Delete submission:", id)
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="font-heading text-2xl font-bold text-gray-900">Contact Submissions</h1>
        <p className="mt-1 text-sm text-gray-600">Manage inquiries from your contact form</p>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
          <p className="text-xs font-medium tracking-wider text-gray-500 uppercase">Total</p>
          <p className="mt-2 text-2xl font-bold text-gray-900">{stats.total}</p>
        </div>
        <div className="rounded-xl border border-blue-200 bg-blue-50 p-4">
          <p className="text-xs font-medium tracking-wider text-blue-600 uppercase">New</p>
          <p className="mt-2 text-2xl font-bold text-blue-700">{stats.new}</p>
        </div>
        <div className="rounded-xl border border-yellow-200 bg-yellow-50 p-4">
          <p className="text-xs font-medium tracking-wider text-yellow-600 uppercase">Contacted</p>
          <p className="mt-2 text-2xl font-bold text-yellow-700">{stats.contacted}</p>
        </div>
        <div className="rounded-xl border border-green-200 bg-green-50 p-4">
          <p className="text-xs font-medium tracking-wider text-green-600 uppercase">Converted</p>
          <p className="mt-2 text-2xl font-bold text-green-700">{stats.converted}</p>
        </div>
      </div>

      {/* Search and Filter */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative max-w-md flex-1">
          <Search className="absolute top-1/2 left-3 h-5 w-5 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Search by name, email, or company..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full rounded-lg border border-gray-300 py-2.5 pr-4 pl-10 text-gray-900 placeholder:text-gray-400 focus:border-[#0099D9] focus:ring-1 focus:ring-[#0099D9] focus:outline-none"
          />
        </div>
        <div className="flex items-center gap-3">
          <label className="text-sm text-gray-600">Filter by status:</label>
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-900 focus:border-[#0099D9] focus:ring-1 focus:ring-[#0099D9] focus:outline-none"
          >
            <option value="all">All</option>
            <option value="new">New</option>
            <option value="contacted">Contacted</option>
            <option value="converted">Converted</option>
            <option value="archived">Archived</option>
          </select>
        </div>
      </div>

      {/* Submissions Table */}
      <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-semibold tracking-wider text-gray-600 uppercase">
                  Contact
                </th>
                <th className="px-6 py-3 text-left text-xs font-semibold tracking-wider text-gray-600 uppercase">
                  Service / Budget
                </th>
                <th className="px-6 py-3 text-left text-xs font-semibold tracking-wider text-gray-600 uppercase">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-semibold tracking-wider text-gray-600 uppercase">
                  Date
                </th>
                <th className="px-6 py-3 text-right text-xs font-semibold tracking-wider text-gray-600 uppercase">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {filteredSubmissions.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-6 py-12 text-center text-sm text-gray-500">
                    No submissions found.
                  </td>
                </tr>
              ) : (
                filteredSubmissions.map((submission) => {
                  const statusInfo = statusConfig[submission.status as keyof typeof statusConfig]
                  return (
                    <tr
                      key={submission.id}
                      className="cursor-pointer transition-colors hover:bg-gray-50"
                      onClick={() => setSelectedSubmission(submission)}
                    >
                      <td className="px-6 py-4">
                        <div className="flex flex-col">
                          <span className="font-medium text-gray-900">{submission.name}</span>
                          <span className="text-xs text-gray-500">{submission.email}</span>
                          {submission.company && (
                            <span className="text-xs text-gray-600">{submission.company}</span>
                          )}
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex flex-col gap-1">
                          <span className="inline-flex rounded-full bg-[#0099D9]/10 px-2.5 py-0.5 text-xs font-medium text-[#0099D9]">
                            {serviceLabels[submission.service_interest] ||
                              submission.service_interest}
                          </span>
                          {submission.budget && (
                            <span className="text-xs text-gray-500">
                              {budgetLabels[submission.budget] || submission.budget}
                            </span>
                          )}
                          {submission.attachments.length > 0 && (
                            <span className="text-xs text-gray-500">
                              📎 {submission.attachments.length} file
                              {submission.attachments.length > 1 ? "s" : ""}
                            </span>
                          )}
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <select
                          value={submission.status}
                          onClick={(e) => e.stopPropagation()}
                          onChange={(e) => updateStatus(submission.id, e.target.value)}
                          className={`rounded-full border-0 px-2.5 py-1 text-xs font-medium ${statusInfo.color}`}
                        >
                          <option value="new">New</option>
                          <option value="contacted">Contacted</option>
                          <option value="converted">Converted</option>
                          <option value="archived">Archived</option>
                        </select>
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-600">
                        {new Date(submission.created_at).toLocaleDateString("en-US", {
                          month: "short",
                          day: "numeric",
                          year: "numeric",
                        })}
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center justify-end gap-2">
                          <a
                            href={`mailto:${submission.email}`}
                            onClick={(e) => e.stopPropagation()}
                            className="rounded-lg p-2 text-gray-400 transition-colors hover:bg-gray-100 hover:text-gray-700"
                            title="Send email"
                          >
                            <Mail className="h-4 w-4" />
                          </a>
                          <button
                            onClick={(e) => {
                              e.stopPropagation()
                              deleteSubmission(submission.id)
                            }}
                            className="rounded-lg p-2 text-gray-400 transition-colors hover:bg-red-50 hover:text-red-600"
                            title="Delete"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  )
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Detail Modal */}
      {selectedSubmission && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
          onClick={() => setSelectedSubmission(null)}
        >
          <div
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="sticky top-0 border-b border-gray-200 bg-white px-6 py-4">
              <div className="flex items-center justify-between">
                <h2 className="font-heading text-lg font-bold text-gray-900">Submission Details</h2>
                <button
                  onClick={() => setSelectedSubmission(null)}
                  className="rounded-lg p-2 text-gray-400 hover:bg-gray-100 hover:text-gray-700"
                >
                  ✕
                </button>
              </div>
            </div>

            {/* Content */}
            <div className="space-y-6 p-6">
              {/* Contact Info */}
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="text-xs font-medium tracking-wider text-gray-500 uppercase">
                    Name
                  </label>
                  <p className="mt-1 text-sm font-medium text-gray-900">
                    {selectedSubmission.name}
                  </p>
                </div>
                <div>
                  <label className="text-xs font-medium tracking-wider text-gray-500 uppercase">
                    Email
                  </label>
                  <p className="mt-1">
                    <a
                      href={`mailto:${selectedSubmission.email}`}
                      className="text-sm font-medium text-[#0099D9] hover:underline"
                    >
                      {selectedSubmission.email}
                    </a>
                  </p>
                </div>
                {selectedSubmission.company && (
                  <div>
                    <label className="text-xs font-medium tracking-wider text-gray-500 uppercase">
                      Company
                    </label>
                    <p className="mt-1 text-sm text-gray-900">{selectedSubmission.company}</p>
                  </div>
                )}
                <div>
                  <label className="text-xs font-medium tracking-wider text-gray-500 uppercase">
                    Submitted
                  </label>
                  <p className="mt-1 text-sm text-gray-900">
                    {new Date(selectedSubmission.created_at).toLocaleString()}
                  </p>
                </div>
              </div>

              {/* Service & Budget */}
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="text-xs font-medium tracking-wider text-gray-500 uppercase">
                    Service Interest
                  </label>
                  <p className="mt-1 text-sm text-gray-900">
                    {selectedSubmission.service_interest}
                  </p>
                </div>
                {selectedSubmission.budget && (
                  <div>
                    <label className="text-xs font-medium tracking-wider text-gray-500 uppercase">
                      Budget
                    </label>
                    <p className="mt-1 text-sm text-gray-900">
                      {budgetLabels[selectedSubmission.budget] || selectedSubmission.budget}
                    </p>
                  </div>
                )}
              </div>

              {/* Message */}
              <div>
                <label className="text-xs font-medium tracking-wider text-gray-500 uppercase">
                  Message
                </label>
                <p className="mt-2 text-sm whitespace-pre-wrap text-gray-900">
                  {selectedSubmission.message}
                </p>
              </div>

              {/* Attachments */}
              {selectedSubmission.attachments.length > 0 && (
                <div>
                  <label className="text-xs font-medium tracking-wider text-gray-500 uppercase">
                    Attachments
                  </label>
                  <div className="mt-2 space-y-2">
                    {selectedSubmission.attachments.map((file, idx) => (
                      <div
                        key={idx}
                        className="flex items-center justify-between rounded-lg border border-gray-200 px-4 py-2"
                      >
                        <div className="flex items-center gap-2">
                          <Download className="h-4 w-4 text-gray-400" />
                          <span className="text-sm text-gray-900">{file.filename}</span>
                          <span className="text-xs text-gray-500">({file.size})</span>
                        </div>
                        <button className="text-sm text-[#0099D9] hover:underline">Download</button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Meta */}
              <div className="rounded-lg bg-gray-50 px-4 py-3">
                <div className="flex items-center justify-between text-xs text-gray-500">
                  <span>IP: {selectedSubmission.ip_address}</span>
                  <span>
                    {" "}
                    Status:{" "}
                    {statusConfig[selectedSubmission.status as keyof typeof statusConfig].label}
                  </span>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="sticky bottom-0 border-t border-gray-200 bg-white px-6 py-4">
              <div className="flex gap-3">
                <a
                  href={`mailto:${selectedSubmission.email}`}
                  className="inline-flex items-center gap-2 rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50"
                >
                  <Mail className="h-4 w-4" />
                  Reply via Email
                </a>
                <button
                  onClick={() => {
                    deleteSubmission(selectedSubmission.id)
                    setSelectedSubmission(null)
                  }}
                  className="ml-auto inline-flex items-center gap-2 rounded-lg border border-red-200 px-4 py-2 text-sm font-medium text-red-600 transition-colors hover:bg-red-50"
                >
                  <Trash2 className="h-4 w-4" />
                  Delete
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
