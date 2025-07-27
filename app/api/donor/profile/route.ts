import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import prisma from "@/lib/prisma";

export async function GET() {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user?.id) {
      return new NextResponse("Unauthorized", { status: 401 });
    }

    const donor = await prisma.donor.findUnique({
      where: {
        userId: session.user.id,
      },
      include: {
        user: {
          select: {
            name: true,
            email: true,
          },
        },
      },
    });

    if (!donor) {
      return new NextResponse("Donor profile not found", { status: 404 });
    }

    return NextResponse.json(donor);
  } catch (error) {
    console.error("[DONOR_PROFILE_GET]", error);
    return new NextResponse("Internal Error", { status: 500 });
  }
}

export async function PUT(req: Request) {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user?.id) {
      return new NextResponse("Unauthorized", { status: 401 });
    }

    const body = await req.json();
    const { address, phoneNumber, dateOfBirth, gender, weight, height } = body;

    // First check if donor exists
    const existingDonor = await prisma.donor.findUnique({
      where: {
        userId: session.user.id,
      },
    });

    if (!existingDonor) {
      // Create new donor profile if it doesn't exist
      const newDonor = await prisma.donor.create({
        data: {
          userId: session.user.id,
          address,
          phoneNumber,
          dateOfBirth: dateOfBirth ? new Date(dateOfBirth) : null,
          gender,
          weight: weight ? parseFloat(weight) : null,
          height: height ? parseFloat(height) : null,
          bloodType: "O_POSITIVE", // Default blood type, should be updated later
        },
      });
      return NextResponse.json(newDonor);
    }

    // Update existing donor profile
    const updatedDonor = await prisma.donor.update({
      where: {
        userId: session.user.id,
      },
      data: {
        address,
        phoneNumber,
        dateOfBirth: dateOfBirth ? new Date(dateOfBirth) : null,
        gender,
        weight: weight ? parseFloat(weight) : null,
        height: height ? parseFloat(height) : null,
      },
    });

    return NextResponse.json(updatedDonor);
  } catch (error) {
    console.error("[DONOR_PROFILE_PUT]", error);
    return new NextResponse("Internal Error", { status: 500 });
  }
} 