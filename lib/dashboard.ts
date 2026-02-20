import { pool } from "./db"

async function getLatestDate() {
  const result = await pool.query(`
    SELECT MAX(created_at) AS latest FROM activities
  `)
  return result.rows[0].latest
}


export async function getTotals(range: string) {
  let condition = ""

  if (range !== "all") {
    const latest = await getLatestDate()

    if (range === "week") {
      condition = `
        WHERE created_at >= '${latest}'::timestamp - INTERVAL '7 days'
      `
    }

    if (range === "month") {
      condition = `
        WHERE created_at >= '${latest}'::timestamp - INTERVAL '30 days'
      `
    }
  }

  const result = await pool.query(`
    SELECT 
      COUNT(*) FILTER (WHERE activity_type = 'lesson') AS lessons,
      COUNT(*) FILTER (WHERE activity_type = 'quiz') AS quizzes,
      COUNT(*) FILTER (WHERE activity_type = 'assessment') AS assessments
    FROM activities
    ${condition}
  `)

  return result.rows[0]
}


export async function getTeacherStats(range: string) {
  let condition = ""

  if (range !== "all") {
    const latest = await getLatestDate()

    if (range === "week") {
      condition = `
        WHERE a.created_at >= '${latest}'::timestamp - INTERVAL '7 days'
      `
    }

    if (range === "month") {
      condition = `
        WHERE a.created_at >= '${latest}'::timestamp - INTERVAL '30 days'
      `
    }
  }

  const result = await pool.query(`
    SELECT 
      t.id,
      t.name,
      COUNT(*) FILTER (WHERE a.activity_type = 'lesson') AS lessons,
      COUNT(*) FILTER (WHERE a.activity_type = 'quiz') AS quizzes,
      COUNT(*) FILTER (WHERE a.activity_type = 'assessment') AS assessments
    FROM teachers t
    LEFT JOIN activities a ON t.id = a.teacher_id
    ${condition}
    GROUP BY t.id, t.name
    ORDER BY t.name
  `)

  return result.rows
}



export async function getWeeklyTrend(range: string) {
  let condition = ""

  if (range === "week") {
    condition = "WHERE created_at >= NOW() - INTERVAL '7 days'"
  }

  if (range === "month") {
    condition = "WHERE created_at >= NOW() - INTERVAL '30 days'"
  }

  const result = await pool.query(`
    SELECT 
      DATE_TRUNC('day', created_at) AS week,
      COUNT(*) AS count
    FROM activities
    ${condition}
    GROUP BY week
    ORDER BY week
  `)

  return result.rows
}

export async function getTopTeacher(range: string) {
  let condition = ""

  if (range !== "all") {
    const latestResult = await pool.query(`
      SELECT MAX(created_at) AS latest FROM activities
    `)

    const latest = latestResult.rows[0].latest

    if (range === "week") {
      condition = `
        WHERE created_at >= '${latest}'::timestamp - INTERVAL '7 days'
      `
    }

    if (range === "month") {
      condition = `
        WHERE created_at >= '${latest}'::timestamp - INTERVAL '30 days'
      `
    }
  }

  const result = await pool.query(`
    SELECT 
      t.name,
      COUNT(a.id) AS total
    FROM teachers t
    LEFT JOIN activities a ON t.id = a.teacher_id
    ${condition}
    GROUP BY t.name
    ORDER BY total DESC
    LIMIT 1
  `)

  return result.rows[0]
}
export async function getTeacherTrends() {
  const result = await pool.query(`
    SELECT 
      teacher_id,
      DATE_TRUNC('day', created_at) AS day,
      COUNT(*) AS count
    FROM activities
    GROUP BY teacher_id, day
    ORDER BY day
  `)

  return result.rows
}
export async function getClassStats() {
  const result = await pool.query(`
    SELECT 
      class,
      COUNT(*) FILTER (WHERE activity_type = 'lesson') AS lessons,
      COUNT(*) FILTER (WHERE activity_type = 'quiz') AS quizzes,
      COUNT(*) FILTER (WHERE activity_type = 'assessment') AS assessments,
      COUNT(*) AS total
    FROM activities
    GROUP BY class
    ORDER BY class
  `)

  return result.rows
}
export async function getReportData(filters: {
  from?: string
  to?: string
  type?: string
  teacher?: string
  subject?: string
  classId?: string
}) {
  const conditions: string[] = []
  const values: any[] = []
  let index = 1

  if (filters.from) {
    conditions.push(`created_at >= $${index++}`)
    values.push(filters.from)
  }

  if (filters.to) {
    conditions.push(`created_at <= $${index++}`)
    values.push(filters.to)
  }

  if (filters.type) {
    conditions.push(`activity_type = $${index++}`)
    values.push(filters.type)
  }

  if (filters.teacher) {
    conditions.push(`teacher_name = $${index++}`)
    values.push(filters.teacher)
  }

  if (filters.subject) {
    conditions.push(`subject = $${index++}`)
    values.push(filters.subject)
  }

  if (filters.classId) {
    conditions.push(`class = $${index++}`)
    values.push(filters.classId)
  }

  const whereClause =
    conditions.length > 0
      ? `WHERE ${conditions.join(" AND ")}`
      : ""

  const result = await pool.query(
    `
    SELECT *
    FROM activities
    ${whereClause}
    ORDER BY created_at DESC
  `,
    values
  )

  return result.rows
}
