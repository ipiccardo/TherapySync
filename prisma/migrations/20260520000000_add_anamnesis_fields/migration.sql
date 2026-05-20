-- AlterTable: Add 4 missing anamnesis fields to patient_intake
ALTER TABLE "patient_intake" ADD COLUMN "personal_history" TEXT;
ALTER TABLE "patient_intake" ADD COLUMN "family_history" TEXT;
ALTER TABLE "patient_intake" ADD COLUMN "previous_treatments" TEXT;
ALTER TABLE "patient_intake" ADD COLUMN "observations" TEXT;
