// src/lib/services/patients.ts
// NO Next.js imports — RN portable

import { prisma } from '@/lib/prisma'
import type {
  CreatePatientInput,
  UpdatePatientInput,
  IntakeInput,
  PatientStatus,
  PatientWithIntake,
} from '@/lib/schemas/patients'

type PatientRow = {
  id: string
  firstName: string
  lastName: string
  dni: string | null
  phone: string | null
  sessionFee: { toNumber(): number } | null
  status: 'ACTIVE' | 'INACTIVE' | 'ON_HOLD'
  createdAt: Date
  _count: { sessions: number }
}

export async function listPatients(
  filter: PatientStatus | 'ALL' = 'ACTIVE'
): Promise<PatientRow[]> {
  const where =
    filter === 'ALL'
      ? {}
      : { status: filter as 'ACTIVE' | 'INACTIVE' | 'ON_HOLD' }
  return prisma.patient.findMany({
    where,
    select: {
      id: true,
      firstName: true,
      lastName: true,
      dni: true,
      phone: true,
      sessionFee: true,
      status: true,
      createdAt: true,
      _count: { select: { sessions: true } },
    },
    orderBy: [{ lastName: 'asc' }, { firstName: 'asc' }],
  }) as unknown as PatientRow[]
}

export async function getPatientById(id: string): Promise<PatientWithIntake | null> {
  if (!id || id.length !== 36) throw new Error('ID de paciente inválido')
  const patient = await prisma.patient.findUnique({
    where: { id },
    include: { intake: true },
  })
  if (!patient) return null
  return {
    ...patient,
    sessionFee: patient.sessionFee ? Number(patient.sessionFee) : null,
    intake: patient.intake as IntakeInput | null,
  } as PatientWithIntake
}

export async function createPatient(data: CreatePatientInput): Promise<{ id: string }> {
  try {
    const result = await prisma.patient.create({
      data: {
        firstName:   data.firstName,
        lastName:    data.lastName,
        dni:         data.dni,
        sessionFee:  data.sessionFee,
        phone:       data.phone ?? null,
        email:       data.email || null,
        dateOfBirth: data.dateOfBirth ? new Date(data.dateOfBirth) : null,
        referredBy:  data.referredBy ?? null,
        status:      'ACTIVE',
      },
      select: { id: true },
    })
    return result
  } catch (e: unknown) {
    const err = e as { code?: string }
    if (err?.code === 'P2002') throw new Error('Ya existe un paciente con ese DNI.')
    throw new Error('No se pudo crear el paciente.')
  }
}

export async function updatePatient(id: string, data: UpdatePatientInput): Promise<void> {
  try {
    const update: Record<string, unknown> = {}
    if (data.firstName   !== undefined) update.firstName   = data.firstName
    if (data.lastName    !== undefined) update.lastName    = data.lastName
    if (data.dni         !== undefined) update.dni         = data.dni
    if (data.phone       !== undefined) update.phone       = data.phone
    if (data.email       !== undefined) update.email       = data.email || null
    if (data.dateOfBirth !== undefined) update.dateOfBirth = data.dateOfBirth ? new Date(data.dateOfBirth) : null
    if (data.referredBy  !== undefined) update.referredBy  = data.referredBy
    if (data.sessionFee  !== undefined) update.sessionFee  = data.sessionFee
    if (data.status      !== undefined) {
      update.status = data.status
      if (data.status === 'INACTIVE') update.deletedAt = new Date()
      else update.deletedAt = null
    }
    await prisma.patient.update({ where: { id }, data: update })
  } catch (e: unknown) {
    const err = e as { code?: string }
    if (err?.code === 'P2002') throw new Error('Ya existe un paciente con ese DNI.')
    throw new Error('No se pudo actualizar el paciente.')
  }
}

export async function softDeletePatient(id: string): Promise<void> {
  await prisma.patient.update({
    where: { id },
    data: { status: 'INACTIVE', deletedAt: new Date() },
  })
}

export async function getOrCreateIntake(patientId: string) {
  return prisma.patientIntake.upsert({
    where:  { patientId },
    create: { patientId },
    update: {},
  })
}

export async function saveIntake(patientId: string, data: IntakeInput): Promise<void> {
  await prisma.patientIntake.upsert({
    where:  { patientId },
    create: { patientId, ...data },
    update: { ...data },
  })
}
