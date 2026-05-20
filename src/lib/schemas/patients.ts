// src/lib/schemas/patients.ts
// NO Next.js imports — RN portable

import { z } from 'zod'

export const PatientStatusEnum = z.enum(['ACTIVE', 'INACTIVE', 'ON_HOLD'])
export type PatientStatus = z.infer<typeof PatientStatusEnum>

// UI label mapping (for display only — do not use as DB values)
export const PatientStatusLabel: Record<PatientStatus, string> = {
  ACTIVE: 'Activo',
  ON_HOLD: 'En pausa',   // CONTEXT.md "paused" = ON_HOLD in DB
  INACTIVE: 'Inactivo',
}

export const createPatientSchema = z.object({
  firstName:   z.string().min(1, 'Requerido'),
  lastName:    z.string().min(1, 'Requerido'),
  dni:         z.string().min(1, 'Requerido'),
  sessionFee:  z.number({ error: 'Requerido' }).positive('Debe ser mayor a 0'),
  phone:       z.string().optional(),
  email:       z.string().email('Email inválido').optional().or(z.literal('')),
  dateOfBirth: z.string().optional(),
  referredBy:  z.string().optional(),
})
export type CreatePatientInput = z.infer<typeof createPatientSchema>

export const updatePatientSchema = createPatientSchema.partial().extend({
  status: PatientStatusEnum.optional(),
})
export type UpdatePatientInput = z.infer<typeof updatePatientSchema>

export const intakeSchema = z.object({
  reasonForConsultation: z.string().optional(),
  personalHistory:       z.string().optional(),
  familyHistory:         z.string().optional(),
  previousTreatments:    z.string().optional(),
  currentMedications:    z.string().optional(),
  observations:          z.string().optional(),
  emergencyContactName:  z.string().optional(),
  emergencyContactPhone: z.string().optional(),
})
export type IntakeInput = z.infer<typeof intakeSchema>

export interface PatientWithIntake {
  id: string
  firstName: string
  lastName: string
  email: string | null
  phone: string | null
  dateOfBirth: Date | null
  dni: string | null
  referredBy: string | null
  status: PatientStatus
  sessionFee: number | null   // Prisma Decimal serialized as number
  notes: string | null
  createdAt: Date
  updatedAt: Date
  deletedAt: Date | null
  intake: IntakeInput | null
}
