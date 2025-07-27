import { NextResponse } from "next/server"
import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"

export async function GET() {
  try {
    const session = await getServerSession(authOptions)

    if (!session?.user?.id) {
      return new NextResponse("Unauthorized", { status: 401 })
    }

    // Return sample data for appointments
    const sampleAppointments = [
      {
        id: "1",
        date: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString(), // 2 days from now
        location: "Central Hospital Blood Bank",
        notes: "Regular blood donation",
        status: "Scheduled",
        donor: {
          name: "John Doe",
          bloodType: "O_POSITIVE",
          phoneNumber: "555-123-4567"
        }
      },
      {
        id: "2",
        date: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString(), // 5 days from now
        location: "Memorial Medical Center",
        notes: "Emergency blood donation request",
        status: "Scheduled",
        donor: {
          name: "Jane Smith",
          bloodType: "A_NEGATIVE",
          phoneNumber: "555-987-6543"
        }
      },
      {
        id: "3",
        date: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(), // 2 days ago
        location: "City General Hospital",
        notes: "Completed donation",
        status: "Completed",
        donor: {
          name: "Mike Johnson",
          bloodType: "B_POSITIVE",
          phoneNumber: "555-456-7890"
        }
      }
    ]

    return NextResponse.json(sampleAppointments)
  } catch (error) {
    console.error("[APPOINTMENTS_GET]", error)
    return new NextResponse("Internal Error", { status: 500 })
  }
}

export async function POST(req: Request) {
  try {
    const session = await getServerSession(authOptions)
    
    if (!session?.user?.id) {
      return new NextResponse("Unauthorized", { status: 401 })
    }

    const body = await req.json()
    const { date, location, notes } = body

    if (!date || !location) {
      return new NextResponse("Date and location are required", { status: 400 })
    }

    // Validate date is in the future
    const appointmentDate = new Date(date)
    if (appointmentDate < new Date()) {
      return new NextResponse("Appointment date must be in the future", { status: 400 })
    }

    // Create a new appointment with sample data
    const newAppointment = {
      id: Math.random().toString(36).substr(2, 9),
      date: appointmentDate.toISOString(),
      location,
      notes,
      status: "Scheduled",
      donor: {
        name: session.user.name,
        bloodType: "O_POSITIVE", // This would come from the donor's profile
        phoneNumber: "555-000-0000" // This would come from the donor's profile
      }
    }

    return NextResponse.json(newAppointment)
  } catch (error) {
    console.error("[APPOINTMENTS_POST]", error)
    return new NextResponse("Internal Error", { status: 500 })
  }
} 