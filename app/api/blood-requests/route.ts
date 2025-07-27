import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import prisma from "@/lib/prisma";
import { headers } from "next/headers";

export async function GET() {
  try {
    const headersList = headers();
    const session = await getServerSession(authOptions);

    if (!session?.user?.id) {
      return new NextResponse("Unauthorized", { status: 401 });
    }

    // Get all blood requests
    const requests = await prisma.request.findMany({
      where: {
        status: {
          not: "FULFILLED",
        },
      },
      include: {
        patient: true,
      },
      orderBy: {
        createdAt: "desc",
      },
    });

    return NextResponse.json(requests);
  } catch (error) {
    console.error("[BLOOD_REQUESTS_GET]", error);
    return new NextResponse("Internal Error", { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const headersList = headers();
    const session = await getServerSession(authOptions);

    if (!session?.user?.id) {
      return new NextResponse("Unauthorized", { status: 401 });
    }

    const body = await req.json();
    const { bloodType, units, urgency, patientId } = body;

    if (!bloodType || !units || !urgency || !patientId) {
      return new NextResponse("Missing required fields", { status: 400 });
    }

    // Create new blood request
    const request = await prisma.request.create({
      data: {
        bloodType,
        units,
        urgency,
        status: "PENDING",
        patientId,
        hospitalId: session.user.id,
      },
      include: {
        patient: true,
      },
    });

    return NextResponse.json(request);
  } catch (error) {
    console.error("[BLOOD_REQUESTS_POST]", error);
    return new NextResponse("Internal Error", { status: 500 });
  }
} 