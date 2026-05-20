'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { intakeSchema, type IntakeInput } from '@/lib/schemas/patients'
import { saveIntakeAction } from '@/app/(dashboard)/pacientes/actions'

const textareaClass =
  'w-full rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--background)] px-3 py-2 text-sm resize-none focus:outline-none focus:border-[var(--primary)]'
const inputClass =
  'w-full rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--background)] px-3 py-2 text-sm focus:outline-none focus:border-[var(--primary)]'
const labelClass = 'block text-sm font-medium text-[var(--text-secondary)] mb-1'

const fields: { name: keyof IntakeInput; label: string; type: 'textarea' | 'input' }[] = [
  { name: 'reasonForConsultation', label: 'Motivo de consulta',      type: 'textarea' },
  { name: 'personalHistory',       label: 'Antecedentes personales', type: 'textarea' },
  { name: 'familyHistory',         label: 'Antecedentes familiares', type: 'textarea' },
  { name: 'previousTreatments',    label: 'Tratamientos previos',    type: 'textarea' },
  { name: 'currentMedications',    label: 'Medicación actual',       type: 'textarea' },
  { name: 'observations',          label: 'Observaciones',           type: 'textarea' },
  { name: 'emergencyContactName',  label: 'Contacto de emergencia — nombre',   type: 'input' },
  { name: 'emergencyContactPhone', label: 'Contacto de emergencia — teléfono', type: 'input' },
]

export function IntakeForm({
  patientId,
  initialData,
}: {
  patientId: string
  initialData: IntakeInput | null
}) {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [saved, setSaved]               = useState(false)
  const [error, setError]               = useState<string | null>(null)

  const { register, handleSubmit } = useForm<IntakeInput>({
    resolver: zodResolver(intakeSchema),
    defaultValues: initialData ?? {},
  })

  async function onSubmit(values: IntakeInput) {
    setIsSubmitting(true)
    setError(null)
    const result = await saveIntakeAction(patientId, values)
    setIsSubmitting(false)
    if (!result.success) {
      setError(result.error)
      return
    }
    setSaved(true)
    setTimeout(() => setSaved(false), 3000)
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      {fields.map(field => (
        <div key={field.name}>
          <label className={labelClass}>{field.label}</label>
          {field.type === 'textarea' ? (
            <textarea {...register(field.name)} rows={3} className={textareaClass} />
          ) : (
            <input {...register(field.name)} className={inputClass} />
          )}
        </div>
      ))}

      {error && (
        <p className="rounded-[var(--radius-md)] bg-[var(--error-bg)] p-2 text-sm text-[var(--error)]">
          {error}
        </p>
      )}

      <div className="flex items-center gap-3">
        <button
          type="submit"
          disabled={isSubmitting}
          className="rounded-[var(--radius-md)] bg-[var(--primary)] px-4 py-2 text-sm font-medium text-[var(--primary-fg)] hover:opacity-90 disabled:opacity-50"
        >
          {isSubmitting ? 'Guardando...' : 'Guardar anamnesis'}
        </button>
        {saved && <span className="text-sm text-green-600">✓ Guardado</span>}
      </div>
    </form>
  )
}
