import { NextResponse } from "next/server"
import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import prisma from "@/lib/prisma"

export async function POST(
  req: Request,
  { params }: { params: { appointmentId: string } }
) {
  try {
    const session = await getServerSession(authOptions)
    if (!session?.user?.id) {
      return new NextResponse("Unauthorized", { status: 401 })
    }

    const appointment = await prisma.appointment.findUnique({
      where: {
        id: params.appointmentId,
      },
    })

    if (!appointment) {
      return new NextResponse("Appointment not found", { status: 404 })
    }

    if (appointment.userId !== session.user.id) {
      return new NextResponse("Unauthorized", { status: 401 })
    }

    const updatedAppointment = await prisma.appointment.update({
      where: {
        id: params.appointmentId,
      },
      data: {
        status: "Cancelled",
      },
    })

    return NextResponse.json(updatedAppointment)
  } catch (error) {
    console.error("[APPOINTMENT_CANCEL]", error)
    return new NextResponse("Internal Error", { status: 500 })
  }
} 