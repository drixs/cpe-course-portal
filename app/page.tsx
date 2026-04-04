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
  const [experimentalProgressIndex, setExperimentalProgressIndex] = useState(0)
  const [isSimulating, setIsSimulating] = useState(false)
  const [simulatedProgress, setSimulatedProgress] = useState(0)
  const progressValues = [0, 30, 60, 80, 100]
  const currentExperimentalProgress = isSimulating ? simulatedProgress : progressValues[experimentalProgressIndex]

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

  // Simulate progress from 0 to 100
  useEffect(() => {
    if (!isSimulating) return

    const interval = setInterval(() => {
      setSimulatedProgress((prev) => {
        if (prev >= 100) {
          setIsSimulating(false)
          return 100
        }
        return prev + 10
      })
    }, 300)

    return () => clearInterval(interval)
  }, [isSimulating])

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

  const handleUpload = useCallback(async (file: File, password: string) => {
    if (!selectedCourseId) {
      setUploadError("Please select a course first")
      return
    }

    setIsUploading(true)
    setUploadError(null)
    setUploadProgress(0)

    try {
      const formData = new FormData()
      formData.append("password", password)
      formData.append("courseId", selectedCourseId)
      formData.append("file", file)

      const xhr = new XMLHttpRequest()

      // Track upload progress
      xhr.upload.addEventListener("progress", (e) => {
        if (e.lengthComputable) {
          const percentComplete = (e.loaded / e.total) * 100
          setUploadProgress(percentComplete)
        }
      })

      // Handle completion
      xhr.addEventListener("load", () => {
        if (xhr.status === 200) {
          const response = JSON.parse(xhr.responseText)
          if (response.success) {
            setUploadProgress(100)
            // Wait for progress bar to complete animation
            setTimeout(async () => {
              setUploadProgress(0)
              setIsUploadMode(false)
              setIsUploading(false)
              // Refresh file list
              const refreshResponse = await fetch(`/api/files/${selectedCourseId}`)
              const refreshData = await refreshResponse.json()
              if (refreshData.success && refreshData.files) {
                const converted = refreshData.files.map((f: any) => ({
                  id: f.id,
                  courseId: selectedCourseId,
                  fileName: f.fileName,
                  fileType: f.fileType,
                  size: f.size,
                  uploadedDate: f.uploadedDate,
                  downloadUrl: f.downloadUrl,
                }))
                setDbFiles(converted)
              }
            }, 500)
          } else {
            setUploadError(response.error || "Upload failed")
            setIsUploading(false)
          }
        } else {
          const response = JSON.parse(xhr.responseText)
          setUploadError(response.error || "Upload failed")
          setIsUploading(false)
        }
      })

      xhr.addEventListener("error", () => {
        setUploadError("Network error. Please check your connection and try again.")
        setIsUploading(false)
      })

      xhr.open("POST", "/api/upload")
      xhr.send(formData)
    } catch (err) {
      setUploadError("Upload failed. Please try again.")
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
          {(isUploading || experimentalProgressIndex > 0 || isSimulating) && (
            <div
              className="absolute inset-0 transition-all duration-200 ease-in-out"
              style={{
                width: `${isUploading ? uploadProgress : currentExperimentalProgress}%`,
                backgroundColor:
                  uploadError ? "#7A0103" :
                  (isUploading ? uploadProgress : currentExperimentalProgress) === 100 ? "#024700" : "#3a3a3a",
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
          {(isUploading || isSimulating || experimentalProgressIndex > 0) ? (
            <span className="relative z-10 text-xs text-[#f0f0f0]">
              {(isUploading ? uploadProgress : currentExperimentalProgress) === 100 ? "Upload Complete" : `Uploading.. ${isUploading ? uploadProgress : currentExperimentalProgress}%`}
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

      {/* Experimental Progress Controls */}
      <div className="fixed bottom-4 right-4 flex gap-2">
        <Button
          variant="outline"
          size="sm"
          onClick={() =>
            setExperimentalProgressIndex((prev) =>
              prev > 0 ? prev - 1 : 0
            )
          }
          disabled={experimentalProgressIndex === 0}
        >
          - Progress
        </Button>
        <Button
          variant="outline"
          size="sm"
          onClick={() =>
            setExperimentalProgressIndex((prev) =>
              prev < progressValues.length - 1 ? prev + 1 : prev
            )
          }
          disabled={experimentalProgressIndex === progressValues.length - 1}
        >
          + Progress
        </Button>
        <Button
          variant="outline"
          size="sm"
          onClick={() => {
            setSimulatedProgress(0)
            setIsSimulating(true)
          }}
          disabled={isSimulating}
        >
          Simulate Progress
        </Button>
        <span className="flex items-center px-2 text-xs text-[#888888]">
          {currentExperimentalProgress}%
        </span>
      </div>
    </div>
  )
}
