"use client"

import { useMemo } from "react"
import { Course } from "@/app/data/courses"
import { ScrollArea } from "@/components/ui/scroll-area"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Button } from "@/components/ui/button"
import { ChevronDown } from "lucide-react"

type CourseSortType =
  | "year-semester-code"
  | "code-az"
  | "title-az"
  | "year"

interface CourseSidebarProps {
  courses: Course[]
  selectedCourseId: string | null
  currentSort: CourseSortType
  onCourseSelect: (courseId: string) => void
  onSortChange: (sort: CourseSortType) => void
  onClose?: () => void
}

export function CourseSidebar({
  courses,
  selectedCourseId,
  currentSort,
  onCourseSelect,
  onSortChange,
  onClose,
}: CourseSidebarProps) {
  const sortedCourses = useMemo(() => {
    const sorted = [...courses]

    switch (currentSort) {
      case "code-az":
        return sorted.sort((a, b) => a.code.localeCompare(b.code))
      case "title-az":
        return sorted.sort((a, b) => a.title.localeCompare(b.title))
      case "year":
        return sorted.sort((a, b) => a.year - b.year)
      case "year-semester-code":
      default:
        return sorted.sort((a, b) => {
          if (a.year !== b.year) return a.year - b.year
          const semesterOrder = { "1st": 0, "2nd": 1, Summer: 2 }
          if (
            semesterOrder[a.semester as keyof typeof semesterOrder] !==
            semesterOrder[b.semester as keyof typeof semesterOrder]
          ) {
            return (
              semesterOrder[a.semester as keyof typeof semesterOrder] -
              semesterOrder[b.semester as keyof typeof semesterOrder]
            )
          }
          return a.code.localeCompare(b.code)
        })
    }
  }, [courses, currentSort])

  const sortLabels: Record<CourseSortType, string> = {
    "year-semester-code": "Default",
    "code-az": "Code (A-Z)",
    "title-az": "Title (A-Z)",
    year: "Year",
  }

  const handleCourseSelect = (courseId: string) => {
    onCourseSelect(courseId)
    if (onClose) {
      onClose()
    }
  }

  return (
    <div className="flex h-full flex-col border-r border-gray-200 bg-white">
      <div className="border-b border-gray-200 p-4">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" size="sm" className="w-full justify-between gap-2">
              <span className="text-xs font-medium">
                {sortLabels[currentSort]}
              </span>
              <ChevronDown className="h-3 w-3" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="start" className="w-56">
            <DropdownMenuItem onClick={() => onSortChange("year-semester-code")}>
              Default (Year → Semester → Code)
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => onSortChange("code-az")}>
              Code (A-Z)
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => onSortChange("title-az")}>
              Title (A-Z)
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => onSortChange("year")}>
              Year
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      <ScrollArea className="flex-1">
        <div className="p-2">
          {sortedCourses.map((course) => (
            <button
              key={course.id}
              onClick={() => handleCourseSelect(course.id)}
              className={`w-full rounded-md px-3 py-2 text-left transition-colors ${
                selectedCourseId === course.id
                  ? "border-l-4 border-gray-900 bg-gray-100"
                  : "hover:bg-gray-50"
              }`}
            >
              <div className="flex flex-col gap-0.5">
                <p className="text-xs font-semibold text-gray-900">
                  {course.code}
                </p>
                <p className="text-xs text-gray-600">{course.title}</p>
                <p className="text-xs text-gray-400">
                  {course.units} units • Year {course.year}
                </p>
              </div>
            </button>
          ))}
        </div>
      </ScrollArea>
    </div>
  )
}
