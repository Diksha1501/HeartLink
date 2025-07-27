import { NextResponse } from "next/server"
import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import prisma from "@/lib/prisma"
import { BloodType } from "@prisma/client"
import { headers } from "next/headers"

export async function GET() {
  try {
    const headersList = headers()
    const session = await getServerSession(authOptions)

    if (!session?.user?.id) {
      return new NextResponse("Unauthorized", { status: 401 })
    }

    // Get hospital's blood inventory
    const inventory = await prisma.inventory.findMany({
      where: {
        hospitalId: session.user.id,
        donations: {
          some: {
            status: "Available",
          },
        },
      },
      select: {
        bloodType: true,
        units: true,
      },
    })

    // If no inventory exists, return sample data
    if (inventory.length === 0) {
      return NextResponse.json([
        { bloodType: "A_POSITIVE", units: 45 },
        { bloodType: "A_NEGATIVE", units: 15 },
        { bloodType: "B_POSITIVE", units: 30 },
        { bloodType: "B_NEGATIVE", units: 10 },
        { bloodType: "AB_POSITIVE", units: 20 },
        { bloodType: "AB_NEGATIVE", units: 5 },
        { bloodType: "O_POSITIVE", units: 50 },
        { bloodType: "O_NEGATIVE", units: 8 },
      ])
    }

    return NextResponse.json(inventory)
  } catch (error) {
    console.error("[HOSPITAL_INVENTORY_GET]", error)
    return new NextResponse("Internal Error", { status: 500 })
  }
}

export async function POST(req: Request) {
  try {
    const headersList = headers()
    const session = await getServerSession(authOptions)

    if (!session?.user?.id) {
      return new NextResponse("Unauthorized", { status: 401 })
    }

    const body = await req.json()
    const { bloodType, units } = body

    if (!bloodType || !units) {
      return new NextResponse("Blood type and units are required", { status: 400 })
    }

    // Create or update inventory
    const inventory = await prisma.inventory.upsert({
      where: {
        hospitalId_bloodType: {
          hospitalId: session.user.id,
          bloodType: bloodType as BloodType,
        },
      },
      update: {
        units: {
          increment: units,
        },
      },
      create: {
        hospitalId: session.user.id,
        bloodType: bloodType as BloodType,
        units,
      },
    })

    return NextResponse.json(inventory)
  } catch (error) {
    console.error("[HOSPITAL_INVENTORY_POST]", error)
    return new NextResponse("Internal Error", { status: 500 })
  }
} 