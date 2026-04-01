import { Course } from "@/app/data/courses"

interface CourseHeaderProps {
  course: Course
}

export function CourseHeader({ course }: CourseHeaderProps) {
  return (
    <div className="border-b border-[#2a2a2a] bg-[#111111] p-4">
      <p className="text-sm font-normal text-[#c0c0c0]">{course.title}</p>
      <div className="mt-2 flex flex-wrap gap-2 text-xs text-[#888888]">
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
