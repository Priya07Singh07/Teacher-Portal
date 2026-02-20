"use client"

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  Legend
} from "recharts"

export default function TeacherBarChart({ data }: any) {
  return (
    <div className="h-[400px] bg-white p-8 shadow-xl rounded-2xl border border-gray-200">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
          <Legend />
          <Bar dataKey="lessons" fill="#6366f1" />
          <Bar dataKey="quizzes" fill="#8b5cf6" />
          <Bar dataKey="assessments" fill="#a78bfa" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}
