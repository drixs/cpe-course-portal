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
    <div className="px-4 py-5 flex flex-col gap-1" style={{ borderBottom: '0.5px solid #262626' }}>
      <p style={{ fontSize: '16px', color: '#ffffff', lineHeight: '130%' }}>{course.title}</p>
      <p style={{ fontSize: '15px', color: '#5D5D5D' }}>
        {course.code} • {course.units} Units • {getYearSemesterLabel()}
      </p>
      <p style={{ fontSize: '13px', color: '#5D5D5D' }}>{instructor}</p>
    </div>
  )
}
