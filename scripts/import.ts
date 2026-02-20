import dotenv from "dotenv"
dotenv.config()
import XLSX from "xlsx"

import { Pool } from "pg"

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: {
    rejectUnauthorized: false,
  },
})

function normalizeActivityType(type: string) {
  if (!type) return null

  const t = type.toLowerCase().trim()

  if (t === "quiz") return "quiz"
  if (t === "lesson plan") return "lesson"
  if (t === "question paper") return "assessment"

  return null
}

async function main() {
  const workbook = XLSX.readFile("data.xlsx")
  const sheet = workbook.Sheets[workbook.SheetNames[0]]
  const rows = XLSX.utils.sheet_to_json(sheet)

  for (const row of rows as any[]) {
    const teacherId = String(row.Teacher_id)
    const teacherName = row.Teacher_name
    const subject = row.Subject
    const grade = String(row.Grade)
    const createdAt = new Date(row.Created_at)

    const activityType = normalizeActivityType(row.Activity_type)

    if (!activityType) {
      console.log("Invalid activity type skipped:", row.Activity_type)
      continue
    }

    // Insert teacher
    await pool.query(
      `INSERT INTO teachers (id, name)
       VALUES ($1, $2)
       ON CONFLICT (id) DO NOTHING`,
      [teacherId, teacherName]
    )

    // Insert activity
    try {
      await pool.query(
        `INSERT INTO activities
        (teacher_id, activity_type, subject, class, created_at)
        VALUES ($1, $2, $3, $4, $5)`,
        [
          teacherId,
          activityType,
          subject,
          grade,
          createdAt
        ]
      )
    } catch (err: any) {
      if (err.code === "23505") {
        console.log("Duplicate skipped")
      } else {
        console.error(err)
      }
    }
  }

  console.log("Import complete")
  process.exit()
}

main()
