"use client"

import { useState, useMemo, useCallback, useEffect } from "react"
import { courses } from "@/app/data/courses"
import { files } from "@/app/data/files"
import { CourseSidebar } from "@/components/CourseSidebar"
import { CourseHeader } from "@/components/CourseHeader"
import { FileGrid } from "@/components/FileGrid"
import { FilePreviewModal } from "@/components/FilePreviewModal"
import { EmptyState } from "@/components/EmptyState"
import { UploadModal } from "@/components/UploadModal"
import { Button } from "@/components/ui/button"
import { CourseFile } from "@/app/data/files"
import { Menu, X, Upload } from "lucide-react"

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
  const [uploadModalOpen, setUploadModalOpen] = useState(false)
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [isDesktop, setIsDesktop] = useState(true)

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

  return (
    <div className="flex h-[90vh] max-h-[700px] w-full max-w-[450px] overflow-hidden rounded-xl border border-[#2a2a2a] bg-[#111111]">
      {/* Sidebar Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/30"
          onClick={handleSidebarClose}
        />
      )}

      {/* Sidebar - Hidden by default on all screens */}
      <div
        className={`fixed left-0 top-0 z-50 h-full w-[80%] max-w-[280px] transform bg-[#111111] transition-transform duration-300 ease-in-out ${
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
      <div className="flex flex-1 flex-col">
        {/* Header with Hamburger and Upload */}
        <div className="flex items-center justify-between border-b border-[#2a2a2a] bg-[#111111] p-4">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setSidebarOpen(!sidebarOpen)}
          >
            {sidebarOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </Button>
          <Button
            variant="outline"
            size="sm"
            className="gap-2"
            onClick={() => setUploadModalOpen(true)}
            disabled={!selectedCourse}
          >
            <Upload className="h-4 w-4" />
            <span className="text-xs">Upload</span>
          </Button>
        </div>

        {/* Content Area */}
        <div className="flex flex-1 flex-col overflow-hidden">
          {selectedCourse ? (
            <>
              <CourseHeader course={selectedCourse} />
              <FileGrid
                files={courseFiles}
                currentSort={fileSort}
                onSortChange={setFileSort}
                onFileClick={handleFileClick}
              />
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

      {/* Upload Modal */}
      <UploadModal
        open={uploadModalOpen}
        onOpenChange={setUploadModalOpen}
        selectedCourseId={selectedCourseId}
        courseCode={selectedCourse?.code}
      />
    </div>
  )
}
