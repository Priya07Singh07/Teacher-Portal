import Link from "next/link"
import { pool } from "@/lib/db"

export default async function HomePage() {
  const teachers = await pool.query(`SELECT COUNT(*) FROM teachers`)
  const activities = await pool.query(`SELECT COUNT(*) FROM activities`)

  return (
    <div className="max-w-6xl mx-auto space-y-16">

      {/* HERO SECTION */}
      <section className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-3xl p-12 text-white shadow-xl">
        <h1 className="text-4xl font-bold mb-4">
          Welcome to SAVRA
        </h1>
        <p className="text-lg opacity-90 max-w-2xl">
          Smart analytics platform for tracking teacher performance,
          classroom activity, and institutional growth in real time.
        </p>

        <div className="mt-8 flex gap-4">
          <Link
            href="/dashboard"
            className="bg-white text-indigo-600 px-6 py-3 rounded-xl font-semibold shadow hover:scale-105 transition"
          >
            Go to Dashboard
          </Link>

          <Link
            href="/reports"
            className="bg-indigo-800 px-6 py-3 rounded-xl font-semibold shadow hover:scale-105 transition"
          >
            View Reports
          </Link>
        </div>
      </section>

      {/* STATS SECTION */}
      <section className="grid md:grid-cols-2 gap-8">
        <div className="bg-white rounded-3xl p-8 shadow-lg border">
          <p className="text-gray-500 text-sm">Total Teachers</p>
          <p className="text-4xl font-bold mt-3 text-indigo-600">
            {teachers.rows[0].count}
          </p>
        </div>

        <div className="bg-white rounded-3xl p-8 shadow-lg border">
          <p className="text-gray-500 text-sm">Total Activities</p>
          <p className="text-4xl font-bold mt-3 text-indigo-600">
            {activities.rows[0].count}
          </p>
        </div>
      </section>

      {/* QUICK ACCESS CARDS */}
      <section>
        <h2 className="text-xl font-semibold mb-6">
          Manage Platform
        </h2>

        <div className="grid md:grid-cols-3 gap-6">
          <Link
            href="/teachers"
            className="bg-white rounded-2xl p-6 shadow-md border hover:shadow-lg transition"
          >
            <h3 className="font-semibold text-lg">Teachers</h3>
            <p className="text-sm text-gray-500 mt-2">
              View and analyze teacher activity.
            </p>
          </Link>

          <Link
            href="/classroom"
            className="bg-white rounded-2xl p-6 shadow-md border hover:shadow-lg transition"
          >
            <h3 className="font-semibold text-lg">Classrooms</h3>
            <p className="text-sm text-gray-500 mt-2">
              Monitor classroom performance trends.
            </p>
          </Link>

          <Link
            href="/reports"
            className="bg-white rounded-2xl p-6 shadow-md border hover:shadow-lg transition"
          >
            <h3 className="font-semibold text-lg">Reports</h3>
            <p className="text-sm text-gray-500 mt-2">
              Generate filtered performance reports.
            </p>
          </Link>
        </div>
      </section>

    </div>
  )
}