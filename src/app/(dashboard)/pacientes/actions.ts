'use server'

import { revalidatePath } from 'next/cache'
import { createPatient, updatePatient, softDeletePatient, saveIntake } from '@/lib/services/patients'
import { createPatientSchema, updatePatientSchema, intakeSchema } from '@/lib/schemas/patients'
import type { CreatePatientInput, UpdatePatientInput, IntakeInput } from '@/lib/schemas/patients'

type ActionResult = { success: true } | { success: false; error: string }

export async function createPatientAction(
  data: CreatePatientInput
): Promise<ActionResult & { id?: string }> {
  const parsed = createPatientSchema.safeParse(data)
  if (!parsed.success)
    return { success: false, error: parsed.error.issues[0]?.message ?? 'Datos inválidos' }
  try {
    const result = await createPatient(parsed.data)
    revalidatePath('/pacientes')
    return { success: true, id: result.id }
  } catch (e: unknown) {
    return { success: false, error: (e as Error).message }
  }
}

export async function updatePatientAction(
  id: string,
  data: UpdatePatientInput
): Promise<ActionResult> {
  const parsed = updatePatientSchema.safeParse(data)
  if (!parsed.success)
    return { success: false, error: parsed.error.issues[0]?.message ?? 'Datos inválidos' }
  try {
    await updatePatient(id, parsed.data)
    revalidatePath('/pacientes')
    revalidatePath(`/pacientes/${id}`)
    return { success: true }
  } catch (e: unknown) {
    return { success: false, error: (e as Error).message }
  }
}

export async function softDeletePatientAction(id: string): Promise<ActionResult> {
  try {
    await softDeletePatient(id)
    revalidatePath('/pacientes')
    return { success: true }
  } catch (e: unknown) {
    return { success: false, error: (e as Error).message }
  }
}

export async function saveIntakeAction(
  patientId: string,
  data: IntakeInput
): Promise<ActionResult> {
  const parsed = intakeSchema.safeParse(data)
  if (!parsed.success)
    return { success: false, error: parsed.error.issues[0]?.message ?? 'Datos inválidos' }
  try {
    await saveIntake(patientId, parsed.data)
    revalidatePath(`/pacientes/${patientId}`)
    return { success: true }
  } catch (e: unknown) {
    return { success: false, error: (e as Error).message }
  }
}
