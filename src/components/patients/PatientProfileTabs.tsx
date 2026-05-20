'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import type { PatientWithIntake } from '@/lib/schemas/patients'
import { PatientStatusLabel } from '@/lib/schemas/patients'
import { IntakeForm } from './IntakeForm'
import { EditPatientModal } from './EditPatientModal'
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog'
import { softDeletePatientAction } from '@/app/(dashboard)/pacientes/actions'

type Tab = 'datos' | 'sesiones' | 'notas' | 'pagos'

const tabs: { id: Tab; label: string }[] = [
  { id: 'datos',    label: 'Datos' },
  { id: 'sesiones', label: 'Sesiones' },
  { id: 'notas',    label: 'Notas' },
  { id: 'pagos',    label: 'Pagos' },
]

function InfoRow({ label, value }: { label: string; value: string | null | undefined }) {
  return (
    <div>
      <dt className="text-sm text-[var(--text-secondary)]">{label}</dt>
      <dd className="text-sm font-medium text-[var(--text-primary)]">{value || '—'}</dd>
    </div>
  )
}

export function PatientProfileTabs({ patient }: { patient: PatientWithIntake }) {
  const router = useRouter()
  const [activeTab, setActiveTab]           = useState<Tab>('datos')
  const [editOpen, setEditOpen]             = useState(false)
  const [deleteConfirmOpen, setDeleteConfirmOpen] = useState(false)

  return (
    <div>
      {/* Tab bar */}
      <div className="mb-6 flex gap-6 border-b border-[var(--border)]">
        {tabs.map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`pb-3 text-sm font-medium transition-colors ${
              activeTab === tab.id
                ? 'border-b-2 border-[var(--primary)] text-[var(--primary)]'
                : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab content */}
      {activeTab === 'datos' && (
        <div className="space-y-8">
          {/* Información personal */}
          <section>
            <div className="mb-4 flex items-center justify-between">
              <h2 className="font-medium text-[var(--text-primary)]">Información personal</h2>
              <div className="flex gap-2">
                {patient.status !== 'INACTIVE' && (
                  <button
                    onClick={() => setDeleteConfirmOpen(true)}
                    className="rounded-[var(--radius-md)] border border-[var(--error)] px-3 py-1.5 text-sm text-[var(--error)] hover:bg-[var(--error-bg)] transition-colors"
                  >
                    Marcar como inactivo
                  </button>
                )}
                <button
                  onClick={() => setEditOpen(true)}
                  className="rounded-[var(--radius-md)] border border-[var(--border)] px-3 py-1.5 text-sm text-[var(--text-secondary)] hover:bg-[var(--surface-raised)]"
                >
                  Editar datos
                </button>
              </div>
            </div>
            <dl className="grid grid-cols-2 gap-4 rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--surface)] p-6">
              <InfoRow label="Nombre completo" value={`${patient.firstName} ${patient.lastName}`} />
              <InfoRow label="DNI" value={patient.dni} />
              <InfoRow label="Teléfono" value={patient.phone} />
              <InfoRow label="Email" value={patient.email} />
              <InfoRow
                label="Fecha de nacimiento"
                value={patient.dateOfBirth
                  ? new Date(patient.dateOfBirth).toLocaleDateString('es-AR')
                  : null}
              />
              <InfoRow label="Derivado por" value={patient.referredBy} />
              <InfoRow
                label="Honorario"
                value={patient.sessionFee != null
                  ? `ARS ${Number(patient.sessionFee).toLocaleString('es-AR')}`
                  : null}
              />
              <InfoRow label="Estado" value={PatientStatusLabel[patient.status]} />
            </dl>
          </section>

          {/* Anamnesis */}
          <section>
            <h2 className="mb-4 font-medium text-[var(--text-primary)]">Anamnesis</h2>
            <div className="rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--surface)] p-6">
              <IntakeForm patientId={patient.id} initialData={patient.intake} />
            </div>
          </section>
        </div>
      )}

      {activeTab === 'sesiones' && (
        <div className="py-8 text-center text-sm text-[var(--text-muted)]">Próximamente — Fase 2</div>
      )}
      {activeTab === 'notas' && (
        <div className="py-8 text-center text-sm text-[var(--text-muted)]">Próximamente — Fase 3</div>
      )}
      {activeTab === 'pagos' && (
        <div className="py-8 text-center text-sm text-[var(--text-muted)]">Próximamente — Fase 4</div>
      )}

      {/* Edit modal */}
      <EditPatientModal
        open={editOpen}
        onClose={() => setEditOpen(false)}
        patient={patient}
      />

      {/* Soft delete confirmation */}
      <AlertDialog open={deleteConfirmOpen} onOpenChange={setDeleteConfirmOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Marcar como inactivo</AlertDialogTitle>
            <AlertDialogDescription>
              El paciente no aparecerá en la lista activa pero sus datos se conservan.
              Esta acción se puede deshacer editando el paciente.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancelar</AlertDialogCancel>
            <AlertDialogAction
              onClick={async () => {
                await softDeletePatientAction(patient.id)
                router.refresh()
              }}
              className="bg-[var(--error)] text-white hover:opacity-90"
            >
              Confirmar
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  )
}
