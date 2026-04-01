import { Course } from "@/app/data/courses"

interface CourseHeaderProps {
  course: Course
}

// Dummy instructor data
const instructors: Record<string, string> = {
  "CPE-01TN": "Dr. Maria Santos",
  "CPE-02TN": "Engr. Juan Dela Cruz",
  "CPE-03TN": "Prof. Ana Maria Lopez",
  "CPE-04TN": "Dr. Robert Chen",
  "CPE-05TN": "Engr. Patricia Garcia",
}

export function CourseHeader({ course }: CourseHeaderProps) {
  const getYearSemesterLabel = () => {
    const yearLabel =
      course.year === 1
        ? "1st"
        : course.year === 2
          ? "2nd"
          : course.year === 3
            ? "3rd"
            : course.year === 4
              ? "4th"
              : "5th"

    const semLabel =
      course.semester === "Summer" ? "Summer" : `Sem ${course.semester === "1st" ? "1" : "2"}`

    return `Year ${course.year} ${semLabel}`
  }

  const instructor = instructors[course.id] || "Dr. John Smith"

  return (
    <div className="border-b border-[#2a2a2a] bg-[#111111] p-4">
      <p className="text-xs text-[#888888]">
        {course.code} • {course.units} Units • {getYearSemesterLabel()}
      </p>
      <p className="mt-2 text-sm font-normal text-[#f0f0f0]">{course.title}</p>
      <p className="mt-1 text-xs text-[#888888]">Instructor: {instructor}</p>
    </div>
  )
}
