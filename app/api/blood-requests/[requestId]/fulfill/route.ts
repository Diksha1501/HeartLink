import { NextResponse } from "next/server"
import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import prisma from "@/lib/prisma"
import { headers } from "next/headers"

export async function POST(
  req: Request,
  { params }: { params: { requestId: string } }
) {
  try {
    const headersList = headers()
    const session = await getServerSession(authOptions)

    if (!session?.user?.id) {
      return new NextResponse("Unauthorized", { status: 401 })
    }

    const { requestId } = params

    // Get the blood request
    const request = await prisma.request.findUnique({
      where: {
        id: requestId,
      },
      include: {
        patient: true,
      },
    })

    if (!request) {
      return new NextResponse("Blood request not found", { status: 404 })
    }

    // Check if there's enough blood in inventory
    const inventory = await prisma.inventory.findUnique({
      where: {
        hospitalId_bloodType: {
          hospitalId: session.user.id,
          bloodType: request.bloodType,
        },
      },
    })

    if (!inventory || inventory.units < request.units) {
      return new NextResponse("Not enough blood units available", { status: 400 })
    }

    // Update inventory
    await prisma.inventory.update({
      where: {
        hospitalId_bloodType: {
          hospitalId: session.user.id,
          bloodType: request.bloodType,
        },
      },
      data: {
        units: {
          decrement: request.units,
        },
      },
    })

    // Update blood request status
    const updatedRequest = await prisma.request.update({
      where: {
        id: requestId,
      },
      data: {
        status: "FULFILLED",
      },
    })

    return NextResponse.json(updatedRequest)
  } catch (error) {
    console.error("[BLOOD_REQUEST_FULFILL]", error)
    return new NextResponse("Internal Error", { status: 500 })
  }
} 