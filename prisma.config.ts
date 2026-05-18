import { defineConfig } from "prisma/config"

// Para migraciones (prisma migrate dev), configurar DATABASE_URL y DIRECT_URL en .env.local
// Ver .env.example para el formato
export default defineConfig({
  schema: "./prisma/schema.prisma",
})
