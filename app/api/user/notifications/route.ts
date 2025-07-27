import { NextResponse } from "next/server"
import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import prisma from "@/lib/prisma"

export async function PUT(req: Request) {
  try {
    const session = await getServerSession(authOptions)
    if (!session?.user?.id) {
      return new NextResponse("Unauthorized", { status: 401 })
    }

    const body = await req.json()
    const { emailNotifications, appointmentReminders, bloodRequestAlerts, marketingEmails } = body

    const updatedSettings = await prisma.userSettings.upsert({
      where: {
        userId: session.user.id,
      },
      create: {
        userId: session.user.id,
        emailNotifications,
        appointmentReminders,
        bloodRequestAlerts,
        marketingEmails,
      },
      update: {
        emailNotifications,
        appointmentReminders,
        bloodRequestAlerts,
        marketingEmails,
      },
    })

    return NextResponse.json(updatedSettings)
  } catch (error) {
    console.error("[USER_NOTIFICATIONS_UPDATE]", error)
    return new NextResponse("Internal Error", { status: 500 })
  }
} 