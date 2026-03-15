import { ArrowRight, Send, ChevronDown } from "lucide-react"
import { useState, useRef, useCallback } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { FileUpload, FileUploadRef, FileWithId } from "./FileUpload"

// Service and budget options
const serviceOptions = [
  "Intelligent Voice Agents",
  "AI Sales Automation",
  "Process Automation",
  "Custom SaaS Application",
  "Not Sure Yet",
] as const

const budgetOptions = [
  { value: "under-25k", label: "Under $25K" },
  { value: "25k-75k", label: "$25K–$75K" },
  { value: "75k-150k", label: "$75K–$150K" },
  { value: "150k+", label: "$150K+" },
  { value: "discuss", label: "Let's discuss" },
] as const

// Zod validation schema
const contactFormSchema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters"),
  email: z.string().trim().email("Please enter a valid email address"),
  company: z.string().trim().optional(),
  service: z.enum(serviceOptions),
  budget: z.string().optional(),
  message: z.string().trim().min(10, "Message must be at least 10 characters"),
})

type ContactFormValues = z.infer<typeof contactFormSchema>

const inputClass =
  "w-full bg-white border border-[#E2E8F5] rounded-xl px-[18px] py-[10px] text-base text-[#0D1B3E] placeholder:text-[#6B7A99] focus:outline-none focus:border-[#0099D9]"

const errorInputClass =
  "w-full bg-white border border-red-500 rounded-xl px-[18px] py-[10px] text-base text-[#0D1B3E] placeholder:text-[#6B7A99] focus:outline-none focus:border-red-500"

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false)
  const [submitError, setSubmitError] = useState<string | null>(null)
  const [attachedFiles, setAttachedFiles] = useState<FileWithId[]>([])
  const fileUploadRef = useRef<FileUploadRef>(null)

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
    setError,
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      name: "",
      email: "",
      company: "",
      service: "Not Sure Yet",
      budget: "",
      message: "",
    },
  })

  const submitHandler = useCallback(
    async (data: ContactFormValues) => {
      try {
        setSubmitError(null)

        const N8N_WEBHOOK_URL = "https://eraviyasolution.app.n8n.cloud/webhook/website-form"

        const response = await fetch(N8N_WEBHOOK_URL, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(data),
        })

        const result = await response.json()

        if (!response.ok || result.success === false) {
          throw new Error(result.message || "Failed to send message. Please try again.")
        }

        setSubmitted(true)
        fileUploadRef.current?.resetFiles()
        setAttachedFiles([])
        reset()
      } catch (err) {
        const errorMessage =
          err instanceof Error ? err.message : "An unexpected error occurred. Please try again."
        setSubmitError(errorMessage)
        setError("root", { type: "manual", message: errorMessage })
      }
    },
    [reset, setError, fileUploadRef] // attachedFiles removed from deps as it's not used in this JSON-only version
  )

  function handleReset() {
    setSubmitted(false)
    setSubmitError(null)
    fileUploadRef.current?.resetFiles()
    setAttachedFiles([])
    reset()
  }

  function handleFilesChange(files: FileWithId[]) {
    setAttachedFiles(files)
  }

  return (
    <div className="lg:col-span-3">
      <h2 className="font-heading mb-2 text-xl font-bold text-[#1B2A6B]">Send Us a Message</h2>
      <p className="mb-9 text-sm text-[#6B7A99]">We respond within 1 business day.</p>

      {submitted ? (
        <div className="flex flex-col items-center justify-center rounded-xl border border-[#E2E8F5] bg-white p-12 text-center">
          <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[rgba(0,153,217,0.10)] text-[#0099D9]">
            <Send className="h-8 w-8" />
          </div>
          <h3 className="font-heading mb-2 text-xl font-bold text-[#1B2A6B]">Message Sent!</h3>
          <p className="text-sm text-[#6B7A99]">
            Thank you for reaching out. Our team will review your message and get back to you within
            1 business day.
          </p>
          <button
            onClick={handleReset}
            className="mt-6 w-full cursor-pointer rounded-xl border-none bg-gradient-to-br from-[#0099D9] to-[#1B2A6B] py-4 font-sans text-base font-semibold text-white"
          >
            Send Another Message
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit(submitHandler)} className="space-y-4">
          <input
            id="name"
            type="text"
            {...register("name")}
            placeholder="Full Name"
            className={errors.name ? errorInputClass : inputClass}
          />
          {errors.name && <p className="text-sm text-red-500">{errors.name.message}</p>}

          <input
            id="email"
            type="email"
            {...register("email")}
            placeholder="Email Address"
            className={errors.email ? errorInputClass : inputClass}
          />
          {errors.email && <p className="text-sm text-red-500">{errors.email.message}</p>}

          <input
            id="company"
            type="text"
            {...register("company")}
            placeholder="Company Name"
            className={inputClass}
          />

          <label className="text-[#6B7A99]" htmlFor="service">
            Select a Service
          </label>
          <div className="relative">
            <select
              id="service"
              {...register("service")}
              className={`w-full appearance-none rounded-xl border bg-white px-[18px] py-[10px] pr-10 font-sans text-base text-[#6B7A99] focus:outline-none ${
                errors.service
                  ? "border-red-500 focus:border-red-500"
                  : "border-[#E2E8F5] focus:border-[#0099D9]"
              }`}
            >
              {serviceOptions.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
            <ChevronDown className="pointer-events-none absolute top-1/2 right-3 h-4 w-4 -translate-y-1/2 text-[#6B7A99]" />
          </div>
          {errors.service && <p className="text-sm text-red-500">{errors.service.message}</p>}

          <label className="text-[#6B7A99]" htmlFor="budget">
            Project Budget (Optional)
          </label>
          <div className="relative">
            <select
              id="budget"
              {...register("budget")}
              className="w-full appearance-none rounded-xl border border-[#E2E8F5] bg-white px-[18px] py-[10px] pr-10 font-sans text-base text-[#6B7A99] focus:border-[#0099D9] focus:outline-none"
            >
              {budgetOptions.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
            <ChevronDown className="pointer-events-none absolute top-1/2 right-3 h-4 w-4 -translate-y-1/2 text-[#6B7A99]" />
          </div>
          {/* File Upload Section */}
          {/* <FileUpload ref={fileUploadRef} onFilesChange={handleFilesChange} label="Attachments" /> */}
          <textarea
            id="message"
            rows={5}
            {...register("message")}
            placeholder="Tell us about your project, your challenges, or what you're trying to build..."
            className={`${errors.message ? errorInputClass : inputClass} resize-y`}
          />
          {errors.message && <p className="text-sm text-red-500">{errors.message.message}</p>}

          <button
            type="submit"
            disabled={isSubmitting}
            className="group mt-2 w-full rounded-xl border-none bg-gradient-to-br from-[#0099D9] to-[#1B2A6B] py-4 font-sans text-base font-semibold text-white hover:cursor-pointer disabled:cursor-not-allowed disabled:opacity-70"
          >
            {isSubmitting ? (
              "Sending..."
            ) : (
              <span className="flex items-center justify-center gap-2">
                Send Message
                <ArrowRight
                  size={20}
                  className="transition-transform duration-[250ms] ease-out group-hover:translate-x-1"
                />
              </span>
            )}
          </button>

          <p className="mt-3 text-center font-sans text-xs text-[#6B7A99]">
            🔒 Your information is secure and will never be shared.
          </p>

          {submitError && (
            <div className="rounded-xl border border-red-500/50 bg-red-500/10 p-4 text-sm text-red-500">
              {submitError}
            </div>
          )}
        </form>
      )}
    </div>
  )
}
