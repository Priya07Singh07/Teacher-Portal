import Link from "next/link"
import { getClassStats } from "@/lib/dashboard"

export default async function ClassroomsPage() {
  const classes = await getClassStats()

  return (
    <div className="space-y-12">
      <h1 className="text-3xl font-bold">Classrooms</h1>

      <div className="grid grid-cols-3 gap-8">
        {classes.map((cls: any) => (
          <Link
            key={cls.class}
            href={`/classrooms/${cls.class}`}
            className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition border border-gray-100"
          >
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-semibold text-indigo-600">
                Grade {cls.class}
              </h2>
              <span className="text-2xl font-bold">
                {cls.total}
              </span>
            </div>

            <div className="my-6 border-t" />

            <div className="grid grid-cols-3 text-center text-sm">
              <div>
                <p className="text-gray-500">Lessons</p>
                <p className="font-semibold">{cls.lessons}</p>
              </div>
              <div>
                <p className="text-gray-500">Quizzes</p>
                <p className="font-semibold">{cls.quizzes}</p>
              </div>
              <div>
                <p className="text-gray-500">Assessments</p>
                <p className="font-semibold">{cls.assessments}</p>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}
