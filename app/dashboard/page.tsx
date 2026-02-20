export const dynamic = "force-dynamic"

import { getTotals, getTeacherStats, getWeeklyTrend } from "@/lib/dashboard"
import WeeklyChart from "@/components/WeeklyChart"
import TeacherSelector from "@/components/TeacherSelector"
import TeacherBarChart from "@/components/TeacherBarChart"
import { getTopTeacher } from "@/lib/dashboard"
import Header from "@/components/Header"

<Header />

export default async function Dashboard({searchParams,}:{searchParams:{range?:string}}) {
  const range = searchParams.range || "all"

const totals = await getTotals(range)
const teachers = await getTeacherStats(range)
const weekly = await getWeeklyTrend(range)
const topTeacher = await getTopTeacher(range)



  return (
<div className=" bg-gray-100">
  <div className="max-w-6xl mx-auto p-10 space-y-16">
      <h1 className="text-3xl font-bold">Teacher Insights</h1>

      <div className="flex gap-4 mb-6">
  <a
    href="/dashboard?range=all"
    className={`px-4 py-2 rounded-lg ${
      range === "all"
        ? "bg-indigo-600 text-white"
        : "bg-gray-200"
    }`}
  >
    All Time
  </a>

  <a
    href="/dashboard?range=week"
    className={`px-4 py-2 rounded-lg ${
      range === "week"
        ? "bg-indigo-600 text-white"
        : "bg-gray-200"
    }`}
  >
    This Week
  </a>

  <a
    href="/dashboard?range=month"
    className={`px-4 py-2 rounded-lg ${
      range === "month"
        ? "bg-indigo-600 text-white"
        : "bg-gray-200"
    }`}
  >
    This Month
  </a>
</div>

<div className="bg-white p-8 shadow-xl rounded-2xl border border-gray-200">
  <p className="text-sm text-gray-500 uppercase tracking-wider">
    Top Performing Teacher
  </p>

  <div className="mt-4 flex items-center justify-between">
    <div>
      <p className="text-3xl font-bold text-indigo-600">
        {topTeacher?.name}
      </p>
      <p className="text-gray-500 mt-1">
        {topTeacher?.total} total activities
      </p>
    </div>

    <div className="text-5xl">
      🏆
    </div>
  </div>
</div>



      {/* Top Cards */}
<div className="grid grid-cols-3 gap-8">
         <Card title="Active Teachers" value={5} color="purple" />
  <Card title="Lessons Created" value={totals.lessons} color="green" />
  <Card title="Assessments Made" value={totals.assessments} color="yellow" />
  <Card title="Quizzes Conducted" value={totals.quizzes} color="orange" />
      </div>

      <div className="grid grid-cols-3 gap-6 mt-10">
  <div className="col-span-2 bg-white p-8 rounded-2xl shadow">
    <h2 className="font-semibold mb-4">Class-wise Breakdown</h2>
    <WeeklyChart data={weekly} />
  </div>

  <div className="bg-white p-8 rounded-2xl shadow">
    <h2 className="font-semibold mb-4">Recent Activity</h2>
    <p className="text-gray-500">
      No recent activity
    </p>
  </div>
</div>


      {/* Weekly Chart */}
      <hr className="border-gray-200" />

      <div>
        <h2 className="text-xl font-semibold mb-4">Weekly Activity</h2>
        <WeeklyChart data={weekly} />
      </div>

      {/* Teacher Selector */}
      <hr className="border-gray-200" />

      <div>
  <h2 className="text-xl font-semibold mb-6">
    Per Teacher Analysis
  </h2>

  <TeacherBarChart data={teachers} />
</div>

    </div>
    </div>
  )
}

function Card({
  title,
  value,
  color,
}: {
  title: string
  value: number
  color: string
}) {
  return (
    <div className={`p-6 rounded-2xl shadow bg-${color}-100`}>
      <p className="text-sm text-gray-600">{title}</p>
      <p className="text-4xl font-bold mt-3">{value}</p>
    </div>
    
  )
}



