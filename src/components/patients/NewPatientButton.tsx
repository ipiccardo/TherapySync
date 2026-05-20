'use client'

import { useState } from 'react'
import { NewPatientModal } from './NewPatientModal'

export function NewPatientButton() {
  const [open, setOpen] = useState(false)
  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="rounded-[var(--radius-md)] bg-[var(--primary)] px-4 py-2 text-sm font-medium text-[var(--primary-fg)] hover:opacity-90 transition-opacity"
      >
        Nuevo paciente
      </button>
      <NewPatientModal open={open} onClose={() => setOpen(false)} />
    </>
  )
}
