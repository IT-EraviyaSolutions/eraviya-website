import { useState, useEffect } from "react"
import { useParams, useNavigate, Link } from "react-router-dom"
import { ArrowLeft, Save, Eye } from "lucide-react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"

const categoryOptions = ["AI Strategy", "Engineering", "Case Studies", "Industry Insights"] as const

const blogFormSchema = z.object({
  title: z.string().min(1, "Title is required"),
  slug: z
    .string()
    .min(1, "Slug is required")
    .regex(/^[a-z0-9-]+$/, "Slug must contain only lowercase letters, numbers, and hyphens"),
  excerpt: z.string().min(1, "Excerpt is required"),
  content: z.string().min(1, "Content is required"),
  category: z.enum(categoryOptions),
  author_name: z.string().min(1, "Author name is required"),
  read_time_minutes: z.coerce.number().min(1).max(60),
  featured: z.boolean(),
  status: z.enum(["draft", "published"]),
  cover_image_url: z.string().optional(),
})

type BlogFormValues = z.infer<typeof blogFormSchema>

// TODO: Replace with actual API types from backend
// Type for article data from API (includes fields not in form)
interface ArticleData {
  id: string
  title: string
  slug: string
  excerpt: string
  content: string
  category: (typeof categoryOptions)[number]
  author_name: string
  read_time_minutes: number
  featured: boolean
  status: "draft" | "published"
  cover_image_url: string
  published_at: string
}

// TODO: Replace with actual API call
const mockArticle: ArticleData = {
  id: "1",
  title: "Why Most AI Projects Fail Before They Start",
  slug: "ai-projects-fail",
  excerpt: "How to diagnose process maturity before investing in AI tooling.",
  content: "<p>Most organizations approach AI backwards...</p>",
  category: "AI Strategy" as const,
  author_name: "Eraviya Team",
  read_time_minutes: 8,
  featured: true,
  status: "published" as const,
  cover_image_url: "",
  published_at: "2024-12-01",
}

export function AdminBlogEditPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")
  const [success, setSuccess] = useState(false)
  const isEditing = !!id && id !== "new"

  const {
    register,
    handleSubmit,
    formState: { errors, isDirty },
    setValue,
    watch,
  } = useForm<BlogFormValues>({
    resolver: zodResolver(blogFormSchema),
    defaultValues: {
      title: "",
      slug: "",
      excerpt: "",
      content: "",
      category: "AI Strategy",
      author_name: "Eraviya Team",
      read_time_minutes: 5,
      featured: false,
      status: "draft",
      cover_image_url: "",
    },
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

  // Load article data if editing
  useEffect(() => {
    if (isEditing) {
      // TODO: Fetch actual article from API
      const article = mockArticle
      // Type-safe: only set fields that exist in BlogFormValues
      const formFields: (keyof BlogFormValues)[] = [
        "title",
        "slug",
        "excerpt",
        "content",
        "category",
        "author_name",
        "read_time_minutes",
        "featured",
        "status",
        "cover_image_url",
      ]
      formFields.forEach((key) => {
        if (key in article) {
          setValue(key, article[key] as BlogFormValues[typeof key])
        }
      })
    }
  }, [isEditing, setValue])

  const onSubmit = async (data: BlogFormValues) => {
    setIsLoading(true)
    setError("")
    setSuccess(false)

    try {
      // TODO: Call actual API
      console.log("Saving article:", data)
      await new Promise((resolve) => setTimeout(resolve, 1000))
      setSuccess(true)
      setTimeout(() => {
        navigate("/admin/blog")
      }, 1500)
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to save article")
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

  return (
    <div className="max-w-4xl">
      {/* Header */}
      <div className="mb-6">
        <Link
          to="/admin/blog"
          className="mb-4 inline-flex items-center gap-2 text-sm text-gray-600 hover:text-gray-900"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Blog Posts
        </Link>
        <h1 className="font-heading text-2xl font-bold text-gray-900">
          {isEditing ? "Edit Article" : "New Article"}
        </h1>
      </div>

      {success && (
        <div className="mb-6 rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700">
          Article saved successfully! Redirecting...
        </div>
      )}

      {error && (
        <div className="mb-6 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        {/* Main Content */}
        <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
          <div className="space-y-5">
            {/* Title */}
            <div>
              <label className="mb-1.5 block text-sm font-medium text-gray-700">
                Title <span className="text-red-500">*</span>
              </label>
              <input
                {...register("title")}
                type="text"
                placeholder="Enter article title..."
                className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-gray-900 placeholder:text-gray-400 focus:border-[#0099D9] focus:ring-1 focus:ring-[#0099D9] focus:outline-none"
              />
              {errors.title && <p className="mt-1 text-sm text-red-600">{errors.title.message}</p>}
            </div>

            {/* Slug */}
            <div>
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
                  /blog/
                </span>
                <input
                  {...register("slug")}
                  type="text"
                  placeholder="article-url-slug"
                  className="flex-1 rounded-l-none rounded-r-lg border-none px-4 py-2.5 text-gray-900 placeholder:text-gray-400 focus:border-[#0099D9] focus:ring-1 focus:ring-[#0099D9] focus:outline-none"
                />
              </div>
              {errors.slug && <p className="mt-1 text-sm text-red-600">{errors.slug.message}</p>}
            </div>

            {/* Excerpt */}
            <div>
              <label className="mb-1.5 block text-sm font-medium text-gray-700">
                Excerpt <span className="text-red-500">*</span>
              </label>
              <textarea
                {...register("excerpt")}
                rows={2}
                placeholder="Brief summary of the article..."
                className="w-full resize-y rounded-lg border border-gray-300 px-4 py-2.5 text-gray-900 placeholder:text-gray-400 focus:border-[#0099D9] focus:ring-1 focus:ring-[#0099D9] focus:outline-none"
              />
              {errors.excerpt && (
                <p className="mt-1 text-sm text-red-600">{errors.excerpt.message}</p>
              )}
            </div>

            {/* Content */}
            <div>
              <label className="mb-1.5 block text-sm font-medium text-gray-700">
                Content <span className="text-red-500">*</span>
              </label>
              <textarea
                {...register("content")}
                rows={15}
                placeholder="Write your article content here... (HTML or Markdown)"
                className="w-full resize-y rounded-lg border border-gray-300 px-4 py-2.5 font-mono text-sm text-gray-900 placeholder:text-gray-400 focus:border-[#0099D9] focus:ring-1 focus:ring-[#0099D9] focus:outline-none"
              />
              {errors.content && (
                <p className="mt-1 text-sm text-red-600">{errors.content.message}</p>
              )}
              <p className="mt-1 text-xs text-gray-500">
                You can use HTML tags or Markdown formatting.
              </p>
            </div>
          </div>
        </div>

        {/* Sidebar Settings */}
        <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
          <h2 className="mb-4 font-semibold text-gray-900">Article Settings</h2>

          <div className="space-y-4">
            {/* Category */}
            <div>
              <label className="mb-1.5 block text-sm font-medium text-gray-700">
                Category <span className="text-red-500">*</span>
              </label>
              <select
                {...register("category")}
                className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-gray-900 focus:border-[#0099D9] focus:ring-1 focus:ring-[#0099D9] focus:outline-none"
              >
                {categoryOptions.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
              {errors.category && (
                <p className="mt-1 text-sm text-red-600">{errors.category.message}</p>
              )}
            </div>

            {/* Author */}
            <div>
              <label className="mb-1.5 block text-sm font-medium text-gray-700">
                Author Name <span className="text-red-500">*</span>
              </label>
              <input
                {...register("author_name")}
                type="text"
                placeholder="e.g., Eraviya Team"
                className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-gray-900 placeholder:text-gray-400 focus:border-[#0099D9] focus:ring-1 focus:ring-[#0099D9] focus:outline-none"
              />
              {errors.author_name && (
                <p className="mt-1 text-sm text-red-600">{errors.author_name.message}</p>
              )}
            </div>

            {/* Read Time */}
            <div>
              <label className="mb-1.5 block text-sm font-medium text-gray-700">
                Read Time (minutes) <span className="text-red-500">*</span>
              </label>
              <input
                {...register("read_time_minutes")}
                type="number"
                min="1"
                max="60"
                placeholder="5"
                className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-gray-900 placeholder:text-gray-400 focus:border-[#0099D9] focus:ring-1 focus:ring-[#0099D9] focus:outline-none"
              />
              {errors.read_time_minutes && (
                <p className="mt-1 text-sm text-red-600">{errors.read_time_minutes.message}</p>
              )}
            </div>

            {/* Status */}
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

            {/* Featured */}
            <div className="flex items-center gap-3">
              <input
                {...register("featured")}
                type="checkbox"
                id="featured"
                className="h-4 w-4 rounded border-gray-300 text-[#0099D9] focus:ring-[#0099D9]"
              />
              <label htmlFor="featured" className="text-sm font-medium text-gray-700">
                Featured article (shows on homepage)
              </label>
            </div>

            {/* Cover Image URL */}
            <div>
              <label className="mb-1.5 block text-sm font-medium text-gray-700">
                Cover Image URL
              </label>
              <input
                {...register("cover_image_url")}
                type="url"
                placeholder="https://example.com/image.jpg"
                className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-gray-900 placeholder:text-gray-400 focus:border-[#0099D9] focus:ring-1 focus:ring-[#0099D9] focus:outline-none"
              />
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-col gap-3 sm:flex-row sm:justify-between">
          <Link
            to="/admin/blog"
            className="inline-flex items-center justify-center gap-2 rounded-lg border border-gray-300 px-6 py-2.5 font-medium text-gray-700 transition-colors hover:bg-gray-50"
          >
            Cancel
          </Link>

          <div className="flex gap-3">
            {/* {isEditing && (
              <Link
                to={`/blog/${watch("slug")}`}
                target="_blank"
                className="inline-flex items-center gap-2 rounded-lg border border-gray-300 px-4 py-2.5 font-medium text-gray-700 transition-colors hover:bg-gray-50"
              >
                <Eye className="h-4 w-4" />
                Preview
              </Link>
            )} */}
            <button
              type="submit"
              disabled={isLoading}
              className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-[#0099D9] to-[#1B2A6B] px-6 py-2.5 font-semibold text-white transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-70"
            >
              <Save className="h-4 w-4" />
              {isLoading ? "Saving..." : isEditing ? "Save Changes" : "Publish Article"}
            </button>
          </div>
        </div>
      </form>
    </div>
  )
}
