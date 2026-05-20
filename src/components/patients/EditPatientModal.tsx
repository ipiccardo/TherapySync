'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { updatePatientSchema, type UpdatePatientInput, type PatientWithIntake } from '@/lib/schemas/patients'
import { updatePatientAction } from '@/app/(dashboard)/pacientes/actions'

const inputClass =
  'w-full rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--background)] px-3 py-2 text-sm focus:border-[var(--primary)] focus:outline-none'
const labelClass = 'block text-sm font-medium text-[var(--text-secondary)] mb-1'
const errorClass = 'mt-1 text-xs text-[var(--error)]'

export function EditPatientModal({
  open,
  onClose,
  patient,
}: {
  open: boolean
  onClose: () => void
  patient: PatientWithIntake
}) {
  const router = useRouter()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [serverError, setServerError]   = useState<string | null>(null)

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<UpdatePatientInput>({
    resolver: zodResolver(updatePatientSchema),
    defaultValues: {
      firstName:   patient.firstName,
      lastName:    patient.lastName,
      dni:         patient.dni ?? '',
      sessionFee:  patient.sessionFee ?? undefined,
      phone:       patient.phone ?? '',
      email:       patient.email ?? '',
      dateOfBirth: patient.dateOfBirth
        ? new Date(patient.dateOfBirth).toISOString().split('T')[0]
        : '',
      referredBy:  patient.referredBy ?? '',
      status:      patient.status,
    },
  })

  async function onSubmit(values: UpdatePatientInput) {
    setIsSubmitting(true)
    setServerError(null)
    const result = await updatePatientAction(patient.id, values)
    setIsSubmitting(false)
    if (!result.success) {
      setServerError(result.error)
      return
    }
    onClose()
    router.refresh()
  }

  return (
    <Dialog open={open} onOpenChange={v => !v && onClose()}>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle className="font-serif text-lg">Editar paciente</DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit(onSubmit)} className="mt-2 space-y-4">
          {/* Fila 1 */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className={labelClass}>Nombre *</label>
              <input {...register('firstName')} className={inputClass} />
              {errors.firstName && <p className={errorClass}>{errors.firstName.message}</p>}
            </div>
            <div>
              <label className={labelClass}>Apellido *</label>
              <input {...register('lastName')} className={inputClass} />
              {errors.lastName && <p className={errorClass}>{errors.lastName.message}</p>}
            </div>
          </div>

          {/* DNI */}
          <div>
            <label className={labelClass}>DNI *</label>
            <input {...register('dni')} className={inputClass} />
            {errors.dni && <p className={errorClass}>{errors.dni.message}</p>}
          </div>

          {/* Honorario */}
          <div>
            <label className={labelClass}>Honorario por sesión (ARS) *</label>
            <input
              {...register('sessionFee', { valueAsNumber: true })}
              type="number"
              min="0"
              step="100"
              className={inputClass}
            />
            {errors.sessionFee && <p className={errorClass}>{errors.sessionFee.message}</p>}
          </div>

          {/* Teléfono + Email */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className={labelClass}>Teléfono</label>
              <input {...register('phone')} className={inputClass} />
            </div>
            <div>
              <label className={labelClass}>Email</label>
              <input {...register('email')} type="email" className={inputClass} />
              {errors.email && <p className={errorClass}>{errors.email.message}</p>}
            </div>
          </div>

          {/* Fecha + Derivado por */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className={labelClass}>Fecha de nacimiento</label>
              <input {...register('dateOfBirth')} type="date" className={inputClass} />
            </div>
            <div>
              <label className={labelClass}>Derivado por</label>
              <input {...register('referredBy')} className={inputClass} />
            </div>
          </div>

          {/* Estado */}
          <div>
            <label className={labelClass}>Estado</label>
            <select {...register('status')} className={inputClass}>
              <option value="ACTIVE">Activo</option>
              <option value="ON_HOLD">En pausa</option>
              <option value="INACTIVE">Inactivo</option>
            </select>
          </div>

          {serverError && (
            <p className="rounded-[var(--radius-md)] bg-[var(--error-bg)] p-2 text-sm text-[var(--error)]">
              {serverError}
            </p>
          )}

          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="rounded-[var(--radius-md)] border border-[var(--border)] px-4 py-2 text-sm text-[var(--text-secondary)] hover:bg-[var(--surface-raised)]"
            >
              Cancelar
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="rounded-[var(--radius-md)] bg-[var(--primary)] px-4 py-2 text-sm font-medium text-[var(--primary-fg)] hover:opacity-90 disabled:opacity-50"
            >
              {isSubmitting ? 'Guardando...' : 'Guardar cambios'}
            </button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}
