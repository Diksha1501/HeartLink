import { PrismaClient } from "@prisma/client"
import { initEnv } from "./env"

// Initialize environment variables in server contexts
if (typeof window === "undefined") {
  initEnv()
}

declare global {
  var prisma: PrismaClient | undefined
}

export const db = globalThis.prisma || new PrismaClient()

if (process.env.NODE_ENV !== "production") globalThis.prisma = db
