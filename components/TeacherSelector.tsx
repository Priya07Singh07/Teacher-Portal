"use client"

import { useState } from "react"

export default function TeacherSelector({ teachers }: any) {
  const [selected, setSelected] = useState("")

  const teacher = teachers.find((t: any) => t.id === selected)

  return (
<div className="bg-white p-8 shadow-xl rounded-2xl border border-gray-200">

      <select
  className="border p-2 rounded text-black bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
  onChange={(e) => setSelected(e.target.value)}
>

        <option value="">Select Teacher</option>
        {teachers.map((t: any) => (
          <option key={t.id} value={t.id}>
            {t.name}
          </option>
        ))}
      </select>

     {teacher && (
  <div className="grid grid-cols-3 gap-4 mt-6">
    <div className="bg-gray-100 p-4 rounded text-center">
      <p className="text-sm text-gray-600">Lessons</p>
      <p className="text-xl font-bold text-gray-900">{teacher.lessons}</p>
    </div>
    <div className="bg-gray-100 p-4 rounded text-center">
      <p className="text-sm text-gray-600">Quizzes</p>
      <p className="text-xl font-bold text-gray-900">{teacher.quizzes}</p>
    </div>
    <div className="bg-amber-900 p-4 rounded text-center">
      <p className="text-sm text-gray-600">Assessments</p>
      <p className="text-xl font-bold text-gray-900">{teacher.assessments}</p>
    </div>
  </div>
)}

    </div>
  )
}
