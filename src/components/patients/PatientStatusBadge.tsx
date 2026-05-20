'use client'

type PatientStatus = 'ACTIVE' | 'INACTIVE' | 'ON_HOLD'

const config: Record<PatientStatus, { label: string; className: string }> = {
  ACTIVE:   { label: 'Activo',    className: 'bg-green-50 text-green-700' },
  ON_HOLD:  { label: 'En pausa',  className: 'bg-yellow-50 text-yellow-700' },
  INACTIVE: { label: 'Inactivo',  className: 'bg-[var(--surface-raised)] text-[var(--text-muted)]' },
}

export function PatientStatusBadge({ status }: { status: PatientStatus }) {
  const { label, className } = config[status]
  return (
    <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ${className}`}>
      {label}
    </span>
  )
}
