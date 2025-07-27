import { execSync } from "child_process"
import { initEnv } from "../lib/env"

// Validate environment variables
initEnv()

console.log("🔄 Setting up database...")

try {
  // Generate Prisma client
  execSync("npx prisma generate", { stdio: "inherit" })

  // Push schema to database (for development)
  // In production, you would use migrations instead
  execSync("npx prisma db push", { stdio: "inherit" })

  console.log("✅ Database setup complete!")
} catch (error) {
  console.error("❌ Database setup failed:", error)
  process.exit(1)
}
