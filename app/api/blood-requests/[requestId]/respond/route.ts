import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import prisma from "@/lib/prisma";
import { headers } from "next/headers";

export async function POST(
  req: Request,
  { params }: { params: { requestId: string } }
) {
  try {
    const headersList = headers();
    const session = await getServerSession(authOptions);

    if (!session?.user?.id) {
      return new NextResponse("Unauthorized", { status: 401 });
    }

    const { requestId } = params;

    // Get the donor profile
    const donor = await prisma.donor.findUnique({
      where: {
        userId: session.user.id,
      },
    });

    if (!donor) {
      return new NextResponse("Donor profile not found", { status: 404 });
    }

    // Get the blood request
    const bloodRequest = await prisma.request.findUnique({
      where: {
        id: requestId,
      },
    });

    if (!bloodRequest) {
      return new NextResponse("Blood request not found", { status: 404 });
    }

    if (bloodRequest.status !== "PENDING") {
      return new NextResponse("Blood request is no longer pending", { status: 400 });
    }

    // Check if donor's blood type matches the request
    if (donor.bloodType !== bloodRequest.bloodType) {
      return new NextResponse("Blood type mismatch", { status: 400 });
    }

    // Update the request status
    const updatedRequest = await prisma.request.update({
      where: {
        id: requestId,
      },
      data: {
        status: "MATCHED",
      },
    });

    // Create a donation record
    const donation = await prisma.donation.create({
      data: {
        donorId: donor.id,
        bloodType: donor.bloodType,
        units: bloodRequest.units,
        donationDate: new Date(),
        expiryDate: new Date(Date.now() + 42 * 24 * 60 * 60 * 1000), // 42 days from now
        status: "Reserved",
      },
    });

    return NextResponse.json({ request: updatedRequest, donation });
  } catch (error) {
    console.error("[BLOOD_REQUEST_RESPOND]", error);
    return new NextResponse("Internal Error", { status: 500 });
  }
} 