import { NextResponse } from "next/server"
import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"

export async function GET() {
  try {
    const session = await getServerSession(authOptions)

    if (!session?.user?.id) {
      return new NextResponse("Unauthorized", { status: 401 })
    }

    // Return sample data for hospitals
    const sampleHospitals = [
      {
        id: "1",
        name: "Central Hospital",
        address: "100 Hospital Way, Cityville, USA",
        phone: "555-111-2222",
        email: "central@hospital.com",
        website: "https://centralhospital.com",
        bloodInventory: [
          { type: "A_POSITIVE", units: 45 },
          { type: "A_NEGATIVE", units: 15 },
          { type: "B_POSITIVE", units: 30 },
          { type: "B_NEGATIVE", units: 10 },
          { type: "AB_POSITIVE", units: 20 },
          { type: "AB_NEGATIVE", units: 5 },
          { type: "O_POSITIVE", units: 50 },
          { type: "O_NEGATIVE", units: 8 }
        ]
      },
      {
        id: "2",
        name: "Memorial Medical Center",
        address: "200 Medical Blvd, Townsville, USA",
        phone: "555-333-4444",
        email: "memorial@hospital.com",
        website: "https://memorialmedical.com",
        bloodInventory: [
          { type: "A_POSITIVE", units: 35 },
          { type: "A_NEGATIVE", units: 12 },
          { type: "B_POSITIVE", units: 25 },
          { type: "B_NEGATIVE", units: 8 },
          { type: "AB_POSITIVE", units: 15 },
          { type: "AB_NEGATIVE", units: 4 },
          { type: "O_POSITIVE", units: 40 },
          { type: "O_NEGATIVE", units: 6 }
        ]
      }
    ]

    return NextResponse.json(sampleHospitals)
  } catch (error) {
    console.error("[HOSPITALS_GET]", error)
    return new NextResponse("Internal Error", { status: 500 })
  }
} 