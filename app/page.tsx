"use client"

import { useState, useMemo, useCallback, useEffect } from "react"
import { courses } from "@/app/data/courses"
import { files } from "@/app/data/files"
import { CourseSidebar } from "@/components/CourseSidebar"
import { CourseHeader } from "@/components/CourseHeader"
import { FileGrid } from "@/components/FileGrid"
import { FilePreviewModal } from "@/components/FilePreviewModal"
import { EmptyState } from "@/components/EmptyState"
import { Button } from "@/components/ui/button"
import { CourseFile } from "@/app/data/files"
import { Menu, X } from "lucide-react"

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

    // Check if desktop on mount
    const checkDesktop = () => {
      setIsDesktop(window.innerWidth > 768)
      setSidebarOpen(window.innerWidth > 768)
    }
    checkDesktop()
    window.addEventListener("resize", checkDesktop)
    return () => window.removeEventListener("resize", checkDesktop)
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

  const courseFiles = useMemo(
    () => files.filter((f) => f.courseId === selectedCourseId),
    [selectedCourseId]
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
    <div className="flex h-[90vh] max-h-[700px] w-full max-w-[400px] overflow-hidden rounded-xl bg-[#111111]">
      {/* Desktop Sidebar */}
      <div className="hidden w-56 md:flex md:flex-col">
        <CourseSidebar
          courses={courses}
          selectedCourseId={selectedCourseId}
          currentSort={courseSort}
          onCourseSelect={handleCourseSelect}
          onSortChange={setCourseSort}
        />
      </div>

      {/* Mobile/Tablet Sidebar Overlay */}
      {!isDesktop && sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/30 md:hidden"
          onClick={handleSidebarClose}
        />
      )}

      {/* Mobile Sidebar */}
      <div
        className={`fixed left-0 top-0 z-50 h-full w-[80%] max-w-[280px] transform bg-[#111111] transition-transform duration-300 ease-in-out md:hidden ${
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
        {/* Mobile Header with Hamburger */}
        <div className="flex items-center gap-4 border-b border-[#2a2a2a] bg-[#111111] p-4 md:hidden">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setSidebarOpen(!sidebarOpen)}
          >
            {sidebarOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </Button>
          <p className="text-sm font-medium text-[#f0f0f0]">
            {selectedCourse ? selectedCourse.code : "Course Portal"}
          </p>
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
    </div>
  )
}
