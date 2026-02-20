"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"

export default function Sidebar() {
  const pathname = usePathname()

  const navItems = [
    { name: "Home", href: "/" },
    { name: "Dashboard", href: "/dashboard" },
    { name: "Teachers", href: "/teachers" },
    { name: "Classrooms", href: "/classroom" },
    { name: "Reports", href: "/reports" },
  ]

  return (
    <div className="w-64 h-screen bg-gradient-to-b from-indigo-200 to-purple-200 p-6 flex flex-col rounded-r-3xl">
      
      {/* Logo */}
      <Link
        href="/"
        className="text-2xl font-bold text-indigo-700 mb-10"
      >
        SAVRA
      </Link>

      {/* Navigation */}
      <nav className="space-y-2">
        {navItems.map((item) => {
          const isActive = pathname === item.href

          return (
            <Link
              key={item.name}
              href={item.href}
              className={`block px-4 py-3 rounded-xl transition ${
                isActive
                  ? "bg-white shadow text-indigo-600 font-semibold"
                  : "text-gray-700 hover:bg-white"
              }`}
            >
              {item.name}
            </Link>
          )
        })}
      </nav>

      {/* Footer */}
      <div className="mt-auto text-sm text-gray-600">
        School Admin
      </div>
    </div>
  )
}