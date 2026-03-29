import { Course } from "@/app/data/courses"

interface CourseHeaderProps {
  course: Course
}

export function CourseHeader({ course }: CourseHeaderProps) {
  return (
    <div className="border-b border-gray-200 p-6">
      <h1 className="text-base font-semibold text-gray-900">{course.code}</h1>
      <p className="mt-1 text-sm font-normal text-gray-700">{course.title}</p>
      <div className="mt-2 flex flex-wrap gap-4 text-xs text-gray-500">
        <span>{course.units} units</span>
        <span>
          {course.year}
          {course.year === 1
            ? "st"
            : course.year === 2
              ? "nd"
              : course.year === 3
                ? "rd"
                : "th"}{" "}
          Year
        </span>
        <span>{course.semester} Semester</span>
      </div>
    </div>
  )
}
