import Link from "next/link"
import { getTeacherStats } from "@/lib/dashboard"

function getPerformanceLevel(total: number) {
  if (total >= 10) return { label: "High", color: "bg-green-100 text-green-700" }
  if (total >= 5) return { label: "Medium", color: "bg-yellow-100 text-yellow-700" }
  return { label: "Low", color: "bg-red-100 text-red-700" }
}

function getInitials(name: string) {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
}

export default async function TeachersPage() {
  const teachers = await getTeacherStats("all")

  return (
    <div className="space-y-12">
      <h1 className="text-3xl font-bold">Teachers</h1>

      <div className="grid grid-cols-3 gap-8">
        {teachers.map((teacher: any) => {
          const total =
            Number(teacher.lessons) +
            Number(teacher.quizzes) +
            Number(teacher.assessments)

          const performance = getPerformanceLevel(total)

          return (
            <Link
              key={teacher.id}
              href={`/teachers/${teacher.id}`}
              className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition border border-gray-100"
            >
              {/* Top Section */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-indigo-100 flex items-center justify-center font-bold text-indigo-600">
                    {getInitials(teacher.name)}
                  </div>

                  <div>
                    <h2 className="text-lg font-semibold">
                      {teacher.name}
                    </h2>
                    <span
                      className={`text-xs px-3 py-1 rounded-full ${performance.color}`}
                    >
                      {performance.label} Activity
                    </span>
                  </div>
                </div>

                <div className="text-2xl font-bold text-indigo-600">
                  {total}
                </div>
              </div>

              {/* Divider */}
              <div className="my-6 border-t" />

              {/* Stats Grid */}
              <div className="grid grid-cols-3 text-center text-sm">
                <div>
                  <p className="text-gray-500">Lessons</p>
                  <p className="font-semibold">
                    {teacher.lessons}
                  </p>
                </div>

                <div>
                  <p className="text-gray-500">Quizzes</p>
                  <p className="font-semibold">
                    {teacher.quizzes}
                  </p>
                </div>

                <div>
                  <p className="text-gray-500">Assessments</p>
                  <p className="font-semibold">
                    {teacher.assessments}
                  </p>
                </div>
              </div>
            </Link>
          )
        })}
      </div>
    </div>
  )
}
