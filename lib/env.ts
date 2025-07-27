// This file provides type safety for environment variables
// and ensures they're properly validated at runtime

import { z } from "zod"

const envSchema = z.object({
  // Database
  DATABASE_URL: z.string().min(1),

  // NextAuth
  NEXTAUTH_SECRET: z.string().min(1),
  NEXTAUTH_URL: z.string().url().optional(),

  // Optional: For production deployments
  NODE_ENV: z.enum(["development", "production", "test"]).default("development"),
})

// Validate environment variables
function validateEnv() {
  const parsed = envSchema.safeParse(process.env)

  if (!parsed.success) {
    console.error("❌ Invalid environment variables:", parsed.error.flatten().fieldErrors)
    throw new Error("Invalid environment variables")
  }
}

// Call this function in your server-side code
export function initEnv() {
  validateEnv()
}

// Type definitions for environment variables
declare global {
  namespace NodeJS {
    interface ProcessEnv extends z.infer<typeof envSchema> {}
  }
}
