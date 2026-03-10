import { useState, useEffect } from "react"
import { useParams, useNavigate, Link } from "react-router-dom"
import { ArrowLeft, Save, Plus, X } from "lucide-react"
import { useForm, useFieldArray } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"

const industryOptions = [
  "Insurance",
  "Healthcare",
  "Solar Energy",
  "Medical Services",
  "Tactical Defense",
  "Financial Services",
  "Manufacturing",
  "Other",
] as const

const techCategoryOptions = [
  "AI Automation",
  "Voice AI",
  "SaaS Platform",
  "Process Automation",
  "AI Platform",
  "SaaS + AI",
  "Custom Software",
] as const

const projectFormSchema = z.object({
  title: z.string().min(1, "Title is required"),
  slug: z
    .string()
    .min(1, "Slug is required")
    .regex(/^[a-z0-9-]+$/, "Slug must contain only lowercase letters, numbers, and hyphens"),
  industry: z.enum(industryOptions),
  tech_category: z.string().min(1, "Tech category is required"),
  band_gradient: z.string().default("linear-gradient(135deg, #0d1f5c, #0099D9)"),
  description: z.string().min(1, "Description is required"),
  challenge: z.string().min(1, "Challenge is required"),
  solution: z.string().min(1, "Solution is required"),
  status: z.enum(["draft", "published"]),
  metrics: z
    .array(
      z.object({
        number: z.string().min(1),
        label: z.string().min(1),
      })
    )
    .min(1, "At least one metric is required"),
  results: z
    .array(
      z.object({
        number: z.string().min(1),
        label: z.string().min(1),
      })
    )
    .min(1, "At least one result is required"),
  tech_stack: z.array(z.string()).min(1, "At least one technology is required"),
  features: z.array(
    z.object({
      icon_name: z.string().min(1),
      title: z.string().min(1),
      description: z.string().min(1),
    })
  ),
  timeline: z.array(
    z.object({
      phase: z.string().min(1),
      duration: z.string().min(1),
    })
  ),
})

type ProjectFormValues = z.infer<typeof projectFormSchema>

// TODO: Replace with actual API types from backend
// Type for project data from API (includes fields not in form)
interface ProjectData {
  id: string
  title: string
  slug: string
  industry: (typeof industryOptions)[number]
  tech_category: string
  band_gradient: string
  description: string
  challenge: string
  solution: string
  status: "draft" | "published"
  metrics: Array<{ number: string; label: string }>
  results: Array<{ number: string; label: string }>
  tech_stack: string[]
  features: Array<{ icon_name: string; title: string; description: string }>
  timeline: Array<{ phase: string; duration: string }>
}

const iconOptions = [
  "Download",
  "Brain",
  "GitBranch",
  "ShieldAlert",
  "Webhook",
  "Cpu",
  "Cloud",
  "Zap",
  "Settings",
  "Database",
  "Globe",
  "Lock",
  "Users",
  "TrendingUp",
]

// TODO: Replace with actual API call
const mockProject: ProjectData = {
  id: "1",
  title: "Automated Claims Intelligence Platform",
  slug: "claims-platform",
  industry: "Insurance" as const,
  tech_category: "AI Automation",
  band_gradient: "linear-gradient(135deg, #0d1f5c, #0099D9)",
  description:
    "End-to-end AI platform triaging insurance claims, extracting key data, routing to adjusters — reducing processing time by 73%.",
  challenge:
    "A major regional insurance provider was manually processing 12,000+ claims per month across a team of 40 adjusters. The process was slow, error-prone, and impossible to scale.",
  solution:
    "We designed and deployed an end-to-end AI claims intelligence platform that automatically ingests incoming claims via email, portal, and API.",
  status: "published" as const,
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
  tech_stack: ["Python", "TensorFlow", "AWS Lambda", "PostgreSQL", "React", "REST APIs", "OpenAI"],
  features: [
    {
      icon_name: "Download",
      title: "Automated Ingestion",
      description: "Multi-channel claim intake",
    },
    { icon_name: "Brain", title: "AI Data Extraction", description: "NLP-powered data parsing" },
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
    { phase: "Discovery", duration: "Week 1-2" },
    { phase: "Design", duration: "Week 3-4" },
    { phase: "Build", duration: "Week 5-12" },
    { phase: "Deploy", duration: "Week 13-14" },
  ],
}

export function AdminPortfolioEditPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")
  const [success, setSuccess] = useState(false)
  const isEditing = !!id && id !== "new"

  const {
    register,
    control,
    handleSubmit,
    formState: { errors, isDirty },
    setValue,
    watch,
  } = useForm<ProjectFormValues>({
    resolver: zodResolver(projectFormSchema),
    defaultValues: {
      title: "",
      slug: "",
      industry: "Insurance",
      tech_category: "",
      band_gradient: "linear-gradient(135deg, #0d1f5c, #0099D9)",
      description: "",
      challenge: "",
      solution: "",
      status: "draft",
      metrics: [{ number: "", label: "" }],
      results: [{ number: "", label: "" }],
      tech_stack: [""],
      features: [{ icon_name: "Download", title: "", description: "" }],
      timeline: [{ phase: "", duration: "" }],
    },
  })

  const {
    fields: metricFields,
    append: appendMetric,
    remove: removeMetric,
  } = useFieldArray({
    control,
    name: "metrics",
  })

  const {
    fields: resultFields,
    append: appendResult,
    remove: removeResult,
  } = useFieldArray({
    control,
    name: "results",
  })

  const {
    fields: techStackFields,
    append: appendTech,
    remove: removeTech,
  } = useFieldArray({
    control,
    name: "tech_stack",
  })

  const {
    fields: featureFields,
    append: appendFeature,
    remove: removeFeature,
  } = useFieldArray({
    control,
    name: "features",
  })

  const {
    fields: timelineFields,
    append: appendTimeline,
    remove: removeTimeline,
  } = useFieldArray({
    control,
    name: "timeline",
  })

  const title = watch("title")

  // Auto-generate slug from title
  useEffect(() => {
    if (title && !isDirty) {
      const slug = title
        .toLowerCase()
        .replace(/[^a-z0-9\s-]/g, "")
        .replace(/\s+/g, "-")
        .replace(/-+/g, "-")
        .trim()
      setValue("slug", slug)
    }
  }, [title, setValue, isDirty])

  // Load project data if editing
  useEffect(() => {
    if (isEditing) {
      // TODO: Fetch actual project from API
      const project = mockProject
      // Type-safe: only set fields that exist in ProjectFormValues
      const formFields: (keyof ProjectFormValues)[] = [
        "title",
        "slug",
        "industry",
        "tech_category",
        "band_gradient",
        "description",
        "challenge",
        "solution",
        "status",
        "metrics",
        "results",
        "tech_stack",
        "features",
        "timeline",
      ]
      formFields.forEach((key) => {
        if (key in project) {
          setValue(key, project[key] as ProjectFormValues[typeof key])
        }
      })
    }
  }, [isEditing, setValue])

  const onSubmit = async (data: ProjectFormValues) => {
    setIsLoading(true)
    setError("")
    setSuccess(false)

    try {
      // TODO: Call actual API
      console.log("Saving project:", data)
      await new Promise((resolve) => setTimeout(resolve, 1000))
      setSuccess(true)
      setTimeout(() => {
        navigate("/admin/portfolio")
      }, 1500)
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to save project")
    } finally {
      setIsLoading(false)
    }
  }

  const generateSlug = () => {
    const title = watch("title")
    if (!title) return

    const slug = title
      .toLowerCase()
      .replace(/[^a-z0-9\s-]/g, "")
      .replace(/\s+/g, "-")
      .replace(/-+/g, "-")
      .trim()

    setValue("slug", slug)
  }

  const gradientOptions = [
    "linear-gradient(135deg, #0d1f5c, #0099D9)",
    "linear-gradient(135deg, #0a2440, #1B6FA8)",
    "linear-gradient(135deg, #0d2150, #0099D9)",
    "linear-gradient(135deg, #1B2A6B, #1B6FA8)",
    "linear-gradient(135deg, #0a1628, #1B2A6B)",
    "linear-gradient(135deg, #0d1f5c, #00C4FF)",
  ]

  return (
    <div className="mx-auto max-w-5xl">
      {/* Header */}
      <div className="mb-6">
        <Link
          to="/admin/portfolio"
          className="mb-4 inline-flex items-center gap-2 text-sm text-gray-600 hover:text-gray-900"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Projects
        </Link>
        <h1 className="font-heading text-2xl font-bold text-gray-900">
          {isEditing ? "Edit Project" : "New Project"}
        </h1>
      </div>

      {success && (
        <div className="mb-6 rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700">
          Project saved successfully! Redirecting...
        </div>
      )}

      {error && (
        <div className="mb-6 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        {/* Basic Info */}
        <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
          <h2 className="mb-4 font-semibold text-gray-900">Basic Information</h2>

          <div className="grid gap-5 md:grid-cols-2">
            {/* Title */}
            <div className="md:col-span-2">
              <label className="mb-1.5 block text-sm font-medium text-gray-700">
                Project Title <span className="text-red-500">*</span>
              </label>
              <input
                {...register("title")}
                type="text"
                placeholder="e.g., Automated Claims Intelligence Platform"
                className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-gray-900 placeholder:text-gray-400 focus:border-[#0099D9] focus:ring-1 focus:ring-[#0099D9] focus:outline-none"
              />
              {errors.title && <p className="mt-1 text-sm text-red-600">{errors.title.message}</p>}
            </div>

            {/* Slug */}
            <div className="md:col-span-2">
              <div className="mb-1.5 flex items-center justify-between">
                <label className="block text-sm font-medium text-gray-700">
                  URL Slug <span className="text-red-500">*</span>
                </label>
                <button
                  type="button"
                  onClick={generateSlug}
                  className="text-xs text-[#0099D9] hover:underline"
                >
                  Generate from title
                </button>
              </div>
              <div className="flex rounded-lg border border-gray-300">
                <span className="flex items-center border-r border-gray-300 bg-gray-50 px-3 text-sm text-gray-500">
                  /portfolio/
                </span>
                <input
                  {...register("slug")}
                  type="text"
                  placeholder="project-url-slug"
                  className="flex-1 rounded-l-none rounded-r-lg border-none px-4 py-2.5 text-gray-900 placeholder:text-gray-400 focus:border-[#0099D9] focus:ring-1 focus:ring-[#0099D9] focus:outline-none"
                />
              </div>
              {errors.slug && <p className="mt-1 text-sm text-red-600">{errors.slug.message}</p>}
            </div>

            {/* Industry */}
            <div>
              <label className="mb-1.5 block text-sm font-medium text-gray-700">
                Industry <span className="text-red-500">*</span>
              </label>
              <select
                {...register("industry")}
                className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-gray-900 focus:border-[#0099D9] focus:ring-1 focus:ring-[#0099D9] focus:outline-none"
              >
                {industryOptions.map((industry) => (
                  <option key={industry} value={industry}>
                    {industry}
                  </option>
                ))}
              </select>
              {errors.industry && (
                <p className="mt-1 text-sm text-red-600">{errors.industry.message}</p>
              )}
            </div>

            {/* Tech Category */}
            <div>
              <label className="mb-1.5 block text-sm font-medium text-gray-700">
                Tech Category <span className="text-red-500">*</span>
              </label>
              <input
                {...register("tech_category")}
                type="text"
                placeholder="e.g., AI Automation"
                className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-gray-900 placeholder:text-gray-400 focus:border-[#0099D9] focus:ring-1 focus:ring-[#0099D9] focus:outline-none"
              />
              {errors.tech_category && (
                <p className="mt-1 text-sm text-red-600">{errors.tech_category.message}</p>
              )}
            </div>

            {/* Band Gradient */}
            <div className="md:col-span-2">
              <label className="mb-1.5 block text-sm font-medium text-gray-700">
                Visual Band Gradient
              </label>
              <div className="grid grid-cols-3 gap-2">
                {gradientOptions.map((gradient) => (
                  <label
                    key={gradient}
                    className={`flex cursor-pointer items-center gap-2 rounded-lg border-2 p-2 transition-all ${
                      watch("band_gradient") === gradient
                        ? "border-[#0099D9]"
                        : "border-gray-200 hover:border-gray-300"
                    }`}
                  >
                    <input
                      {...register("band_gradient")}
                      type="radio"
                      value={gradient}
                      className="sr-only"
                    />
                    <div className="h-8 w-8 rounded" style={{ background: gradient }} />
                  </label>
                ))}
              </div>
            </div>

            {/* Description */}
            <div className="md:col-span-2">
              <label className="mb-1.5 block text-sm font-medium text-gray-700">
                Short Description <span className="text-red-500">*</span>
              </label>
              <textarea
                {...register("description")}
                rows={2}
                placeholder="Brief project summary for listing cards..."
                className="w-full resize-y rounded-lg border border-gray-300 px-4 py-2.5 text-gray-900 placeholder:text-gray-400 focus:border-[#0099D9] focus:ring-1 focus:ring-[#0099D9] focus:outline-none"
              />
              {errors.description && (
                <p className="mt-1 text-sm text-red-600">{errors.description.message}</p>
              )}
            </div>
          </div>
        </div>

        {/* Challenge & Solution */}
        <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
          <h2 className="mb-4 font-semibold text-gray-900">The Story</h2>

          <div className="space-y-5">
            {/* Challenge */}
            <div>
              <label className="mb-1.5 block text-sm font-medium text-gray-700">
                The Challenge <span className="text-red-500">*</span>
              </label>
              <textarea
                {...register("challenge")}
                rows={4}
                placeholder="What problem did the client need to solve?"
                className="w-full resize-y rounded-lg border border-gray-300 px-4 py-2.5 text-gray-900 placeholder:text-gray-400 focus:border-[#0099D9] focus:ring-1 focus:ring-[#0099D9] focus:outline-none"
              />
              {errors.challenge && (
                <p className="mt-1 text-sm text-red-600">{errors.challenge.message}</p>
              )}
            </div>

            {/* Solution */}
            <div>
              <label className="mb-1.5 block text-sm font-medium text-gray-700">
                The Solution <span className="text-red-500">*</span>
              </label>
              <textarea
                {...register("solution")}
                rows={4}
                placeholder="What did you build and how did it solve the problem?"
                className="w-full resize-y rounded-lg border border-gray-300 px-4 py-2.5 text-gray-900 placeholder:text-gray-400 focus:border-[#0099D9] focus:ring-1 focus:ring-[#0099D9] focus:outline-none"
              />
              {errors.solution && (
                <p className="mt-1 text-sm text-red-600">{errors.solution.message}</p>
              )}
            </div>
          </div>
        </div>

        {/* Metrics */}
        <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-semibold text-gray-900">Hero Metrics</h2>
            <button
              type="button"
              onClick={() => appendMetric({ number: "", label: "" })}
              className="inline-flex items-center gap-1 text-sm text-[#0099D9] hover:underline"
            >
              <Plus className="h-4 w-4" />
              Add Metric
            </button>
          </div>

          <div className="space-y-3">
            {metricFields.map((field, index) => (
              <div key={field.id} className="flex gap-3">
                <div className="flex-1">
                  <input
                    {...register(`metrics.${index}.number`)}
                    type="text"
                    placeholder="e.g., 73%"
                    className="w-full rounded-lg border border-gray-300 px-4 py-2 text-sm text-gray-900 placeholder:text-gray-400 focus:border-[#0099D9] focus:ring-1 focus:ring-[#0099D9] focus:outline-none"
                  />
                </div>
                <div className="flex-1">
                  <input
                    {...register(`metrics.${index}.label`)}
                    type="text"
                    placeholder="e.g., Faster Processing"
                    className="w-full rounded-lg border border-gray-300 px-4 py-2 text-sm text-gray-900 placeholder:text-gray-400 focus:border-[#0099D9] focus:ring-1 focus:ring-[#0099D9] focus:outline-none"
                  />
                </div>
                {metricFields.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removeMetric(index)}
                    className="rounded-lg p-2 text-gray-400 hover:bg-red-50 hover:text-red-600"
                  >
                    <X className="h-4 w-4" />
                  </button>
                )}
              </div>
            ))}
          </div>
          {errors.metrics && <p className="mt-2 text-sm text-red-600">{errors.metrics.message}</p>}
        </div>

        {/* Results */}
        <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-semibold text-gray-900">Impact Results</h2>
            <button
              type="button"
              onClick={() => appendResult({ number: "", label: "" })}
              className="inline-flex items-center gap-1 text-sm text-[#0099D9] hover:underline"
            >
              <Plus className="h-4 w-4" />
              Add Result
            </button>
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            {resultFields.map((field, index) => (
              <div key={field.id} className="relative">
                <input
                  {...register(`results.${index}.number`)}
                  type="text"
                  placeholder="e.g., $650K"
                  className="mb-2 w-full rounded-lg border border-gray-300 px-4 py-2 text-sm text-gray-900 placeholder:text-gray-400 focus:border-[#0099D9] focus:ring-1 focus:ring-[#0099D9] focus:outline-none"
                />
                <input
                  {...register(`results.${index}.label`)}
                  type="text"
                  placeholder="Label"
                  className="w-full rounded-lg border border-gray-300 px-4 py-2 text-sm text-gray-900 placeholder:text-gray-400 focus:border-[#0099D9] focus:ring-1 focus:ring-[#0099D9] focus:outline-none"
                />
                {resultFields.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removeResult(index)}
                    className="absolute top-2 right-2 rounded p-1 text-gray-400 hover:bg-red-50 hover:text-red-600"
                  >
                    <X className="h-3 w-3" />
                  </button>
                )}
              </div>
            ))}
          </div>
          {errors.results && <p className="mt-2 text-sm text-red-600">{errors.results.message}</p>}
        </div>

        {/* Tech Stack */}
        <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-semibold text-gray-900">Tech Stack</h2>
            <button
              type="button"
              onClick={() => appendTech("")}
              className="inline-flex items-center gap-1 text-sm text-[#0099D9] hover:underline"
            >
              <Plus className="h-4 w-4" />
              Add Technology
            </button>
          </div>

          <div className="flex flex-wrap gap-2">
            {techStackFields.map((field, index) => (
              <div key={field.id} className="flex items-center gap-2">
                <input
                  {...register(`tech_stack.${index}`)}
                  type="text"
                  placeholder="e.g., Python"
                  className="w-32 rounded-lg border border-gray-300 px-3 py-1.5 text-sm text-gray-900 placeholder:text-gray-400 focus:border-[#0099D9] focus:ring-1 focus:ring-[#0099D9] focus:outline-none"
                />
                {techStackFields.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removeTech(index)}
                    className="rounded p-1 text-gray-400 hover:bg-red-50 hover:text-red-600"
                  >
                    <X className="h-3 w-3" />
                  </button>
                )}
              </div>
            ))}
          </div>
          {errors.tech_stack && (
            <p className="mt-2 text-sm text-red-600">{errors.tech_stack.message}</p>
          )}
        </div>

        {/* Features */}
        <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-semibold text-gray-900">Key Features</h2>
            <button
              type="button"
              onClick={() => appendFeature({ icon_name: "Download", title: "", description: "" })}
              className="inline-flex items-center gap-1 text-sm text-[#0099D9] hover:underline"
            >
              <Plus className="h-4 w-4" />
              Add Feature
            </button>
          </div>

          <div className="space-y-4">
            {featureFields.map((field, index) => (
              <div
                key={field.id}
                className="grid gap-3 rounded-lg border border-gray-200 p-4 sm:grid-cols-[auto_1fr_auto]"
              >
                <select
                  {...register(`features.${index}.icon_name`)}
                  className="h-10 rounded-lg border border-gray-300 px-3 text-sm text-gray-900 focus:border-[#0099D9] focus:ring-1 focus:ring-[#0099D9] focus:outline-none"
                >
                  {iconOptions.map((icon) => (
                    <option key={icon} value={icon}>
                      {icon}
                    </option>
                  ))}
                </select>
                <div className="space-y-2">
                  <input
                    {...register(`features.${index}.title`)}
                    type="text"
                    placeholder="Feature title"
                    className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-900 placeholder:text-gray-400 focus:border-[#0099D9] focus:ring-1 focus:ring-[#0099D9] focus:outline-none"
                  />
                  <input
                    {...register(`features.${index}.description`)}
                    type="text"
                    placeholder="Short description"
                    className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-900 placeholder:text-gray-400 focus:border-[#0099D9] focus:ring-1 focus:ring-[#0099D9] focus:outline-none"
                  />
                </div>
                {featureFields.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removeFeature(index)}
                    className="self-start rounded-lg p-2 text-gray-400 hover:bg-red-50 hover:text-red-600"
                  >
                    <X className="h-4 w-4" />
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Timeline */}
        <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-semibold text-gray-900">Project Timeline</h2>
            <button
              type="button"
              onClick={() => appendTimeline({ phase: "", duration: "" })}
              className="inline-flex items-center gap-1 text-sm text-[#0099D9] hover:underline"
            >
              <Plus className="h-4 w-4" />
              Add Phase
            </button>
          </div>

          <div className="grid gap-3 sm:grid-cols-4">
            {timelineFields.map((field, index) => (
              <React.Fragment key={field.id}>
                <div className="sm:col-span-2">
                  <input
                    {...register(`timeline.${index}.phase`)}
                    type="text"
                    placeholder="Phase (e.g., Discovery)"
                    className="w-full rounded-lg border border-gray-300 px-4 py-2 text-sm text-gray-900 placeholder:text-gray-400 focus:border-[#0099D9] focus:ring-1 focus:ring-[#0099D9] focus:outline-none"
                  />
                </div>
                <div className="sm:col-span-1">
                  <input
                    {...register(`timeline.${index}.duration`)}
                    type="text"
                    placeholder="Duration (e.g., Week 1-2)"
                    className="w-full rounded-lg border border-gray-300 px-4 py-2 text-sm text-gray-900 placeholder:text-gray-400 focus:border-[#0099D9] focus:ring-1 focus:ring-[#0099D9] focus:outline-none"
                  />
                </div>
                <div className="flex items-center sm:col-span-1">
                  {timelineFields.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removeTimeline(index)}
                      className="rounded-lg p-2 text-gray-400 hover:bg-red-50 hover:text-red-600"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  )}
                </div>
              </React.Fragment>
            ))}
          </div>
        </div>

        {/* Settings */}
        <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
          <h2 className="mb-4 font-semibold text-gray-900">Publishing Settings</h2>

          <div>
            <label className="mb-1.5 block text-sm font-medium text-gray-700">
              Status <span className="text-red-500">*</span>
            </label>
            <select
              {...register("status")}
              className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-gray-900 focus:border-[#0099D9] focus:ring-1 focus:ring-[#0099D9] focus:outline-none"
            >
              <option value="draft">Draft</option>
              <option value="published">Published</option>
            </select>
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-col gap-3 sm:flex-row sm:justify-between">
          <Link
            to="/admin/portfolio"
            className="inline-flex items-center justify-center gap-2 rounded-lg border border-gray-300 px-6 py-2.5 font-medium text-gray-700 transition-colors hover:bg-gray-50"
          >
            Cancel
          </Link>

          <button
            type="submit"
            disabled={isLoading}
            className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-[#0099D9] to-[#1B2A6B] px-6 py-2.5 font-semibold text-white transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-70"
          >
            <Save className="h-4 w-4" />
            {isLoading ? "Saving..." : isEditing ? "Save Changes" : "Create Project"}
          </button>
        </div>
      </form>
    </div>
  )
}
