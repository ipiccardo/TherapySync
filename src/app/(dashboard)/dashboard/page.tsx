export default function DashboardPage() {
  const today = new Date().toLocaleDateString("es-AR", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  })

  return (
    <div>
      <div className="mb-8">
        <h1 className="font-serif text-2xl font-semibold text-[var(--text-primary)] capitalize">
          {today}
        </h1>
        <p className="mt-1 text-sm text-[var(--text-muted)]">
          Tu agenda de hoy
        </p>
      </div>

      {/* Empty state */}
      <div className="rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--surface)] p-12 text-center">
        <p className="font-serif text-lg text-[var(--text-secondary)]">
          No tenés turnos para hoy
        </p>
        <p className="mt-1 text-sm text-[var(--text-muted)]">
          Empezá agregando tus pacientes desde la sección Pacientes
        </p>
      </div>
    </div>
  )
}
