import { NextResponse } from "next/server"
import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"

export async function GET() {
  try {
    const session = await getServerSession(authOptions)

    if (!session?.user?.id) {
      return new NextResponse("Unauthorized", { status: 401 })
    }

    // Return sample data for organizations
    const sampleOrganizations = [
      {
        id: "1",
        name: "Red Heart Foundation",
        address: "300 Charity St, Helptown, USA",
        phone: "555-555-5555",
        email: "redheartfoundation@org.com",
        website: "https://redheartfoundation.org",
        campaigns: [
          {
            id: "1",
            title: "Summer Blood Drive",
            description: "Join our summer blood donation campaign",
            startDate: new Date().toISOString(),
            endDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
            status: "ACTIVE"
          }
        ]
      },
      {
        id: "2",
        name: "Blood Donors Association",
        address: "400 Volunteer Ave, Giveback, USA",
        phone: "555-666-7777",
        email: "blooddonors@org.com",
        website: "https://blooddonors.org",
        campaigns: [
          {
            id: "2",
            title: "Emergency Response",
            description: "Emergency blood donation drive",
            startDate: new Date().toISOString(),
            endDate: new Date(Date.now() + 15 * 24 * 60 * 60 * 1000).toISOString(),
            status: "ACTIVE"
          }
        ]
      }
    ]

    return NextResponse.json(sampleOrganizations)
  } catch (error) {
    console.error("[ORGANIZATIONS_GET]", error)
    return new NextResponse("Internal Error", { status: 500 })
  }
} 