import { NextResponse } from "next/server"
import { hash } from "bcryptjs"
import { db } from "@/lib/db"
import { z } from "zod"

const userSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  password: z.string().min(8),
  role: z.enum(["DONOR", "HOSPITAL", "ORGANIZATION", "PATIENT", "ADMIN"]),
})

export async function POST(req: Request) {
  try {
    const body = await req.json()
    const { name, email, password, role } = userSchema.parse(body)

    // Check if user already exists
    const existingUser = await db.user.findUnique({
      where: {
        email,
      },
    })

    if (existingUser) {
      return NextResponse.json({ message: "User with this email already exists" }, { status: 409 })
    }

    // Hash password
    const hashedPassword = await hash(password, 10)

    // Create user
    const user = await db.user.create({
      data: {
        name,
        email,
        password: hashedPassword,
        role,
      },
    })

    // Create role-specific profile
    if (role === "DONOR") {
      await db.donor.create({
        data: {
          userId: user.id,
          bloodType: "O_POSITIVE", // Default, will be updated in profile
        },
      })
    } else if (role === "HOSPITAL") {
      await db.hospital.create({
        data: {
          userId: user.id,
          name: name,
          address: "",
          phoneNumber: "",
          license: "",
        },
      })
    } else if (role === "ORGANIZATION") {
      await db.organization.create({
        data: {
          userId: user.id,
          name: name,
          address: "",
          phoneNumber: "",
          license: "",
        },
      })
    } else if (role === "PATIENT") {
      await db.patient.create({
        data: {
          userId: user.id,
          bloodType: "O_POSITIVE", // Default, will be updated in profile
          rhFactor: "positive", // Default, will be updated in profile
        },
      })
    } else if (role === "ADMIN") {
      await db.admin.create({
        data: {
          userId: user.id,
        },
      })
    }

    return NextResponse.json({ message: "User created successfully" }, { status: 201 })
  } catch (error) {
    console.error("Registration error:", error)
    return NextResponse.json({ message: "Something went wrong" }, { status: 500 })
  }
}
