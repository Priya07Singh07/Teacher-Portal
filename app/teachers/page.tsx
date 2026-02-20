import Link from "next/link"
import { getTeacherStats, getTeacherTrends } from "@/lib/dashboard"
import Sparkline from "@/components/Sparkline"



export default async function TeachersPage() {
const teachers = await getTeacherStats("all")
const trends = await getTeacherTrends()

function buildTrendData(teacherId: string) {
  return trends
    .filter((t: any) => t.teacher_id === teacherId)
    .map((t: any) => ({
      day: t.day,
      count: Number(t.count),
    }))
}


 return (
  <div className="space-y-12">
    <h1 className="text-3xl font-bold">Teachers</h1>

    <div className="grid grid-cols-3 gap-8">
      {teachers.map((teacher: any) => {
        const total =
          Number(teacher.lessons) +
          Number(teacher.quizzes) +
          Number(teacher.assessments)

        return (
          <Link
            key={teacher.id}
            href={`/teachers/${teacher.id}`}
            className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition border border-gray-100"
          >
            {/* Top */}
            <div className="flex justify-between items-center">
              <h2 className="text-lg font-semibold text-indigo-600">
                {teacher.name}
              </h2>

              <div className="text-2xl font-bold">
                {total}
              </div>
            </div>

            {/* Sparkline */}
            <div className="mt-4">
              <Sparkline data={buildTrendData(teacher.id)} />
            </div>

            {/* Divider */}
            <div className="my-6 border-t" />

            {/* Stats */}
            <div className="grid grid-cols-3 text-center text-sm">
              <div>
                <p className="text-gray-500">Lessons</p>
                <p className="font-semibold">{teacher.lessons}</p>
              </div>

              <div>
                <p className="text-gray-500">Quizzes</p>
                <p className="font-semibold">{teacher.quizzes}</p>
              </div>

              <div>
                <p className="text-gray-500">Assessments</p>
                <p className="font-semibold">{teacher.assessments}</p>
              </div>
            </div>
          </Link>
        )
      })}
    </div>
  </div>
)

}
