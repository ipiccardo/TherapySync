import { notFound } from 'next/navigation'
import Link from 'next/link'
import { getPatientById } from '@/lib/services/patients'
import { PatientStatusBadge } from '@/components/patients/PatientStatusBadge'
import { PatientProfileTabs } from '@/components/patients/PatientProfileTabs'

export default async function PatientPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const patient = await getPatientById(id)
  if (!patient) notFound()

  return (
    <div>
      <Link
        href="/pacientes"
        className="mb-4 inline-block text-sm text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
      >
        ← Pacientes
      </Link>
      <div className="mb-6 flex items-center gap-3">
        <h1 className="font-serif text-2xl font-semibold text-[var(--text-primary)]">
          {patient.firstName} {patient.lastName}
        </h1>
        <PatientStatusBadge status={patient.status} />
      </div>
      <PatientProfileTabs patient={patient} />
    </div>
  )
}
