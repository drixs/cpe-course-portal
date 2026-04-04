import { Course } from "@/app/data/courses"
import { instructors } from "@/app/data/instructors"

interface CourseHeaderProps {
  course: Course
}

export function CourseHeader({ course }: CourseHeaderProps) {
  const getYearSemesterLabel = () => {
    const semLabel =
      course.semester === "Summer" ? "Summer" : `Sem ${course.semester === "1st" ? "1" : "2"}`

    return `Year ${course.year} ${semLabel}`
  }

  const instructor = instructors[course.code] || "TBA"

  return (
    <div className="border-b border-[#2a2a2a] bg-[#111111] p-4">
      <p className="text-xs text-[#888888]">
        {course.code} • {course.units} Units • {getYearSemesterLabel()}
      </p>
      <p className="mt-2 text-sm font-normal text-[#f0f0f0]">{course.title}</p>
      <p className="mt-1 text-xs text-[#888888]">{instructor}</p>
    </div>
  )
}
