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
import { createPatientSchema, type CreatePatientInput } from '@/lib/schemas/patients'
import { createPatientAction } from '@/app/(dashboard)/pacientes/actions'

export function NewPatientModal({
  open,
  onClose,
}: {
  open: boolean
  onClose: () => void
}) {
  const router = useRouter()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [serverError, setServerError] = useState<string | null>(null)

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<CreatePatientInput>({
    resolver: zodResolver(createPatientSchema),
  })

  const inputClass =
    'w-full rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--background)] px-3 py-2 text-sm focus:border-[var(--primary)] focus:outline-none'
  const labelClass = 'block text-sm font-medium text-[var(--text-secondary)] mb-1'
  const errorClass = 'mt-1 text-xs text-[var(--error)]'

  async function onSubmit(values: CreatePatientInput) {
    setIsSubmitting(true)
    setServerError(null)
    const result = await createPatientAction(values)
    setIsSubmitting(false)
    if (!result.success) {
      setServerError(result.error)
      return
    }
    reset()
    onClose()
    router.push(`/pacientes/${result.id}`)
  }

  function handleClose() {
    reset()
    setServerError(null)
    onClose()
  }

  return (
    <Dialog open={open} onOpenChange={v => !v && handleClose()}>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle className="font-serif text-lg">Nuevo paciente</DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit(onSubmit)} className="mt-2 space-y-4">
          {/* Fila 1: Nombre + Apellido */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className={labelClass}>Nombre *</label>
              <input {...register('firstName')} className={inputClass} placeholder="María" />
              {errors.firstName && <p className={errorClass}>{errors.firstName.message}</p>}
            </div>
            <div>
              <label className={labelClass}>Apellido *</label>
              <input {...register('lastName')} className={inputClass} placeholder="González" />
              {errors.lastName && <p className={errorClass}>{errors.lastName.message}</p>}
            </div>
          </div>

          {/* Fila 2: DNI */}
          <div>
            <label className={labelClass}>DNI *</label>
            <input {...register('dni')} className={inputClass} placeholder="12345678" />
            {errors.dni && <p className={errorClass}>{errors.dni.message}</p>}
          </div>

          {/* Fila 3: Honorario */}
          <div>
            <label className={labelClass}>Honorario por sesión (ARS) *</label>
            <input
              {...register('sessionFee', { valueAsNumber: true })}
              type="number"
              min="0"
              step="100"
              className={inputClass}
              placeholder="0"
            />
            {errors.sessionFee && <p className={errorClass}>{errors.sessionFee.message}</p>}
          </div>

          {/* Fila 4: Teléfono + Email */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className={labelClass}>Teléfono</label>
              <input {...register('phone')} className={inputClass} placeholder="+54 9 11 0000-0000" />
            </div>
            <div>
              <label className={labelClass}>Email</label>
              <input {...register('email')} type="email" className={inputClass} placeholder="mail@ejemplo.com" />
              {errors.email && <p className={errorClass}>{errors.email.message}</p>}
            </div>
          </div>

          {/* Fila 5: Fecha de nacimiento + Derivado por */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className={labelClass}>Fecha de nacimiento</label>
              <input {...register('dateOfBirth')} type="date" className={inputClass} />
            </div>
            <div>
              <label className={labelClass}>Derivado por</label>
              <input {...register('referredBy')} className={inputClass} placeholder="Dr. López" />
            </div>
          </div>

          {/* Error servidor */}
          {serverError && (
            <p className="rounded-[var(--radius-md)] bg-[var(--error-bg)] p-2 text-sm text-[var(--error)]">
              {serverError}
            </p>
          )}

          {/* Botones */}
          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={handleClose}
              className="rounded-[var(--radius-md)] border border-[var(--border)] px-4 py-2 text-sm text-[var(--text-secondary)] hover:bg-[var(--surface-raised)]"
            >
              Cancelar
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="rounded-[var(--radius-md)] bg-[var(--primary)] px-4 py-2 text-sm font-medium text-[var(--primary-fg)] hover:opacity-90 disabled:opacity-50"
            >
              {isSubmitting ? 'Guardando...' : 'Nuevo paciente'}
            </button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}
