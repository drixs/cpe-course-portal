export interface Course {
  id: string
  code: string
  title: string
  units: number
  year: 1 | 2 | 3 | 4 | 5
  semester: "1st" | "2nd" | "Summer"
}

export const courses: Course[] = [
  // Year 1 - 2nd Semester
  {
    id: "CPE-01TN",
    code: "CPE 01TN",
    title: "Computer Hardware Fundamentals",
    units: 3.0,
    year: 1,
    semester: "2nd",
  },

  // Year 2 - 1st Semester
  {
    id: "CPE-02TN",
    code: "CPE 02TN",
    title: "Cisco Certified Network Administrator 1",
    units: 3.0,
    year: 2,
    semester: "1st",
  },

  // Year 2 - 2nd Semester
  {
    id: "CPE-03TN",
    code: "CPE 03TN",
    title: "Cisco Certified Network Administrator 2",
    units: 3.0,
    year: 2,
    semester: "2nd",
  },

  // Year 3 - 1st Semester
  {
    id: "CPE-311N",
    code: "CPE 311N",
    title: "Introduction to Programming",
    units: 4.0,
    year: 3,
    semester: "1st",
  },
  {
    id: "CPE-312",
    code: "CPE 312",
    title: "Advanced Engineering Mathematics for COME",
    units: 3.0,
    year: 3,
    semester: "1st",
  },
  {
    id: "CPE-313N",
    code: "CPE 313N",
    title: "Electronics Engineering 1 for CPE",
    units: 4.0,
    year: 3,
    semester: "1st",
  },
  {
    id: "CPE-314N",
    code: "CPE 314N",
    title: "PCB Design and Fabrication",
    units: 3.0,
    year: 3,
    semester: "1st",
  },

  // Year 3 - 2nd Semester
  {
    id: "CPE-321N",
    code: "CPE 321N",
    title: "Logic Circuits Switching Theory",
    units: 4.0,
    year: 3,
    semester: "2nd",
  },
  {
    id: "CPE-323N",
    code: "CPE 323N",
    title: "Electronics II (Operational Amplifiers)",
    units: 4.0,
    year: 3,
    semester: "2nd",
  },
  {
    id: "CPE-324N",
    code: "CPE 324N",
    title: "Data Structures and Algorithms",
    units: 4.0,
    year: 3,
    semester: "2nd",
  },
  {
    id: "CPE-326",
    code: "CPE 326",
    title: "Numerical Methods and Techniques",
    units: 3.0,
    year: 3,
    semester: "2nd",
  },

  // Year 4 - 1st Semester
  {
    id: "CPE-410",
    code: "CPE 410",
    title: "Principles of Communication",
    units: 3.0,
    year: 4,
    semester: "1st",
  },
  {
    id: "CPE-411N",
    code: "CPE 411N",
    title: "Sequential Systems",
    units: 4.0,
    year: 4,
    semester: "1st",
  },
  {
    id: "CPE-412N",
    code: "CPE 412N",
    title: "Digital Machine Design",
    units: 4.0,
    year: 4,
    semester: "1st",
  },
  {
    id: "CPE-414N",
    code: "CPE 414N",
    title: "Object Oriented Approach in Programming",
    units: 4.0,
    year: 4,
    semester: "1st",
  },
  {
    id: "CPE-415N",
    code: "CPE 415N",
    title: "Computer Organization and Architecture",
    units: 4.0,
    year: 4,
    semester: "1st",
  },
  {
    id: "CPE-416",
    code: "CPE 416",
    title: "Signals and Systems",
    units: 3.0,
    year: 4,
    semester: "1st",
  },

  // Year 4 - 2nd Semester
  {
    id: "CPE-420",
    code: "CPE 420",
    title: "Data Communications for COME",
    units: 3.0,
    year: 4,
    semester: "2nd",
  },
  {
    id: "CPE-422N",
    code: "CPE 422N",
    title: "Operating Systems",
    units: 3.0,
    year: 4,
    semester: "2nd",
  },
  {
    id: "CPE-425N",
    code: "CPE 425N",
    title: "SAD with Software Engineering Concepts",
    units: 3.0,
    year: 4,
    semester: "2nd",
  },
  {
    id: "CPE-426N",
    code: "CPE 426N",
    title: "Embedded Systems 1 (16-bit MCU)",
    units: 4.0,
    year: 4,
    semester: "2nd",
  },
  {
    id: "CPE-428N",
    code: "CPE 428N",
    title: "Control Systems with Intro to Robotics",
    units: 4.0,
    year: 4,
    semester: "2nd",
  },

  // Year 5 - 1st Semester
  {
    id: "CPE-512N",
    code: "CPE 512N",
    title: "Embedded Systems 2 (32-bit ARM)",
    units: 4.0,
    year: 5,
    semester: "1st",
  },
  {
    id: "CPE-513N",
    code: "CPE 513N",
    title: "Elements of Research",
    units: 3.0,
    year: 5,
    semester: "1st",
  },
  {
    id: "CPE-516N",
    code: "CPE 516N",
    title: "Digital Signal Processing",
    units: 4.0,
    year: 5,
    semester: "1st",
  },

  // Year 5 - 2nd Semester
  {
    id: "CPE-521N",
    code: "CPE 521N",
    title: "Research Project",
    units: 2.0,
    year: 5,
    semester: "2nd",
  },
  {
    id: "CPE-522",
    code: "CPE 522",
    title: "Seminars and Plant Visits",
    units: 1.0,
    year: 5,
    semester: "2nd",
  },
  {
    id: "CPE-523",
    code: "CPE 523",
    title: "Engineering Ethics",
    units: 3.0,
    year: 5,
    semester: "2nd",
  },
  {
    id: "CPE-526N",
    code: "CPE 526N",
    title: "Technopreneurship",
    units: 2.0,
    year: 5,
    semester: "2nd",
  },

  // Year 5 - Summer
  {
    id: "CPE-500",
    code: "CPE 500",
    title: "On the Job Training",
    units: 2.0,
    year: 5,
    semester: "Summer",
  },
]
