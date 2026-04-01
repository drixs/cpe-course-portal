import { Course } from "@/app/data/courses"

interface CourseHeaderProps {
  course: Course
}

export function CourseHeader({ course }: CourseHeaderProps) {
  return (
    <div className="border-b border-[#2a2a2a] bg-[#111111] p-2">
      <h1 className="text-base font-semibold text-[#f0f0f0]">{course.code}</h1>
      <p className="mt-1 text-sm font-normal text-[#c0c0c0]">{course.title}</p>
      <div className="mt-2 flex flex-wrap gap-4 text-xs text-[#888888]">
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
