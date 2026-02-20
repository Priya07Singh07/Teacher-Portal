export default function Header() {
  return (
    <div className="flex items-center justify-between mb-10">
      <div>
        <h1 className="text-3xl font-bold">
          Admin Companion
        </h1>
        <p className="text-gray-500">
          See what's happening across your school
        </p>
      </div>

      <div className="flex gap-4">
        <input
          type="text"
          placeholder="Search..."
          className="px-4 py-2 rounded-xl border bg-white shadow-sm"
        />

        <select className="px-4 py-2 rounded-xl border bg-white shadow-sm">
          <option>Grade 7</option>
          <option>Grade 8</option>
        </select>

        <select className="px-4 py-2 rounded-xl border bg-white shadow-sm">
          <option>All Subjects</option>
        </select>
      </div>
    </div>
  )
}
