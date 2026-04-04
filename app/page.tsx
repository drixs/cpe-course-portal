"use client"

import { useState, useMemo, useCallback, useEffect } from "react"
import { courses } from "@/app/data/courses"
import { files } from "@/app/data/files"
import { CourseSidebar } from "@/components/CourseSidebar"
import { CourseHeader } from "@/components/CourseHeader"
import { FileGrid } from "@/components/FileGrid"
import { FilePreviewModal } from "@/components/FilePreviewModal"
import { EmptyState } from "@/components/EmptyState"
import { UploadView } from "@/components/UploadView"
import { Button } from "@/components/ui/button"
import { CourseFile } from "@/app/data/files"
import { IconMenu } from "@tabler/icons-react"
import { X, ArrowLeft } from "lucide-react"
import "@/app/animations.css"

type CourseSortType =
  | "year-semester-code"
  | "code-az"
  | "title-az"
  | "year"
type FileSortType = "date-newest" | "name-az" | "type" | "size-largest"

export default function Home() {
  const [selectedCourseId, setSelectedCourseId] = useState<string | null>(null)
  const [courseSort, setCourseSort] = useState<CourseSortType>(
    "year-semester-code"
  )
  const [fileSort, setFileSort] = useState<FileSortType>("date-newest")
  const [selectedFile, setSelectedFile] = useState<CourseFile | null>(null)
  const [fileModalOpen, setFileModalOpen] = useState(false)
  const [isUploadMode, setIsUploadMode] = useState(false)
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [isDesktop, setIsDesktop] = useState(true)
  const [isUploading, setIsUploading] = useState(false)
  const [uploadProgress, setUploadProgress] = useState(0)
  const [uploadError, setUploadError] = useState<string | null>(null)

  // Load from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem("coursePortalState")
    if (saved) {
      try {
        const { selectedCourseId: saved_id, courseSort: saved_sort, fileSort: saved_file_sort } =
          JSON.parse(saved)
        if (saved_id) setSelectedCourseId(saved_id)
        if (saved_sort) setCourseSort(saved_sort)
        if (saved_file_sort) setFileSort(saved_file_sort)
      } catch (e) {
        console.error("Failed to load saved state:", e)
      }
    }

    // Keep sidebar closed on resize (only open via hamburger menu)
    const handleResize = () => {
      setIsDesktop(window.innerWidth > 768)
    }
    handleResize()
    window.addEventListener("resize", handleResize)
    return () => window.removeEventListener("resize", handleResize)
  }, [])

  // Save to localStorage whenever state changes
  useEffect(() => {
    const state = { selectedCourseId, courseSort, fileSort }
    localStorage.setItem("coursePortalState", JSON.stringify(state))
  }, [selectedCourseId, courseSort, fileSort])

  const selectedCourse = useMemo(
    () => courses.find((c) => c.id === selectedCourseId),
    [selectedCourseId]
  )

  const [dbFiles, setDbFiles] = useState<CourseFile[]>([])

  // Fetch uploaded files from database
  useEffect(() => {
    if (!selectedCourseId) {
      setDbFiles([])
      return
    }

    const fetchFiles = async () => {
      try {
        const response = await fetch(`/api/files/${selectedCourseId}`)
        const data = await response.json()
        if (data.success && data.files) {
          // Convert API response to CourseFile format
          const converted = data.files.map((file: any) => ({
            id: file.id,
            courseId: selectedCourseId,
            fileName: file.fileName,
            fileType: file.fileType,
            size: file.size,
            uploadedDate: file.uploadedDate,
            downloadUrl: file.downloadUrl,
          }))
          setDbFiles(converted)
        }
      } catch (error) {
        console.error("Failed to fetch files:", error)
      }
    }

    fetchFiles()
  }, [selectedCourseId])


  const courseFiles = useMemo(
    () => {
      // Get dummy files for this course
      const dummyFiles = files.filter((f) => f.courseId === selectedCourseId)
      // Merge with database files
      return [...dummyFiles, ...dbFiles]
    },
    [selectedCourseId, dbFiles]
  )

  const handleCourseSelect = useCallback((courseId: string) => {
    setSelectedCourseId(courseId)
    setFileSort("date-newest")
    if (!isDesktop) {
      setSidebarOpen(false)
    }
  }, [isDesktop])

  const handleFileClick = useCallback((file: CourseFile) => {
    setSelectedFile(file)
    setFileModalOpen(true)
  }, [])

  const handleSidebarClose = useCallback(() => {
    setSidebarOpen(false)
  }, [])

  const handleUpload = useCallback(async (files: File[], password: string) => {
    if (!selectedCourseId) {
      setUploadError("Please select a course first")
      return
    }

    setIsUploading(true)
    setUploadError(null)
    setUploadProgress(0)

    try {
      let totalSize = 0
      let uploadedSize = 0

      // Calculate total file size for progress tracking
      files.forEach((file) => {
        totalSize += file.size
      })

      // Upload each file sequentially
      for (let i = 0; i < files.length; i++) {
        const file = files[i]
        const formData = new FormData()
        formData.append("password", password)
        formData.append("courseId", selectedCourseId)
        formData.append("file", file)

        await new Promise<void>((resolve, reject) => {
          const xhr = new XMLHttpRequest()

          // Track upload progress
          xhr.upload.addEventListener("progress", (e) => {
            if (e.lengthComputable) {
              const fileProgress = e.loaded
              const totalProgress = (uploadedSize + fileProgress) / totalSize * 100
              setUploadProgress(totalProgress)
            }
          })

          // Handle completion
          xhr.addEventListener("load", () => {
            if (xhr.status === 200) {
              const response = JSON.parse(xhr.responseText)
              if (response.success) {
                uploadedSize += file.size
                resolve()
              } else {
                reject(new Error(response.error || "Upload failed"))
              }
            } else {
              const response = JSON.parse(xhr.responseText)
              reject(new Error(response.error || "Upload failed"))
            }
          })

          xhr.addEventListener("error", () => {
            reject(new Error("Network error. Please check your connection and try again."))
          })

          xhr.open("POST", "/api/upload")
          xhr.send(formData)
        })
      }

      // All files uploaded successfully
      setUploadProgress(100)

      // Refresh file list after upload completes
      const refreshFiles = async () => {
        try {
          console.log('Starting file refresh for courseId:', selectedCourseId)

          // Retry mechanism for file list refresh
          let retries = 0
          const maxRetries = 3
          let refreshData = null

          while (retries < maxRetries) {
            console.log(`Fetch attempt ${retries + 1} of ${maxRetries}`)
            const refreshResponse = await fetch(`/api/files/${selectedCourseId}`)
            refreshData = await refreshResponse.json()
            console.log(`Refresh attempt ${retries + 1}:`, { refreshData, selectedCourseId })

            if (refreshData.success && refreshData.files && refreshData.files.length > 0) {
              console.log('Files received:', refreshData.files)
              const converted = refreshData.files.map((f: any) => ({
                id: f.id,
                courseId: selectedCourseId,
                fileName: f.fileName,
                fileType: f.fileType,
                size: f.size,
                uploadedDate: f.uploadedDate,
                downloadUrl: f.downloadUrl,
              }))
              console.log('Converted files:', converted)
              setDbFiles(converted)
              break
            }

            retries++
            if (retries < maxRetries) {
              console.log(`Waiting 1 second before retry ${retries + 1}...`)
              await new Promise(resolve => setTimeout(resolve, 1000))
            }
          }

          if (!refreshData?.files || refreshData.files.length === 0) {
            console.warn('Failed to fetch files after retries')
          }
        } catch (error) {
          console.error('Error refreshing files:', error)
        }
      }

      // Wait for progress bar animation, then refresh files
      setTimeout(() => {
        setUploadProgress(0)
        setIsUploadMode(false)
        setIsUploading(false)
        console.log('Starting refresh after upload timeout')
        refreshFiles()
      }, 1500)
    } catch (err) {
      setUploadError(err instanceof Error ? err.message : "Upload failed. Please try again.")
      setIsUploading(false)
    }
  }, [selectedCourseId])

  const handleExitUploadMode = useCallback(() => {
    if (!isUploading) {
      setIsUploadMode(false)
      setUploadProgress(0)
      setUploadError(null)
    }
  }, [isUploading])

  return (
    <div className="flex h-[90vh] max-h-[700px] w-full max-w-[450px] overflow-hidden rounded-xl">
      {/* Sidebar Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/30"
          onClick={handleSidebarClose}
        />
      )}

      {/* Sidebar - Hidden by default on all screens */}
      <div
        className={`fixed left-0 top-0 z-50 h-full w-[80%] max-w-[280px] transform transition-transform duration-300 ease-in-out ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <CourseSidebar
          courses={courses}
          selectedCourseId={selectedCourseId}
          currentSort={courseSort}
          onCourseSelect={handleCourseSelect}
          onSortChange={setCourseSort}
          onClose={handleSidebarClose}
        />
      </div>

      {/* Main Content */}
      <div className="flex flex-1 flex-col gap-4">
        {/* Header with Icon and Text Button */}
        <div className="relative rounded-[16px] border border-[#262626] h-16 px-4 flex items-center justify-between overflow-hidden" style={{ borderWidth: '0.5px' }}>
          {/* Progress Bar Background */}
          {isUploading && (
            <div
              className="absolute inset-0 transition-all duration-300 ease-in-out"
              style={{
                width: `${uploadProgress}%`,
                backgroundColor:
                  uploadError ? "#7A0103" :
                  uploadProgress === 100 ? "#024700" : "#3a3a3a",
                zIndex: 0,
              }}
            />
          )}

          <Button
            variant="ghost"
            size="icon"
            onClick={() => {
              if (isUploadMode) {
                handleExitUploadMode()
              } else {
                setSidebarOpen(!sidebarOpen)
              }
            }}
            disabled={isUploading}
            className={`relative z-10 ${isUploading ? "opacity-50 cursor-not-allowed" : ""}`}
          >
            {isUploadMode ? (
              <ArrowLeft className="h-6 w-6" />
            ) : sidebarOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <IconMenu className="h-6 w-6" />
            )}
          </Button>
          {isUploading ? (
            <span className="relative z-10 text-xs text-[#f0f0f0]">
              {Math.round(uploadProgress) === 100 ? "Upload Complete" : `Uploading.. ${Math.round(Math.min(uploadProgress, 100))}%`}
            </span>
          ) : (
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                if (isUploadMode) {
                  handleExitUploadMode()
                } else {
                  setIsUploadMode(true)
                }
              }}
              disabled={!selectedCourse || isUploading}
              className={`relative z-10 ${isUploading ? "opacity-50 cursor-not-allowed" : ""}`}
            >
              <span className="text-xs">
                {isUploadMode ? "Back to Course" : "Upload"}
              </span>
            </Button>
          )}
        </div>

        {/* Content Area with View Switching */}
        <div className="flex flex-1 flex-col overflow-hidden relative rounded-[16px] border border-[#262626]" style={{ borderWidth: '0.5px' }}>
          {selectedCourse ? (
            <>
              {!isUploadMode && (
                <div
                  key="default-view"
                  className="view-container view-enter flex flex-1 flex-col overflow-hidden"
                >
                  <CourseHeader course={selectedCourse} />
                  <FileGrid
                    files={courseFiles}
                    currentSort={fileSort}
                    onSortChange={setFileSort}
                    onFileClick={handleFileClick}
                  />
                </div>
              )}

              {isUploadMode && (
                <div
                  key="upload-view"
                  className="view-container view-enter flex flex-1 flex-col overflow-auto"
                >
                  <UploadView
                    onUpload={handleUpload}
                    isUploading={isUploading}
                    error={uploadError}
                    courseCode={selectedCourse?.code}
                  />
                </div>
              )}
            </>
          ) : (
            <EmptyState />
          )}
        </div>
      </div>

      {/* File Preview Modal */}
      <FilePreviewModal
        file={selectedFile}
        open={fileModalOpen}
        onOpenChange={setFileModalOpen}
      />
    </div>
  )
}
