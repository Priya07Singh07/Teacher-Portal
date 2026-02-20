import { pool } from "@/lib/db"

export default async function ClassDetail({
  params,
}: {
  params: { id: string }
}) {
  const result = await pool.query(
    `
    SELECT 
      teacher_name,
      activity_type,
      subject,
      created_at
    FROM activities
    WHERE class = $1
    ORDER BY created_at DESC
  `,
    [params.id]
  )

  const activities = result.rows

  return (
    <div className="space-y-10">
      <h1 className="text-3xl font-bold">
        Grade {params.id}
      </h1>

      <div className="bg-white shadow-xl rounded-2xl border border-gray-200 overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-100 text-left">
            <tr>
              <th className="p-4">Teacher</th>
              <th className="p-4">Type</th>
              <th className="p-4">Subject</th>
              <th className="p-4">Date</th>
            </tr>
          </thead>

          <tbody>
            {activities.map((a: any, index: number) => (
              <tr key={index} className="border-t hover:bg-gray-50">
                <td className="p-4">{a.teacher_name}</td>
                <td className="p-4 capitalize">{a.activity_type}</td>
                <td className="p-4">{a.subject}</td>
                <td className="p-4">
                  {new Date(a.created_at).toLocaleDateString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
