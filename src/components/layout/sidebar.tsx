"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  LayoutDashboard,
  Users,
  CalendarDays,
  Banknote,
  Settings,
  LogOut,
} from "lucide-react"
import { cn } from "@/lib/utils"

const navItems = [
  { href: "/dashboard", label: "Hoy", icon: LayoutDashboard },
  { href: "/pacientes", label: "Pacientes", icon: Users },
  { href: "/agenda", label: "Agenda", icon: CalendarDays },
  { href: "/pagos", label: "Pagos", icon: Banknote },
]

export function Sidebar() {
  const pathname = usePathname()

  return (
    <aside className="flex h-screen w-[260px] flex-col border-r border-[var(--border)] bg-[var(--background)]">
      {/* Logo */}
      <div className="flex items-center gap-3 px-6 py-5 border-b border-[var(--border)]">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--primary)] text-[var(--primary-fg)]">
          <span className="font-serif text-sm font-semibold">F</span>
        </div>
        <div>
          <p className="font-serif text-[15px] font-semibold text-[var(--text-primary)] leading-tight">
            Flor
          </p>
          <p className="text-[11px] text-[var(--text-muted)] leading-tight">
            Psicología
          </p>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-4 space-y-0.5">
        {navItems.map(({ href, label, icon: Icon }) => {
          const isActive = pathname === href || pathname.startsWith(href + "/")
          return (
            <Link
              key={href}
              href={href}
              className={cn(
                "flex items-center gap-3 rounded-[var(--radius-md)] px-3 py-2 text-sm font-medium transition-colors duration-100",
                isActive
                  ? "bg-[var(--primary-light)] text-[var(--primary)] border-l-[3px] border-[var(--primary)] pl-[calc(0.75rem-3px)]"
                  : "text-[var(--text-secondary)] hover:bg-[var(--primary-subtle)] hover:text-[var(--text-primary)]"
              )}
            >
              <Icon size={16} strokeWidth={1.8} />
              {label}
            </Link>
          )
        })}
      </nav>

      {/* Footer */}
      <div className="border-t border-[var(--border)] px-3 py-3 space-y-0.5">
        <Link
          href="/configuracion"
          className="flex items-center gap-3 rounded-[var(--radius-md)] px-3 py-2 text-sm font-medium text-[var(--text-muted)] hover:bg-[var(--surface-raised)] hover:text-[var(--text-secondary)] transition-colors"
        >
          <Settings size={16} strokeWidth={1.8} />
          Configuración
        </Link>
        <form action="/auth/signout" method="POST">
          <button
            type="submit"
            className="flex w-full items-center gap-3 rounded-[var(--radius-md)] px-3 py-2 text-sm font-medium text-[var(--text-muted)] hover:bg-[var(--error-bg)] hover:text-[var(--error)] transition-colors"
          >
            <LogOut size={16} strokeWidth={1.8} />
            Salir
          </button>
        </form>
      </div>
    </aside>
  )
}
