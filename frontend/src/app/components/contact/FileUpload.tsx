"use client"

import { Paperclip, Upload, X } from "lucide-react"
import { useState, useRef, forwardRef, useImperativeHandle } from "react"

// File validation constants
const MAX_FILE_SIZE = 10 * 1024 * 1024 // 10MB in bytes
const MAX_FILES = 5
const ALLOWED_FILE_TYPES = [
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  "text/plain",
  "image/jpeg",
  "image/png",
  "image/gif",
  "image/webp",
] as const
const ALLOWED_EXTENSIONS = [
  ".pdf",
  ".doc",
  ".docx",
  ".txt",
  ".jpg",
  ".jpeg",
  ".png",
  ".gif",
  ".webp",
]

export interface FileWithId extends File {
  id: string
}

export interface FileUploadRef {
  resetFiles: () => void
  getFiles: () => FileWithId[]
}

export interface FileUploadProps {
  onFilesChange?: (files: FileWithId[]) => void
  label?: string
  maxSizeMB?: number
  maxFiles?: number
}

export const FileUpload = forwardRef<FileUploadRef, FileUploadProps>(
  ({ onFilesChange, label = "Attachments", maxSizeMB = 10, maxFiles = MAX_FILES }, ref) => {
    const [attachedFiles, setAttachedFiles] = useState<FileWithId[]>([])
    const [fileError, setFileError] = useState<string | null>(null)
    const fileInputRef = useRef<HTMLInputElement>(null)
    const [isDragging, setIsDragging] = useState(false)

    // Expose methods to parent via ref
    useImperativeHandle(ref, () => ({
      resetFiles: () => {
        setAttachedFiles([])
        setFileError(null)
        if (fileInputRef.current) {
          fileInputRef.current.value = ""
        }
      },
      getFiles: () => attachedFiles,
    }))

    // Notify parent when files change
    const updateFiles = (newFiles: FileWithId[]) => {
      setAttachedFiles(newFiles)
      onFilesChange?.(newFiles)
    }

    // File validation helper
    function validateFile(file: File): string | null {
      const customMaxSize = maxSizeMB * 1024 * 1024
      // Check file size
      if (file.size > customMaxSize) {
        return `${file.name} exceeds ${maxSizeMB}MB limit`
      }
      // Check file type
      if (!ALLOWED_FILE_TYPES.includes(file.type as any)) {
        return `${file.name} is not a supported file type`
      }
      return null
    }

    function handleFileSelect(files: FileList | null) {
      if (!files || files.length === 0) return

      setFileError(null)
      const newFiles: FileWithId[] = []
      const errors: string[] = []

      for (let i = 0; i < files.length; i++) {
        const file = files[i]

        // Check if we've reached max files
        if (attachedFiles.length + newFiles.length >= maxFiles) {
          errors.push(`Maximum ${maxFiles} files allowed`)
          break
        }

        // Validate file
        const error = validateFile(file)
        if (error) {
          errors.push(error)
        } else {
          // Add unique ID to file for removal
          newFiles.push(Object.assign(file, { id: `${file.name}-${Date.now()}-${i}` }))
        }
      }

      if (errors.length > 0) {
        setFileError(errors.join(". "))
      }

      if (newFiles.length > 0) {
        updateFiles([...attachedFiles, ...newFiles])
      }
    }

    function handleFileRemove(fileId: string) {
      const filtered = attachedFiles.filter((f) => f.id !== fileId)
      updateFiles(filtered)
      setFileError(null)
    }

    function handleDragOver(e: React.DragEvent) {
      e.preventDefault()
      setIsDragging(true)
    }

    function handleDragLeave(e: React.DragEvent) {
      e.preventDefault()
      setIsDragging(false)
    }

    function handleDrop(e: React.DragEvent) {
      e.preventDefault()
      setIsDragging(false)
      handleFileSelect(e.dataTransfer.files)
    }

    const extensionsLabel = ALLOWED_EXTENSIONS.join(", ")

    return (
      <div className="flex flex-col gap-2">
        <label className="text-foreground text-sm font-medium">
          {label}
          <span className="text-muted-foreground ml-2 text-xs font-normal">
            (Optional • Max {maxSizeMB}MB per file • {extensionsLabel})
          </span>
        </label>

        {/* Drag & Drop Zone */}
        <div
          className={`relative cursor-pointer rounded-lg border-2 border-dashed p-6 text-center transition-colors ${
            isDragging
              ? "border-electric bg-electric/5"
              : "border-input hover:border-electric/50 hover:bg-muted/50"
          }`}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          onClick={() => fileInputRef.current?.click()}
        >
          <input
            ref={fileInputRef}
            type="file"
            multiple
            accept={extensionsLabel}
            onChange={(e) => handleFileSelect(e.target.files)}
            className="hidden"
          />
          <div className="flex flex-col items-center gap-2">
            <div
              className={`flex h-12 w-12 items-center justify-center rounded-full ${isDragging ? "bg-electric/10 text-electric" : "bg-muted text-muted-foreground"}`}
            >
              <Upload className="h-6 w-6" />
            </div>
            <p className="text-foreground text-sm">
              Drag & drop files here, or{" "}
              <span className="text-electric font-medium hover:underline">browse</span>
            </p>
            <p className="text-muted-foreground text-xs">
              Up to {maxFiles} files • Max {maxSizeMB}MB each
            </p>
          </div>
        </div>

        {/* File Error */}
        {fileError && <p className="text-destructive text-sm">{fileError}</p>}

        {/* Attached Files List */}
        {attachedFiles.length > 0 && (
          <div className="flex flex-col gap-2">
            {attachedFiles.map((file) => (
              <div
                key={file.id}
                className="border-border bg-muted/30 flex items-center justify-between rounded-lg border px-4 py-2"
              >
                <div className="flex items-center gap-3 overflow-hidden">
                  <Paperclip className="text-muted-foreground h-4 w-4 flex-shrink-0" />
                  <span className="text-foreground truncate text-sm">{file.name}</span>
                  <span className="text-muted-foreground text-xs">
                    ({(file.size / 1024 / 1024).toFixed(2)} MB)
                  </span>
                </div>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation()
                    handleFileRemove(file.id)
                  }}
                  className="text-muted-foreground hover:bg-destructive/10 hover:text-destructive flex-shrink-0 rounded p-1 transition-colors"
                  aria-label={`Remove ${file.name}`}
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    )
  }
)

FileUpload.displayName = "FileUpload"
