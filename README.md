Teacher Insights Dashboard (SAVRA)

A full-stack school analytics platform built using Next.js 16, TypeScript, PostgreSQL (Neon), and Tailwind CSS.

This system enables school administrators (Principals) to monitor teacher performance, classroom activity, and generate analytical reports in real time.

🚀 What This Project Does

The Teacher Insights Dashboard provides:

1️⃣ Dashboard Overview

Total lessons, quizzes, and assessments created

Weekly activity trends

High-level analytics for administrative decisions

2️⃣ Teacher Analytics

Per-teacher activity breakdown

Lessons / quizzes / assessments count

Trend visualization

3️⃣ Reports System

Filterable by:

Date range (Week / Month / All)

Teacher

Class

Activity type

Dynamic SQL filtering

Proper JOIN handling with normalized schema

4️⃣ Classroom Insights

Class-wise performance monitoring

Activity tracking per classroom

🧱 Tech Stack
Layer	Technology
Frontend	Next.js 16 (App Router)
Language	TypeScript
Styling	Tailwind CSS
Backend	Server Components + Node Runtime
Database	PostgreSQL (Neon)
Deployment	Vercel
📁 Project Structure
teacher-portal/
│
├── app/
│   ├── dashboard/
│   │   └── page.tsx
│   ├── teachers/
│   │   └── page.tsx
│   ├── classroom/
│   │   └── page.tsx
│   ├── reports/
│   │   └── page.tsx
│   ├── layout.tsx
│   └── page.tsx
│
├── components/
│   ├── Sidebar.tsx
│   ├── WeeklyChart.tsx
│   ├── Sparkline.tsx
│
├── lib/
│   ├── db.ts
│   ├── dashboard.ts
│
├── scripts/
│   └── import.ts
│
├── public/
├── globals.css
├── package.json
└── README.md
🗄 Database Schema
teachers
Column	Type
id	TEXT (Primary Key)
name	TEXT
activities
Column	Type
id	UUID
teacher_id	TEXT (FK → teachers.id)
activity_type	TEXT
subject	TEXT
class	TEXT
created_at	TIMESTAMP
🧠 Key Architectural Decisions
✅ Normalized Database Design

Instead of storing teacher_name inside activities, a separate teachers table is used and JOINed properly.

Prevents:

Data duplication

Inconsistent teacher names

Scaling issues

✅ Dynamic Filtering (Secure SQL)

Filters are built using parameterized queries:

conditions.push(`a.teacher_id = $${index++}`)
values.push(teacherId)

Prevents SQL injection and keeps filtering dynamic.

✅ Server Components for Data Fetching

Database queries are executed directly in server components:

await pool.query(...)

No unnecessary API layer.

Reduces:

Latency

Complexity

Over-engineering

⚠️ Problems Faced During Development
1️⃣ JOIN Mismatch Issue

teacher_id in activities did not match teachers.id, causing empty results.

Fix:

Standardized teacher IDs (T001, T002, etc.)

Ensured foreign key consistency

2️⃣ Filtering Returning No Data

"All" was being compared to activity_type, resulting in empty queries.

Fix:

Separated range logic from activity_type

3️⃣ Next.js 16 searchParams Breaking

Next 16 made searchParams asynchronous.

Fix:

const searchParams = await props.searchParams
4️⃣ Vercel Deployment Failure

Build failed with:

ENOTFOUND base

Cause:
Incorrect DATABASE_URL in Vercel.

Fix:
Updated Neon connection string and redeployed.

5️⃣ Static Prerender DB Errors

Database queries during build caused prerender errors.

Fix:

export const dynamic = "force-dynamic"
📊 Hidden Twist Handling

Duplicate entries are handled gracefully by:

Using normalized schema

Aggregating via SQL COUNT

Avoiding direct row duplication logic

Further improvements can include:

Unique composite constraints

Deduplication scripts

🔧 How To Run Locally
git clone <repo>
cd teacher-portal
npm install

Create .env:

DATABASE_URL=your_neon_connection_string

Then:

npm run dev
🚀 Deployment

Hosted on Vercel

PostgreSQL hosted on Neon

Environment variable: DATABASE_URL

📈 How This Can Be Improved
1️⃣ Add Role-Based Authentication

Currently no auth system.

Future:

Admin login

Teacher login

Role permissions

2️⃣ Add Caching

Using:

React cache

ISR

Redis

For better scaling.

3️⃣ Advanced Analytics

Teacher ranking leaderboard

Activity heatmaps

Performance alerts

4️⃣ Replace Raw SQL with ORM

Could use:

Prisma

Drizzle

For better type safety and maintainability.

5️⃣ Add Real-Time Updates

Using:

WebSockets

Supabase Realtime

Pusher

🎯 Future Scope

This project can evolve into:

A full School ERP analytics engine

Multi-school SaaS product

Real-time teacher performance platform

🏁 Conclusion

This project demonstrates:

Full-stack development

SQL schema design

Dynamic filtering

Server-side rendering

Deployment troubleshooting

Production-ready debugging mindset