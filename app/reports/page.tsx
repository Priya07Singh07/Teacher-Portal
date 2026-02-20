import { pool } from "@/lib/db"

export default async function ReportsPage(props: {
  searchParams: Promise<{
    range?: string
    teacherId?: string
    classId?: string
    type?: string
  }>
}) {
  const searchParams = await props.searchParams

  const range = searchParams.range || "all"
  const teacherId = searchParams.teacherId
  const classId = searchParams.classId
  const type = searchParams.type

  let conditions: string[] = []
  let values: any[] = []
  let index = 1

  // RANGE FILTER
  if (range === "week") {
    conditions.push(`a.created_at >= NOW() - INTERVAL '7 days'`)
  }

  if (range === "month") {
    conditions.push(`a.created_at >= NOW() - INTERVAL '30 days'`)
  }

  // TEACHER FILTER
  if (teacherId) {
    conditions.push(`a.teacher_id = $${index++}`)
    values.push(teacherId)
  }

  // CLASS FILTER
  if (classId) {
    conditions.push(`a.class = $${index++}`)
    values.push(classId)
  }

  // TYPE FILTER
  if (type) {
    conditions.push(`a.activity_type = $${index++}`)
    values.push(type)
  }

  let query = `
    SELECT 
      a.class,
      a.subject,
      a.activity_type,
      a.created_at,
      t.name AS teacher_name
    FROM activities a
    JOIN teachers t ON a.teacher_id = t.id
  `

  if (conditions.length > 0) {
    query += ` WHERE ` + conditions.join(" AND ")
  }

  query += ` ORDER BY a.created_at DESC`

  const result = await pool.query(query, values)
  const data = result.rows

  // Fetch teachers for dropdown
  const teachersResult = await pool.query(`
    SELECT id, name FROM teachers ORDER BY name
  `)

  const teachers = teachersResult.rows

  return (
    <div className="space-y-12">
      <h1 className="text-3xl font-bold">Reports</h1>

      {/* FILTER FORM */}
      <form method="GET" className="flex gap-4 flex-wrap">

        <select name="range" defaultValue={range} className="border p-2 rounded-lg">
          <option value="all">All</option>
          <option value="week">This Week</option>
          <option value="month">This Month</option>
        </select>

        <select name="teacherId" defaultValue={teacherId} className="border p-2 rounded-lg">
          <option value="">All Teachers</option>
          {teachers.map((t: any) => (
            <option key={t.id} value={t.id}>
              {t.name}
            </option>
          ))}
        </select>

        <input
          type="text"
          name="classId"
          placeholder="Class"
          defaultValue={classId}
          className="border p-2 rounded-lg"
        />

        <select name="type" defaultValue={type} className="border p-2 rounded-lg">
          <option value="">All Types</option>
          <option value="lesson">Lesson</option>
          <option value="quiz">Quiz</option>
          <option value="assessment">Assessment</option>
        </select>

        <button className="bg-indigo-600 text-white px-4 rounded-lg">
          Apply
        </button>
      </form>

      {/* RESULT COUNT */}
      <div className="text-sm text-gray-600">
        Showing {data.length} results
      </div>

      {/* TABLE */}
      <div className="bg-white shadow-xl rounded-2xl border border-gray-200 overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-100 text-left">
            <tr>
              <th className="p-4">Teacher</th>
              <th className="p-4">Class</th>
              <th className="p-4">Subject</th>
              <th className="p-4">Type</th>
              <th className="p-4">Date</th>
            </tr>
          </thead>

          <tbody>
            {data.length === 0 ? (
              <tr>
                <td colSpan={5} className="p-6 text-center text-gray-500">
                  No records found
                </td>
              </tr>
            ) : (
              data.map((row: any, index: number) => (
                <tr key={index} className="border-t hover:bg-gray-50">
                  <td className="p-4">{row.teacher_name}</td>
                  <td className="p-4">{row.class}</td>
                  <td className="p-4">{row.subject}</td>
                  <td className="p-4 capitalize">{row.activity_type}</td>
                  <td className="p-4">
                    {new Date(row.created_at).toLocaleDateString()}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}