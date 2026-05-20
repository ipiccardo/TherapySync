import { listPatients } from '@/lib/services/patients'
import { PatientTable } from '@/components/patients/PatientTable'
import { NewPatientButton } from '@/components/patients/NewPatientButton'

export default async function PacientesPage() {
  const patients = await listPatients('ALL')
  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <h1 className="font-serif text-2xl font-semibold text-[var(--text-primary)]">Pacientes</h1>
        <NewPatientButton />
      </div>
      <PatientTable patients={patients} />
    </div>
  )
}
