'use client'

import { useState } from 'react'
import Link from 'next/link'
import { PatientStatusBadge } from './PatientStatusBadge'

type PatientStatus = 'ACTIVE' | 'INACTIVE' | 'ON_HOLD'
type StatusFilter = 'ALL' | PatientStatus

type PatientRow = {
  id: string
  firstName: string
  lastName: string
  dni: string | null
  phone: string | null
  sessionFee: { toNumber(): number } | null
  status: PatientStatus
  createdAt: Date
  _count: { sessions: number }
}

const filterPills: { label: string; value: StatusFilter }[] = [
  { label: 'Activos',    value: 'ACTIVE' },
  { label: 'En pausa',   value: 'ON_HOLD' },
  { label: 'Inactivos',  value: 'INACTIVE' },
  { label: 'Todos',      value: 'ALL' },
]

export function PatientTable({ patients }: { patients: PatientRow[] }) {
  const [query, setQuery]             = useState('')
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('ACTIVE')

  const filtered = patients
    .filter(p => statusFilter === 'ALL' || p.status === statusFilter)
    .filter(p => {
      if (!query) return true
      const q = query.toLowerCase()
      return (
        `${p.firstName} ${p.lastName}`.toLowerCase().includes(q) ||
        (p.dni ?? '').toLowerCase().includes(q)
      )
    })

  return (
    <div>
      {/* Filter pills + search */}
      <div className="mb-4 flex flex-wrap items-center gap-2">
        <div className="flex gap-1">
          {filterPills.map(pill => (
            <button
              key={pill.value}
              onClick={() => setStatusFilter(pill.value)}
              className={`rounded-full px-3 py-1 text-sm font-medium transition-colors ${
                statusFilter === pill.value
                  ? 'bg-[var(--primary-light)] text-[var(--primary)]'
                  : 'bg-[var(--surface-raised)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              {pill.label}
            </button>
          ))}
        </div>
        <input
          type="text"
          value={query}
          onChange={e => setQuery(e.target.value)}
          placeholder="Buscar por nombre o DNI..."
          className="ml-auto w-64 rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--background)] px-3 py-1.5 text-sm focus:border-[var(--primary)] focus:outline-none"
        />
      </div>

      {/* Table */}
      <div className="overflow-hidden rounded-[var(--radius-lg)] border border-[var(--border)]">
        <table className="w-full text-sm">
          <thead className="bg-[var(--surface-raised)] text-[var(--text-secondary)]">
            <tr>
              {['Nombre', 'DNI', 'Teléfono', 'Honorario', 'Último turno', 'Estado'].map(col => (
                <th key={col} className="px-4 py-3 text-left font-medium">{col}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--border)] bg-[var(--surface)]">
            {filtered.length === 0 ? (
              <tr>
                <td colSpan={6} className="px-4 py-8 text-center text-[var(--text-muted)]">
                  No se encontraron pacientes
                </td>
              </tr>
            ) : (
              filtered.map(p => (
                <tr key={p.id} className="cursor-pointer hover:bg-[var(--surface-raised)]">
                  <td className="px-4 py-3 font-medium text-[var(--text-primary)]">
                    <Link href={`/pacientes/${p.id}`} className="block">
                      {p.lastName}, {p.firstName}
                    </Link>
                  </td>
                  <td className="px-4 py-3 text-[var(--text-secondary)]">
                    <Link href={`/pacientes/${p.id}`} className="block">{p.dni ?? '—'}</Link>
                  </td>
                  <td className="px-4 py-3 text-[var(--text-secondary)]">
                    <Link href={`/pacientes/${p.id}`} className="block">{p.phone ?? '—'}</Link>
                  </td>
                  <td className="px-4 py-3 text-[var(--text-secondary)]">
                    <Link href={`/pacientes/${p.id}`} className="block">
                      {p.sessionFee != null
                        ? `ARS ${Number(p.sessionFee).toLocaleString('es-AR')}`
                        : '—'}
                    </Link>
                  </td>
                  <td className="px-4 py-3 text-[var(--text-muted)]">
                    <Link href={`/pacientes/${p.id}`} className="block">—</Link>
                  </td>
                  <td className="px-4 py-3">
                    <Link href={`/pacientes/${p.id}`} className="block">
                      <PatientStatusBadge status={p.status} />
                    </Link>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}
