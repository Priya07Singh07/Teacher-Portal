"use client"

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid
} from "recharts"

export default function WeeklyChart({ data }: any) {
  return (
<div className="h-96 bg-white p-8 shadow-xl rounded-2xl border border-gray-200">

      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis
            dataKey="week"
            tickFormatter={(value) =>
              new Date(value).toLocaleDateString("en-IN", {
                month: "short",
                day: "numeric",
              })
            }
          />

          <YAxis />
          <Tooltip />
          <Line type="monotone" dataKey="count" stroke="#6366f1" />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}
