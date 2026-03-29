export interface Course {
  id: string
  code: string
  title: string
  units: number
  year: 1 | 2 | 3 | 4 | 5
  semester: "1st" | "2nd" | "Summer"
}

export const courses: Course[] = [
  {
    id: "CPE-01TN",
    code: "CPE 01TN",
    title: "Introduction to Computing",
    units: 3.0,
    year: 1,
    semester: "1st",
  },
  {
    id: "CPE-02TN",
    code: "CPE 02TN",
    title: "CISCO Certified Network Administrator 1",
    units: 3.0,
    year: 1,
    semester: "2nd",
  },
  {
    id: "CPE-03TN",
    code: "CPE 03TN",
    title: "Information Technology Essentials",
    units: 3.0,
    year: 1,
    semester: "2nd",
  },
  {
    id: "CPE-311N",
    code: "CPE 311N",
    title: "Introduction to Programming",
    units: 4.0,
    year: 2,
    semester: "1st",
  },
  {
    id: "CPE-312N",
    code: "CPE 312N",
    title: "Object-Oriented Programming",
    units: 4.0,
    year: 2,
    semester: "2nd",
  },
  {
    id: "CPE-314N",
    code: "CPE 314N",
    title: "Data Structures and Algorithms",
    units: 3.0,
    year: 2,
    semester: "2nd",
  },
  {
    id: "CPE-331N",
    code: "CPE 331N",
    title: "Database Management Systems",
    units: 3.0,
    year: 3,
    semester: "1st",
  },
  {
    id: "CPE-332N",
    code: "CPE 332N",
    title: "Web Development",
    units: 3.0,
    year: 3,
    semester: "1st",
  },
  {
    id: "CPE-334N",
    code: "CPE 334N",
    title: "Software Engineering",
    units: 3.0,
    year: 3,
    semester: "2nd",
  },
  {
    id: "CPE-411N",
    code: "CPE 411N",
    title: "Network Security",
    units: 3.0,
    year: 4,
    semester: "1st",
  },
  {
    id: "CPE-412N",
    code: "CPE 412N",
    title: "Cloud Computing",
    units: 3.0,
    year: 4,
    semester: "2nd",
  },
  {
    id: "CPE-511N",
    code: "CPE 511N",
    title: "Capstone Project",
    units: 3.0,
    year: 5,
    semester: "1st",
  },
]
